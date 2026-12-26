/**
 * Exact 150-degree sweeping pendulum metronome math.
 * Total sweep = 150° (-75° left apex on Beats 1 & 3, +75° right apex on Beats 2 & 4).
 */
export const PENDULUM_MAX_ANGLE_DEG = 75;
export const PENDULUM_TOTAL_SWEEP_DEG = PENDULUM_MAX_ANGLE_DEG * 2; // 150°

/**
 * Arc positions (degrees) where the cosine-driven pendulum crosses each subdivision
 * on a forward swing from left (-75°) to right (+75°):
 *   0.00 ("1") -> -75.00°
 *   0.25 ("e") -> -53.03°
 *   0.50 ("&") ->   0.00°
 *   0.75 ("a") -> +53.03°
 *   1.00 ("2") -> +75.00°
 */
export const SIXTEENTH_ARC_ANGLES: readonly [number, number, number, number, number] = [
  -75,
  Number((-PENDULUM_MAX_ANGLE_DEG * Math.cos(Math.PI * 0.25)).toFixed(2)),
  0,
  Number((-PENDULUM_MAX_ANGLE_DEG * Math.cos(Math.PI * 0.75)).toFixed(2)),
  75,
];

export const TRIPLET_ARC_ANGLES: readonly [number, number, number] = [
  -75,
  Number((-PENDULUM_MAX_ANGLE_DEG * Math.cos(Math.PI / 3)).toFixed(2)),
  Number((-PENDULUM_MAX_ANGLE_DEG * Math.cos((2 * Math.PI) / 3)).toFixed(2)),
];

export function computePendulumAngle(continuousBeat: number): number {
  const angle = -PENDULUM_MAX_ANGLE_DEG * Math.cos(Math.PI * continuousBeat);
  return Object.is(angle, -0) ? 0 : angle;
}

export interface BeatFlashState {
  leftIntensity: number;
  rightIntensity: number;
  centerIntensity: number;
  isBeatOne: boolean;
}

export function computeBeatFlash(continuousBeat: number, beatsPerBar = 4): BeatFlashState {
  if (continuousBeat < 0) {
    return { leftIntensity: 0, rightIntensity: 0, centerIntensity: 0, isBeatOne: false };
  }

  const floorBeat = Math.floor(continuousBeat);
  const beatFrac = continuousBeat - floorBeat;
  const decay = Math.exp(-beatFrac * 7.5);
  const isLeftBeat = floorBeat % 2 === 0;
  const isBeatOne = floorBeat % beatsPerBar === 0;

  const distFromCenter = Math.abs(beatFrac - 0.5);
  const centerIntensity = distFromCenter < 0.25 ? Math.exp(-distFromCenter * 18) : 0;

  return {
    leftIntensity: isLeftBeat ? decay : 0,
    rightIntensity: isLeftBeat ? 0 : decay,
    centerIntensity,
    isBeatOne,
  };
}

/**
 * Computes swing delay offset in seconds for off-beat slots in 8th/16th grids.
 * For 8th grids (stepsPerBeat = 2), slotInBeat = 1 ("&") shifts forward slightly.
 * For 16th grids (stepsPerBeat = 4), odd slots (1="e", 3="a") shift forward.
 * For triplets (stepsPerBeat = 3), returns 0 (natural triplet swing).
 */
export function computeSwingOffsetSec(
  slotInBeat: number,
  stepsPerBeat: 2 | 3 | 4,
  bpm: number,
  swingAmount: number
): number {
  if (swingAmount <= 0 || stepsPerBeat === 3) return 0;
  const clamped = Math.max(0, Math.min(0.4, swingAmount));
  const secPerSlot = 60 / bpm / stepsPerBeat;

  if (stepsPerBeat === 2) {
    return slotInBeat === 1 ? clamped * secPerSlot * 0.55 : 0;
  }
  return slotInBeat % 2 === 1 ? clamped * secPerSlot * 0.45 : 0;
}

/**
 * Maps BPM (40..220) to mechanical counterweight bob position along the pendulum rod.
 * Normalized in [0.18, 0.76] (0 = top slow, 1 = bottom fast).
 */
export function computeWeightPosition(bpm: number): number {
  const clamped = Math.max(40, Math.min(220, bpm));
  const t = (clamped - 40) / (220 - 40);
  return 0.18 + Math.pow(t, 0.85) * 0.58;
}

export function clampBpm(bpm: number): number {
  return Math.max(40, Math.min(220, Math.round(bpm)));
}

export function formatTimeMMSS(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
