import { describe, expect, it } from 'vitest';
import {
  clampBpm,
  computeBeatFlash,
  computePendulumAngle,
  computeSwingOffsetSec,
  computeWeightPosition,
  formatTimeMMSS,
  PENDULUM_TOTAL_SWEEP_DEG,
} from '../metronomeMath';

describe('metronomeMath', () => {
  it('sweeps exact 150 degrees between -75° and +75°', () => {
    expect(PENDULUM_TOTAL_SWEEP_DEG).toBe(150);
    expect(computePendulumAngle(0)).toBe(-75);
    expect(computePendulumAngle(0.5)).toBeCloseTo(0, 5);
    expect(computePendulumAngle(1)).toBe(75);
    expect(computePendulumAngle(1.5)).toBeCloseTo(0, 5);
    expect(computePendulumAngle(2)).toBe(-75);
  });

  it('flashes left on beat 1 (beat-one flag) and right on beat 2', () => {
    const b1 = computeBeatFlash(0.01, 4);
    expect(b1.isBeatOne).toBe(true);
    expect(b1.leftIntensity).toBeGreaterThan(0.8);
    expect(b1.rightIntensity).toBe(0);

    const b2 = computeBeatFlash(1.01, 4);
    expect(b2.isBeatOne).toBe(false);
    expect(b2.rightIntensity).toBeGreaterThan(0.8);
    expect(b2.leftIntensity).toBe(0);

    const mid = computeBeatFlash(0.5, 4);
    expect(mid.centerIntensity).toBeCloseTo(1, 5);
  });

  it('applies swing offsets only on off-beat slots', () => {
    expect(computeSwingOffsetSec(0, 2, 100, 0.2)).toBe(0);
    expect(computeSwingOffsetSec(1, 2, 100, 0.2)).toBeGreaterThan(0);
    expect(computeSwingOffsetSec(1, 3, 100, 0.2)).toBe(0); // triplets unaffected
    expect(computeSwingOffsetSec(0, 4, 100, 0.2)).toBe(0);
    expect(computeSwingOffsetSec(1, 4, 100, 0.2)).toBeGreaterThan(0);
    expect(computeSwingOffsetSec(2, 4, 100, 0.2)).toBe(0);
    expect(computeSwingOffsetSec(3, 4, 100, 0.2)).toBeGreaterThan(0);
  });

  it('clamps BPM and counterweight bounds accurately', () => {
    expect(clampBpm(20)).toBe(40);
    expect(clampBpm(280)).toBe(220);
    expect(clampBpm(95.6)).toBe(96);

    expect(computeWeightPosition(40)).toBeCloseTo(0.18, 4);
    expect(computeWeightPosition(220)).toBeCloseTo(0.76, 4);
    expect(computeWeightPosition(120)).toBeGreaterThan(0.18);
    expect(computeWeightPosition(120)).toBeLessThan(0.76);
  });

  it('formats durations as M:SS', () => {
    expect(formatTimeMMSS(0)).toBe('0:00');
    expect(formatTimeMMSS(75)).toBe('1:15');
    expect(formatTimeMMSS(600)).toBe('10:00');
  });
});
