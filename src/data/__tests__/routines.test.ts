import { describe, expect, it } from 'vitest';
import {
  ALL_LESSONS,
  ALL_MODULES,
  ALL_ROUTINES,
  getLessonById,
  getLessonsForModule,
  getNextLesson,
  getPrevLesson,
  pickNextLesson,
} from '../routines';
import { PILLARS, PRACTICE_KEYS } from '../../music/theory';
import { createEmptyProgress, recordLessonSession } from '../../utils/storage';

describe('Pareto lead guitar routines & flattened single lessons', () => {
  it('contains 24 modules flattened into 96 unique standalone single lessons', () => {
    expect(ALL_ROUTINES).toHaveLength(24);
    expect(ALL_MODULES).toHaveLength(24);
    expect(ALL_LESSONS).toHaveLength(96);

    const ids = new Set(ALL_LESSONS.map((l) => l.id));
    expect(ids.size).toBe(96);
    expect(ALL_LESSONS[0].id).toBe('CT-01-S1');
    expect(ALL_LESSONS[0].lessonNumber).toBe(1);
    expect(ALL_LESSONS[95].id).toBe('PH-04-S4');
    expect(ALL_LESSONS[95].lessonNumber).toBe(96);

    for (const pillar of PILLARS) {
      const count = ALL_LESSONS.filter((l) => l.pillar === pillar.id).length;
      expect(count, `pillar ${pillar.id}`).toBe(16);
    }

    const keysPresent = new Set(ALL_LESSONS.map((l) => l.key));
    for (const k of PRACTICE_KEYS) {
      expect(keysPresent.has(k), `key ${k}`).toBe(true);
    }

    const flavorsPresent = new Set(ALL_LESSONS.map((l) => l.scaleFlavor));
    expect(flavorsPresent.has('major')).toBe(true);
    expect(flavorsPresent.has('minor')).toBe(true);
    expect(flavorsPresent.has('hybrid')).toBe(true);
  });

  it('supports lesson lookup, prev/next traversal, and module grouping', () => {
    const first = getLessonById('CT-01-S1');
    expect(first).toBeDefined();
    expect(getPrevLesson('CT-01-S1')).toBeUndefined();
    expect(getNextLesson('CT-01-S1')?.id).toBe('CT-01-S2');
    expect(getPrevLesson('CT-01-S2')?.id).toBe('CT-01-S1');
    expect(getNextLesson('PH-04-S4')).toBeUndefined();
    expect(getLessonsForModule('CT-01')).toHaveLength(4);
    expect(getLessonsForModule('ct-01')).toHaveLength(4);
  });

  it('pickNextLesson picks first unmastered lesson, then least-recently practiced once all mastered', () => {
    let state = createEmptyProgress();
    expect(pickNextLesson(state).id).toBe('CT-01-S1');

    state = { ...state, completedLessonIds: ['CT-01-S1', 'CT-01-S2'] };
    expect(pickNextLesson(state).id).toBe('CT-01-S3');

    // Mark all 96 mastered and record a recent session on CT-01-S1
    state = {
      ...state,
      completedLessonIds: ALL_LESSONS.map((l) => l.id),
    };
    state = recordLessonSession(state, {
      lessonId: 'CT-01-S1',
      durationSec: 120,
      maxBpm: 90,
      markCompleted: true,
      now: new Date('2026-12-27T12:00:00Z'),
    });
    expect(pickNextLesson(state).id).toBe('CT-01-S2');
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

    for (const l of ALL_LESSONS) {
      for (let b = 0; b < l.measures.length; b++) {
        const m = l.measures[b];
        const expectedSlots = 4 * m.stepsPerBeat;
        if (m.steps.length !== expectedSlots) {
          errors.push(`${l.id} B${b + 1}: expected ${expectedSlots} slots, got ${m.steps.length}`);
        }

        for (let sIdx = 0; sIdx < m.steps.length; sIdx++) {
          const step = m.steps[sIdx];
          for (const note of step.notes) {
            if (note.string < 1 || note.string > 6) {
              errors.push(`${l.id} B${b + 1} slot ${sIdx}: invalid string ${note.string}`);
            }
            if (note.fret < 0 || note.fret > 20) {
              errors.push(`${l.id} B${b + 1} slot ${sIdx}: invalid fret ${note.fret}`);
            }
            if (note.isTarget && !note.isCoreChordTone) {
              errors.push(
                `${l.id} B${b + 1} (${m.chord}) slot ${sIdx}: s${note.string}:${note.fret} (${note.noteName} → ${note.targetNoteName}, role=${note.role}) is marked * target but is NOT a core chord tone of ${m.chord}!`
              );
            }
          }
        }
      }
    }

    expect(errors).toEqual([]);
  });
});
