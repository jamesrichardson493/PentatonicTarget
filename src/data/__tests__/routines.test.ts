import { describe, expect, it } from 'vitest';
import { ALL_ROUTINES } from '../routines';
import { PILLARS, PRACTICE_KEYS } from '../../music/theory';

describe('Pareto lead guitar routines dataset', () => {
  it('contains 24 routines evenly distributed across 6 pillars and all 5 keys', () => {
    expect(ALL_ROUTINES).toHaveLength(24);

    for (const pillar of PILLARS) {
      const count = ALL_ROUTINES.filter((r) => r.pillar === pillar.id).length;
      expect(count, `pillar ${pillar.id}`).toBe(4);
    }

    const keysPresent = new Set(ALL_ROUTINES.map((r) => r.key));
    for (const k of PRACTICE_KEYS) {
      expect(keysPresent.has(k), `key ${k}`).toBe(true);
    }

    const flavorsPresent = new Set(ALL_ROUTINES.map((r) => r.scaleFlavor));
    expect(flavorsPresent.has('major')).toBe(true);
    expect(flavorsPresent.has('minor')).toBe(true);
    expect(flavorsPresent.has('hybrid')).toBe(true);
  });

  it('every routine sums to 600s (10:00) with monotonically non-decreasing BPM and ear coaching', () => {
    for (const r of ALL_ROUTINES) {
      expect(r.stages).toHaveLength(4);
      expect(r.paretoWhy.length).toBeGreaterThan(20);
      expect(r.listenForSummary.length).toBeGreaterThan(20);

      const totalSec = r.stages.reduce((acc, s) => acc + s.durationSec, 0);
      expect(totalSec, `${r.code} total duration`).toBe(600);

      for (let i = 0; i < r.stages.length; i++) {
        const st = r.stages[i];
        expect(st.listenFor.length, `${r.code} stage ${st.stageNumber} listenFor`).toBeGreaterThan(15);
        expect(st.measures.length, `${r.code} stage ${st.stageNumber} measures`).toBe(4);
        if (i > 0) {
          expect(
            st.targetBpm,
            `${r.code} stage ${st.stageNumber} BPM ramp`
          ).toBeGreaterThanOrEqual(r.stages[i - 1].targetBpm);
        }
      }
    }
  });

  it('every measure has valid slot counts, frets, and EVERY starred target note resolves to a core chord tone', () => {
    const errors: string[] = [];

    for (const r of ALL_ROUTINES) {
      for (const st of r.stages) {
        for (let b = 0; b < st.measures.length; b++) {
          const m = st.measures[b];
          const expectedSlots = 4 * m.stepsPerBeat;
          if (m.steps.length !== expectedSlots) {
            errors.push(`${r.code} S${st.stageNumber} B${b + 1}: expected ${expectedSlots} slots, got ${m.steps.length}`);
          }

          for (let sIdx = 0; sIdx < m.steps.length; sIdx++) {
            const step = m.steps[sIdx];
            for (const note of step.notes) {
              if (note.string < 1 || note.string > 6) {
                errors.push(`${r.code} S${st.stageNumber} B${b + 1} slot ${sIdx}: invalid string ${note.string}`);
              }
              if (note.fret < 0 || note.fret > 20) {
                errors.push(`${r.code} S${st.stageNumber} B${b + 1} slot ${sIdx}: invalid fret ${note.fret}`);
              }
              if (note.isTarget && !note.isCoreChordTone) {
                errors.push(
                  `${r.code} S${st.stageNumber} B${b + 1} (${m.chord}) slot ${sIdx}: s${note.string}:${note.fret} (${note.noteName} → ${note.targetNoteName}, role=${note.role}) is marked * target but is NOT a core chord tone of ${m.chord}!`
                );
              }
            }
          }
        }
      }
    }

    expect(errors).toEqual([]);
  });
});
