import type { LeadTechnique } from '../types/guitar';

/**
 * Expressive electric lead guitar pluck synthesizer built on damped Karplus-Strong
 * buffers + warm amp-cabinet low-pass filtering, supporting real-time bends,
 * slides, hammer-ons/pull-offs, and finger vibrato.
 */
const bufferCache = new Map<string, AudioBuffer>();

export function midiToFrequency(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function getLeadGuitarBuffer(
  ctx: AudioContext,
  midiNote: number,
  isLegato = false
): AudioBuffer {
  const cacheKey = `${ctx.sampleRate}:${midiNote}:${isLegato ? 'l' : 'p'}`;
  const existing = bufferCache.get(cacheKey);
  if (existing) return existing;

  const sampleRate = ctx.sampleRate;
  const durationSec = 2.0;
  const totalSamples = Math.floor(sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, totalSamples, sampleRate);
  const data = buffer.getChannelData(0);

  const freq = midiToFrequency(midiNote);
  const period = Math.max(2, Math.floor(sampleRate / freq));
  const ring = new Float32Array(period);

  // Deterministic pseudo-random excitation
  let seed = (midiNote * 2654435761) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return (seed / 0xffffffff) * 2 - 1;
  };

  // Warm neck-pickup electric guitar pluck profile
  const brightness = isLegato ? 0.34 : 0.56;
  let prevNoise = 0;
  for (let i = 0; i < period; i++) {
    const raw = rand();
    const filtered = prevNoise * (1 - brightness) + raw * brightness;
    prevNoise = filtered;
    const windowEnv = Math.sin((Math.PI * i) / period);
    ring[i] = filtered * (0.4 + 0.6 * windowEnv);
  }

  // Slightly longer sustain for singing lead notes
  const damping = 0.9974 - Math.max(0, midiNote - 52) * 0.0001;
  let idx = 0;
  let prev = ring[period - 1];
  let tone = 0;
  const alpha = 0.52;

  for (let i = 0; i < totalSamples; i++) {
    const current = ring[idx];
    const next = damping * 0.5 * (current + prev);
    prev = current;
    ring[idx] = next;
    idx = (idx + 1) % period;

    // Gentle soft-clipping for warm tube-amp harmonic bloom
    tone = tone + alpha * (current - tone);
    const driven = Math.tanh(tone * 1.45) * 0.85;
    const tailProgress = i / totalSamples;
    const tailFade = tailProgress > 0.72 ? (1 - tailProgress) / 0.28 : 1;
    data[i] = driven * tailFade * (isLegato ? 0.68 : 0.92);
  }

  bufferCache.set(cacheKey, buffer);
  return buffer;
}

export interface TriggerLeadNoteOptions {
  ctx: AudioContext;
  destination: AudioNode;
  midi: number;
  startTime: number;
  durationSec: number;
  gain?: number;
  bendSemitones?: 0.5 | 1 | 2;
  technique?: LeadTechnique;
  isTarget?: boolean;
}

export function triggerLeadNote({
  ctx,
  destination,
  midi,
  startTime,
  durationSec,
  gain = 0.36,
  bendSemitones,
  technique,
  isTarget = false,
}: TriggerLeadNoteOptions): void {
  const isLegato = technique === 'hammer' || technique === 'pull';
  const buffer = getLeadGuitarBuffer(ctx, midi, isLegato);

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  // Expressive pitch shaping
  const rate = source.playbackRate;
  if (technique === 'slide-up') {
    rate.setValueAtTime(Math.pow(2, -2 / 12), startTime);
    rate.exponentialRampToValueAtTime(1, startTime + Math.min(0.085, durationSec * 0.45));
  } else if (technique === 'slide-down') {
    rate.setValueAtTime(Math.pow(2, 2 / 12), startTime);
    rate.exponentialRampToValueAtTime(1, startTime + Math.min(0.085, durationSec * 0.45));
  } else if (bendSemitones && bendSemitones > 0) {
    const targetRatio = Math.pow(2, bendSemitones / 12);
    rate.setValueAtTime(1, startTime);
    const bendRamp = Math.min(0.16, Math.max(0.06, durationSec * 0.38));
    rate.exponentialRampToValueAtTime(targetRatio, startTime + bendRamp);
  } else {
    rate.setValueAtTime(1, startTime);
  }

  // Subtle vibrato on sustained or ~ notes
  let lfo: OscillatorNode | null = null;
  let lfoGain: GainNode | null = null;
  const playDur = Math.max(0.18, Math.min(1.9, durationSec + 0.16));

  if ((technique === 'vibrato' || isTarget) && durationSec >= 0.42) {
    lfo = ctx.createOscillator();
    lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(5.4, startTime);
    lfoGain.gain.setValueAtTime(0, startTime);
    lfoGain.gain.linearRampToValueAtTime(
      technique === 'vibrato' ? 0.0085 : 0.004,
      startTime + Math.min(0.28, durationSec * 0.4)
    );
    lfo.connect(lfoGain);
    lfoGain.connect(rate);
    lfo.start(startTime);
    lfo.stop(startTime + playDur + 0.05);
  }

  // Warm guitar amp cabinet low-pass filter
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(isTarget ? 2800 : 2300, startTime);
  filter.Q.setValueAtTime(1.1, startTime);

  const env = ctx.createGain();
  const peak = gain * (isTarget ? 1.12 : 0.92);
  env.gain.setValueAtTime(0.0001, startTime);
  env.gain.linearRampToValueAtTime(peak, startTime + (isLegato ? 0.014 : 0.006));
  const holdEnd = startTime + Math.max(0.1, durationSec * 0.92);
  env.gain.setTargetAtTime(0.0001, holdEnd, 0.09);

  source.connect(filter);
  filter.connect(env);
  env.connect(destination);

  source.start(startTime);
  source.stop(startTime + playDur + 0.15);
}

/**
 * Clean one-shot note audition for fretboard clicks & ear-training intervals.
 */
export function auditionGuitarNote(
  ctx: AudioContext,
  destination: AudioNode,
  midi: number,
  volume = 0.55
): void {
  triggerLeadNote({
    ctx,
    destination,
    midi,
    startTime: ctx.currentTime + 0.005,
    durationSec: 1.35,
    gain: volume * 0.55,
    technique: 'vibrato',
    isTarget: true,
  });
}

export function clearLeadGuitarBufferCache(): void {
  bufferCache.clear();
}
