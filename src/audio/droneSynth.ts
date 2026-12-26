import type { AllKey, DroneConfig, DroneRegister, DroneTimbre } from '../types/guitar';
import { keyToPitchClass, parseChordSymbol } from '../music/theory';
import { midiToFrequency } from './leadGuitarSynth';

interface VoiceNodes {
  oscTri: OscillatorNode;
  oscSaw: OscillatorNode;
  gain: GainNode;
}

/**
 * Continuous, warm, glitch-free Web Audio drone synthesizer.
 * Supports:
 *   - Power 5th (neutral for both Major & Minor practice)
 *   - Tanpura Shimmer (rich harmonic fifth + octave drone with slow breathing filter)
 *   - Major Triad / Minor Triad / Dom 7th
 *   - Follow Tab Chords (smoothly crossfades to each bar's chord during playback)
 */
export class DroneSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private voices: VoiceNodes[] = [];
  private isRunning = false;
  private currentChordSymbol: string | null = null;
  private config: DroneConfig = {
    key: 'E',
    timbre: 'power5',
    register: 'mid',
    warmthHz: 1150,
    volume: 0.45,
  };

  attachContext(ctx: AudioContext): void {
    if (this.ctx === ctx) return;
    this.dispose();
    this.ctx = ctx;
  }

  getIsRunning(): boolean {
    return this.isRunning;
  }

  getConfig(): DroneConfig {
    return { ...this.config };
  }

  private getBaseMidi(rootPc: number, register: DroneRegister): number {
    // Low E2 = 40, A2 = 45, C3 = 48, D3 = 50, G2 = 43
    let base = 36 + rootPc;
    if (rootPc >= 9) base -= 12; // Keep A/Bb/B low and warm around A2/B2
    if (base < 38) base += 12; // Keep C..Db around C2/C3 warm zone

    if (register === 'low') return base;
    if (register === 'mid') return base + 12;
    return base; // 'full' spans sub + mid via voice offsets
  }

  private computeTargetMidis(key: AllKey, timbre: DroneTimbre, register: DroneRegister): number[] {
    // When following tab chords and a chord is active, voice that chord
    if (timbre === 'follow-chords' && this.currentChordSymbol) {
      const parsed = parseChordSymbol(this.currentChordSymbol);
      const base = this.getBaseMidi(parsed.rootPitchClass, register);
      const offsets: number[] =
        parsed.quality === 'min'
          ? [0, 7, 12, 15]
          : parsed.quality === 'min7'
          ? [0, 7, 10, 15]
          : parsed.quality === 'dom7'
          ? [0, 7, 10, 16]
          : parsed.quality === 'maj7'
          ? [0, 7, 11, 16]
          : parsed.quality === 'pow5'
          ? [0, 7, 12, 19]
          : [0, 7, 12, 16];
      return register === 'full' ? offsets.map((o) => base + o) : offsets.map((o) => base + o);
    }

    const rootPc = keyToPitchClass(key);
    const base = this.getBaseMidi(rootPc, register);

    switch (timbre) {
      case 'tanpura':
        // Classic Sa - Pa - Sa - Sa shimmer tuning
        return register === 'full'
          ? [base, base + 7, base + 12, base + 19]
          : [base - 12, base, base + 7, base + 12];
      case 'power5':
      case 'follow-chords':
        return register === 'full'
          ? [base, base + 7, base + 12, base + 19]
          : [base, base + 7, base + 12, base + 19];
      case 'major':
        return [base, base + 7, base + 12, base + 16];
      case 'minor':
        return [base, base + 7, base + 12, base + 15];
      case 'dom7':
        return [base, base + 7, base + 10, base + 16];
    }
  }

  private createGraph(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(this.config.warmthHz, now);
    filter.Q.setValueAtTime(1.6, now);

    // Subtle breathing filter LFO (organic tanpura-like shimmer)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(this.config.timbre === 'tanpura' ? 0.22 : 0.14, now);
    lfoGain.gain.setValueAtTime(this.config.timbre === 'tanpura' ? 280 : 120, now);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start(now);

    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    const midis = this.computeTargetMidis(
      this.config.key,
      this.config.timbre,
      this.config.register
    );

    const voiceWeights = [0.46, 0.26, 0.22, 0.18];
    const detunes = [-3.5, 2.8, -2.1, 4.2];

    const voices: VoiceNodes[] = midis.map((midi, i) => {
      const freq = midiToFrequency(midi);
      const oscTri = ctx.createOscillator();
      const oscSaw = ctx.createOscillator();
      const gain = ctx.createGain();

      oscTri.type = 'triangle';
      oscTri.frequency.setValueAtTime(freq, now);
      oscTri.detune.setValueAtTime(detunes[i], now);

      oscSaw.type = 'sawtooth';
      oscSaw.frequency.setValueAtTime(freq, now);
      oscSaw.detune.setValueAtTime(-detunes[i] * 0.85, now);

      const sawMix = ctx.createGain();
      sawMix.gain.setValueAtTime(i === 0 ? 0.14 : 0.18, now);

      gain.gain.setValueAtTime(voiceWeights[i] * 0.34, now);

      oscTri.connect(gain);
      oscSaw.connect(sawMix);
      sawMix.connect(gain);
      gain.connect(filter);

      oscTri.start(now);
      oscSaw.start(now);
      return { oscTri, oscSaw, gain };
    });

    this.masterGain = masterGain;
    this.filter = filter;
    this.lfo = lfo;
    this.lfoGain = lfoGain;
    this.voices = voices;
  }

  private applyFrequenciesSmoothly(timeConstant = 0.08): void {
    if (!this.ctx || !this.isRunning || this.voices.length === 0) return;
    const now = this.ctx.currentTime;
    const midis = this.computeTargetMidis(
      this.config.key,
      this.config.timbre,
      this.config.register
    );
    this.voices.forEach((v, i) => {
      const targetFreq = midiToFrequency(midis[i] ?? midis[0]);
      v.oscTri.frequency.setTargetAtTime(targetFreq, now, timeConstant);
      v.oscSaw.frequency.setTargetAtTime(targetFreq, now, timeConstant);
    });
  }

  start(): void {
    if (!this.ctx || this.isRunning) return;
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    this.createGraph();
    this.isRunning = true;
    const now = this.ctx.currentTime;
    const targetGain = Math.max(0.0001, this.config.volume * 0.36);
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(0.0001, now);
    this.masterGain?.gain.exponentialRampToValueAtTime(targetGain, now + 0.25);
  }

  stop(): void {
    if (!this.ctx || !this.isRunning) return;
    this.isRunning = false;
    const now = this.ctx.currentTime;
    const oldMaster = this.masterGain;
    const oldVoices = this.voices;
    const oldLfo = this.lfo;
    const oldFilter = this.filter;

    this.masterGain = null;
    this.voices = [];
    this.lfo = null;
    this.lfoGain = null;
    this.filter = null;

    if (oldMaster) {
      oldMaster.gain.cancelScheduledValues(now);
      oldMaster.gain.setTargetAtTime(0.0001, now, 0.06);
    }

    window.setTimeout(() => {
      oldVoices.forEach((v) => {
        try {
          v.oscTri.stop();
          v.oscSaw.stop();
        } catch {
          // already stopped
        }
      });
      try {
        oldLfo?.stop();
      } catch {
        // already stopped
      }
      oldMaster?.disconnect();
      oldFilter?.disconnect();
    }, 320);
  }

  setConfig(partial: Partial<DroneConfig>): void {
    this.config = { ...this.config, ...partial };
    if (!this.ctx || !this.isRunning) return;
    const now = this.ctx.currentTime;

    if (partial.volume !== undefined && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        Math.max(0.0001, this.config.volume * 0.36),
        now,
        0.04
      );
    }
    if (partial.warmthHz !== undefined && this.filter) {
      this.filter.frequency.setTargetAtTime(this.config.warmthHz, now, 0.05);
    }
    if (partial.timbre !== undefined && this.lfo && this.lfoGain) {
      this.lfo.frequency.setTargetAtTime(
        this.config.timbre === 'tanpura' ? 0.22 : 0.14,
        now,
        0.1
      );
      this.lfoGain.gain.setTargetAtTime(
        this.config.timbre === 'tanpura' ? 280 : 120,
        now,
        0.1
      );
    }
    if (
      partial.key !== undefined ||
      partial.timbre !== undefined ||
      partial.register !== undefined
    ) {
      this.applyFrequenciesSmoothly(partial.timbre === 'follow-chords' ? 0.07 : 0.1);
    }
  }

  setActiveChord(chordSymbol: string | null): void {
    if (this.currentChordSymbol === chordSymbol) return;
    this.currentChordSymbol = chordSymbol;
    if (this.config.timbre === 'follow-chords' && this.isRunning) {
      this.applyFrequenciesSmoothly(0.06);
    }
  }

  dispose(): void {
    this.stop();
    this.ctx = null;
  }
}
