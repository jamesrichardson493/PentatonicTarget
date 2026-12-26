import type {
  AutoRampConfig,
  DroneConfig,
  LeadMeasure,
  MetronomeSound,
  SubdivisionMode,
  TabStep,
} from '../types/guitar';
import { clampBpm, computePendulumAngle, computeSwingOffsetSec } from './metronomeMath';
import { auditionGuitarNote, triggerLeadNote } from './leadGuitarSynth';
import { DroneSynth } from './droneSynth';

export interface EngineCallbacks {
  onAutoRampBpm?: (nextBpm: number) => void;
  onStop?: () => void;
  onDroneChange?: (isOn: boolean) => void;
}

export interface AudioVisualSnapshot {
  isRunning: boolean;
  isCountIn: boolean;
  countInBeat: number; // 1..4
  continuousBeat: number;
  angleDeg: number;
  currentBarIndex: number; // 0..measures.length-1
  currentBeatInBar: number; // 0..3
  currentSlotInBar: number; // 0..slotsPerBar-1
  stepsPerBeat: 2 | 3 | 4;
  activeChord: string | null;
  activeNotes: { string: number; fret: number }[];
  totalBarsPlayed: number;
  bpm: number;
  droneRunning: boolean;
}

interface ScheduledSlotEvent {
  time: number;
  barIndex: number;
  beatInBar: number;
  slotInBar: number;
  stepsPerBeat: 2 | 3 | 4;
  chord: string | null;
  activeNotes: { string: number; fret: number }[];
  isCountIn: boolean;
  countInBeat: number;
  continuousBeat: number;
}

const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD_SEC = 0.11;

export class LeadPracticeAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private metronomeGain: GainNode | null = null;
  private guitarGain: GainNode | null = null;
  private readonly drone = new DroneSynth();

  private schedulerTimer: number | null = null;
  private isRunning = false;

  // Settings
  private bpm = 84;
  private sound: MetronomeSound = 'woodblock';
  private subdivision: SubdivisionMode = 'eighth';
  private swingAmount = 0;
  private countInEnabled = true;
  private enableGuitarRef = true;
  private metronomeVolume = 0.72;
  private guitarVolume = 0.78;
  private autoRamp: AutoRampConfig = { enabled: false, bpmStep: 2, everyBars: 4 };
  private loopBarIndex: number | null = null;
  private measures: LeadMeasure[] = [];
  private callbacks: EngineCallbacks = {};

  // Scheduler cursor
  private nextEventTime = 0;
  private currentStepIndex = 0; // counts in slots (count-in uses 1 step per beat)
  private countInRemaining = 0;
  private countInPlayed = 0;
  private activeBarCursor = 0;
  private slotInBarCursor = 0;
  private totalBarsScheduled = 0;
  private visualAnchorBeat = 0;
  private visualAnchorTime = 0;
  private currentBeatDurationSec = 60 / 84;
  private lastRampBar = 0;

  private eventQueue: ScheduledSlotEvent[] = [];
  private latestSnapshot: AudioVisualSnapshot = {
    isRunning: false,
    isCountIn: false,
    countInBeat: 0,
    continuousBeat: 0,
    angleDeg: computePendulumAngle(0),
    currentBarIndex: 0,
    currentBeatInBar: 0,
    currentSlotInBar: -1,
    stepsPerBeat: 2,
    activeChord: null,
    activeNotes: [],
    totalBarsPlayed: 0,
    bpm: 84,
    droneRunning: false,
  };

  setCallbacks(callbacks: EngineCallbacks): void {
    this.callbacks = callbacks;
  }

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.metronomeGain = this.ctx.createGain();
      this.metronomeGain.gain.value = this.metronomeVolume;
      this.metronomeGain.connect(this.ctx.destination);

      this.guitarGain = this.ctx.createGain();
      this.guitarGain.gain.value = this.guitarVolume;
      this.guitarGain.connect(this.ctx.destination);

      // Short white noise burst buffer for rim/hat clicks
      const bufSize = Math.floor(this.ctx.sampleRate * 0.12);
      const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;

      this.drone.attachContext(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  // ---- Drone controls (work independently of metronome!) ----
  toggleDrone(): boolean {
    const ctx = this.ensureContext();
    this.drone.attachContext(ctx);
    if (this.drone.getIsRunning()) {
      this.drone.stop();
      this.callbacks.onDroneChange?.(false);
      return false;
    } else {
      this.drone.start();
      this.callbacks.onDroneChange?.(true);
      return true;
    }
  }

  setDroneConfig(partial: Partial<DroneConfig>): void {
    const ctx = this.ensureContext();
    this.drone.attachContext(ctx);
    this.drone.setConfig(partial);
  }

  isDroneRunning(): boolean {
    return this.drone.getIsRunning();
  }

  auditionMidi(midi: number, volume = 0.65): void {
    const ctx = this.ensureContext();
    if (!this.guitarGain) return;
    auditionGuitarNote(ctx, this.guitarGain, midi, volume);
  }

  // ---- Transport controls ----
  setMeasures(measures: LeadMeasure[]): void {
    this.measures = measures;
    if (this.loopBarIndex !== null && this.loopBarIndex >= measures.length) {
      this.loopBarIndex = null;
    }
    this.activeBarCursor = Math.min(this.activeBarCursor, Math.max(0, measures.length - 1));
    this.slotInBarCursor = 0;
  }

  setBpm(bpm: number): void {
    this.bpm = clampBpm(bpm);
    this.latestSnapshot.bpm = this.bpm;
  }

  setSound(sound: MetronomeSound): void {
    this.sound = sound;
  }

  setSubdivision(mode: SubdivisionMode): void {
    this.subdivision = mode;
  }

  setSwingAmount(amount: number): void {
    this.swingAmount = Math.max(0, Math.min(0.4, amount));
  }

  setCountInEnabled(enabled: boolean): void {
    this.countInEnabled = enabled;
  }

  setEnableGuitarRef(enabled: boolean): void {
    this.enableGuitarRef = enabled;
  }

  setMetronomeVolume(vol: number): void {
    this.metronomeVolume = Math.max(0, Math.min(1, vol));
    if (this.metronomeGain && this.ctx) {
      this.metronomeGain.gain.setTargetAtTime(this.metronomeVolume, this.ctx.currentTime, 0.02);
    }
  }

  setGuitarVolume(vol: number): void {
    this.guitarVolume = Math.max(0, Math.min(1, vol));
    if (this.guitarGain && this.ctx) {
      this.guitarGain.gain.setTargetAtTime(this.guitarVolume, this.ctx.currentTime, 0.02);
    }
  }

  setAutoRamp(config: AutoRampConfig): void {
    this.autoRamp = { ...config };
    this.lastRampBar = this.totalBarsScheduled;
  }

  setLoopBarIndex(index: number | null): void {
    this.loopBarIndex = index;
    if (index !== null && index >= 0 && index < this.measures.length) {
      this.activeBarCursor = index;
      this.slotInBarCursor = 0;
    }
  }

  start(): void {
    if (this.isRunning) return;
    const ctx = this.ensureContext();
    this.isRunning = true;
    this.eventQueue = [];
    this.currentStepIndex = 0;
    this.countInRemaining = this.countInEnabled ? 4 : 0;
    this.countInPlayed = 0;
    this.activeBarCursor =
      this.loopBarIndex !== null && this.loopBarIndex < this.measures.length
        ? this.loopBarIndex
        : 0;
    this.slotInBarCursor = 0;
    this.totalBarsScheduled = 0;
    this.lastRampBar = 0;

    this.nextEventTime = ctx.currentTime + 0.06;
    this.visualAnchorBeat = 0;
    this.visualAnchorTime = this.nextEventTime;
    this.currentBeatDurationSec = 60 / this.bpm;

    if (this.measures.length > 0) {
      this.drone.setActiveChord(this.measures[this.activeBarCursor].chord);
    }

    this.schedulerTimer = window.setInterval(() => this.schedulerTick(), LOOKAHEAD_MS);
  }

  stop(): void {
    if (!this.isRunning) return;
    this.isRunning = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.eventQueue = [];
    this.latestSnapshot = {
      ...this.latestSnapshot,
      isRunning: false,
      isCountIn: false,
      countInBeat: 0,
      currentSlotInBar: -1,
      activeNotes: [],
      droneRunning: this.drone.getIsRunning(),
    };
    this.callbacks.onStop?.();
  }

  restart(): void {
    const wasRunning = this.isRunning;
    this.stop();
    if (wasRunning) {
      this.start();
    }
  }

  private getActiveStepsPerBeat(): 2 | 3 | 4 {
    if (this.measures.length > 0) {
      return this.measures[this.activeBarCursor]?.stepsPerBeat ?? 2;
    }
    if (this.subdivision === 'triplet') return 3;
    if (this.subdivision === 'sixteenth') return 4;
    return 2;
  }

  private scheduleMetronomeSound(
    time: number,
    isBeatStart: boolean,
    beatInBar: number,
    slotInBeat: number,
    stepsPerBeat: 2 | 3 | 4,
    isCountIn: boolean
  ): void {
    if (!this.ctx || !this.metronomeGain || this.sound === 'muted') return;
    const ctx = this.ctx;
    const dest = this.metronomeGain;

    // Decide whether subdivision ticks should play
    const shouldPlaySub =
      !isBeatStart &&
      ((this.subdivision === 'eighth' && stepsPerBeat === 2 && slotInBeat === 1) ||
        (this.subdivision === 'eighth' && stepsPerBeat === 4 && slotInBeat === 2) ||
        (this.subdivision === 'triplet' && stepsPerBeat === 3) ||
        (this.subdivision === 'sixteenth' && stepsPerBeat === 4));

    if (!isBeatStart && !shouldPlaySub) return;

    if (isCountIn) {
      this.playWoodClick(ctx, dest, time, beatInBar === 0 ? 1550 : 1100, 0.55);
      return;
    }

    const isAccent = beatInBar === 0 && isBeatStart;
    const isBackbeat = (beatInBar === 1 || beatInBar === 3) && isBeatStart;

    switch (this.sound) {
      case 'woodblock': {
        const freq = isAccent ? 1220 : isBeatStart ? 880 : 620;
        this.playWoodClick(ctx, dest, time, freq, isAccent ? 0.65 : isBeatStart ? 0.45 : 0.22);
        break;
      }
      case 'studio-click': {
        const freq = isAccent ? 1680 : isBeatStart ? 1120 : 780;
        this.playSineClick(ctx, dest, time, freq, isAccent ? 0.55 : isBeatStart ? 0.36 : 0.16);
        break;
      }
      case 'rim-hat': {
        if (isBackbeat) {
          this.playRimshot(ctx, dest, time, 0.52);
        } else if (isBeatStart) {
          this.playWoodClick(ctx, dest, time, isAccent ? 980 : 720, 0.34);
        } else {
          this.playHat(ctx, dest, time, 0.18);
        }
        break;
      }
      case 'blues-shuffle': {
        if (isBackbeat) {
          this.playRimshot(ctx, dest, time, 0.56);
        } else if (isBeatStart) {
          this.playKick(ctx, dest, time, isAccent ? 0.62 : 0.44);
        }
        if (isBeatStart || shouldPlaySub) {
          this.playHat(ctx, dest, time, isBeatStart ? 0.24 : 0.14);
        }
        break;
      }
    }
  }

  private playWoodClick(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    freq: number,
    vol: number
  ): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.48, time + 0.045);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(vol, time + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
    osc.connect(env);
    env.connect(dest);
    osc.start(time);
    osc.stop(time + 0.065);
  }

  private playSineClick(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    freq: number,
    vol: number
  ): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(vol, time + 0.0015);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.032);
    osc.connect(env);
    env.connect(dest);
    osc.start(time);
    osc.stop(time + 0.04);
  }

  private playKick(ctx: AudioContext, dest: AudioNode, time: number, vol: number): void {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, time);
    osc.frequency.exponentialRampToValueAtTime(48, time + 0.095);
    env.gain.setValueAtTime(vol, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);
    osc.connect(env);
    env.connect(dest);
    osc.start(time);
    osc.stop(time + 0.16);
  }

  private playRimshot(ctx: AudioContext, dest: AudioNode, time: number, vol: number): void {
    const osc = ctx.createOscillator();
    const oscEnv = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(420, time);
    osc.frequency.exponentialRampToValueAtTime(190, time + 0.035);
    oscEnv.gain.setValueAtTime(vol * 0.65, time);
    oscEnv.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    osc.connect(oscEnv);
    oscEnv.connect(dest);
    osc.start(time);
    osc.stop(time + 0.06);

    this.playHat(ctx, dest, time, vol * 0.6, 2600, 0.065);
  }

  private playHat(
    ctx: AudioContext,
    dest: AudioNode,
    time: number,
    vol: number,
    freq = 6800,
    dur = 0.04
  ): void {
    if (!this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(freq, time);
    const env = ctx.createGain();
    env.gain.setValueAtTime(vol, time);
    env.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    src.connect(hp);
    hp.connect(env);
    env.connect(dest);
    src.start(time);
    src.stop(time + dur + 0.01);
  }

  private schedulerTick(): void {
    if (!this.isRunning || !this.ctx) return;

    while (this.nextEventTime < this.ctx.currentTime + SCHEDULE_AHEAD_SEC) {
      const beatDur = 60 / this.bpm;
      this.currentBeatDurationSec = beatDur;

      if (this.countInRemaining > 0) {
        const countBeatIdx = this.countInPlayed; // 0..3
        const eventTime = this.nextEventTime;
        this.scheduleMetronomeSound(eventTime, true, countBeatIdx, 0, 2, true);
        this.eventQueue.push({
          time: eventTime,
          barIndex: this.activeBarCursor,
          beatInBar: countBeatIdx,
          slotInBar: -1,
          stepsPerBeat: this.getActiveStepsPerBeat(),
          chord: this.measures[this.activeBarCursor]?.chord ?? null,
          activeNotes: [],
          isCountIn: true,
          countInBeat: countBeatIdx + 1,
          continuousBeat: this.currentStepIndex,
        });

        this.visualAnchorBeat = this.currentStepIndex;
        this.visualAnchorTime = eventTime;

        this.countInRemaining -= 1;
        this.countInPlayed += 1;
        this.currentStepIndex += 1;
        this.nextEventTime += beatDur;
        continue;
      }

      const measure = this.measures[this.activeBarCursor];
      const stepsPerBeat: 2 | 3 | 4 = measure ? measure.stepsPerBeat : this.getActiveStepsPerBeat();
      const slotsPerBar = 4 * stepsPerBeat;
      const slotDur = beatDur / stepsPerBeat;

      const slotInBar = this.slotInBarCursor;
      const beatInBar = Math.floor(slotInBar / stepsPerBeat);
      const slotInBeat = slotInBar % stepsPerBeat;
      const isBeatStart = slotInBeat === 0;

      const swingSec = computeSwingOffsetSec(slotInBeat, stepsPerBeat, this.bpm, this.swingAmount);
      const eventTime = this.nextEventTime + swingSec;

      if (isBeatStart) {
        this.visualAnchorBeat = this.currentStepIndex;
        this.visualAnchorTime = eventTime;
      }

      this.scheduleMetronomeSound(eventTime, isBeatStart, beatInBar, slotInBeat, stepsPerBeat, false);

      let activeNotes: { string: number; fret: number }[] = [];
      let chord: string | null = measure?.chord ?? null;

      if (measure && this.guitarGain) {
        const step: TabStep | undefined = measure.steps[slotInBar];
        if (step && step.kind === 'note' && step.notes.length > 0) {
          activeNotes = step.notes.map((n) => ({ string: n.string, fret: n.fret }));
          if (this.enableGuitarRef) {
            const noteDurSec = Math.max(0.14, step.durationSlots * slotDur);
            step.notes.forEach((n) => {
              triggerLeadNote({
                ctx: this.ctx!,
                destination: this.guitarGain!,
                midi: n.midi,
                startTime: eventTime,
                durationSec: noteDurSec,
                gain: step.accent ? 0.44 : 0.34,
                bendSemitones: n.bendSemitones,
                technique: n.technique,
                isTarget: n.isTarget,
              });
            });
          }
        }
      }

      this.eventQueue.push({
        time: eventTime,
        barIndex: this.activeBarCursor,
        beatInBar,
        slotInBar,
        stepsPerBeat,
        chord,
        activeNotes,
        isCountIn: false,
        countInBeat: 0,
        continuousBeat: this.currentStepIndex + slotInBeat / stepsPerBeat,
      });

      // Advance cursors
      if (isBeatStart) {
        // Keep pendulum anchored tightly on whole beats
      }
      if (slotInBeat === stepsPerBeat - 1) {
        this.currentStepIndex += 1;
      }
      this.slotInBarCursor += 1;
      this.nextEventTime += slotDur;

      if (this.slotInBarCursor >= slotsPerBar) {
        this.slotInBarCursor = 0;
        this.totalBarsScheduled += 1;

        if (this.measures.length > 0) {
          if (this.loopBarIndex !== null) {
            this.activeBarCursor = this.loopBarIndex;
          } else {
            this.activeBarCursor = (this.activeBarCursor + 1) % this.measures.length;
          }
          const nextChord = this.measures[this.activeBarCursor]?.chord ?? null;
          this.drone.setActiveChord(nextChord);
        }

        // Auto-ramp BPM
        if (
          this.autoRamp.enabled &&
          this.totalBarsScheduled - this.lastRampBar >= this.autoRamp.everyBars
        ) {
          this.lastRampBar = this.totalBarsScheduled;
          const nextBpm = clampBpm(this.bpm + this.autoRamp.bpmStep);
          if (nextBpm !== this.bpm) {
            this.bpm = nextBpm;
            this.callbacks.onAutoRampBpm?.(nextBpm);
          }
        }
      }
    }
  }

  getVisualSnapshot(): AudioVisualSnapshot {
    if (!this.isRunning || !this.ctx) {
      return {
        ...this.latestSnapshot,
        isRunning: false,
        droneRunning: this.drone.getIsRunning(),
        bpm: this.bpm,
      };
    }

    const now = this.ctx.currentTime;

    // Drain any events whose scheduled audio time has arrived
    while (this.eventQueue.length > 0 && this.eventQueue[0].time <= now + 0.01) {
      const ev = this.eventQueue.shift()!;
      this.latestSnapshot = {
        ...this.latestSnapshot,
        isRunning: true,
        isCountIn: ev.isCountIn,
        countInBeat: ev.countInBeat,
        currentBarIndex: ev.barIndex,
        currentBeatInBar: ev.beatInBar,
        currentSlotInBar: ev.slotInBar,
        stepsPerBeat: ev.stepsPerBeat,
        activeChord: ev.chord,
        activeNotes: ev.activeNotes.length > 0 ? ev.activeNotes : this.latestSnapshot.activeNotes,
        totalBarsPlayed: this.totalBarsScheduled,
        bpm: this.bpm,
        droneRunning: this.drone.getIsRunning(),
      };
      if (ev.isCountIn) {
        this.latestSnapshot.activeNotes = [];
      }
    }

    // Smoothly interpolate continuous beat for 60fps pendulum motion
    const elapsedSinceAnchor = Math.max(0, now - this.visualAnchorTime);
    const continuousBeat =
      this.visualAnchorBeat + elapsedSinceAnchor / Math.max(0.15, this.currentBeatDurationSec);

    this.latestSnapshot.continuousBeat = continuousBeat;
    this.latestSnapshot.angleDeg = computePendulumAngle(continuousBeat);
    this.latestSnapshot.droneRunning = this.drone.getIsRunning();
    this.latestSnapshot.bpm = this.bpm;
    return this.latestSnapshot;
  }

  dispose(): void {
    this.stop();
    this.drone.dispose();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }
}
