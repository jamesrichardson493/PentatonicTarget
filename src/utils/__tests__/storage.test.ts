import { describe, expect, it } from 'vitest';
import {
  createEmptyProgress,
  exportProgressJson,
  importProgressJson,
  mergeProgress,
  recordLessonSession,
  toggleFavoriteLesson,
  toggleLessonCompleted,
  updateLessonPersonalBest,
} from '../storage';

describe('storage & single-lesson migration', () => {
  it('toggles mastery check-off, increments streak on check-on, and preserves streak on uncheck', () => {
    let state = createEmptyProgress();

    state = toggleLessonCompleted(state, 'CT-01-S1', new Date('2026-12-26T12:00:00'));
    expect(state.completedLessonIds).toEqual(['CT-01-S1']);
    expect(state.streakDays).toBe(1);
    expect(state.lastPracticeDate).toBe('2026-12-26');

    // Consecutive day bumps streak
    state = toggleLessonCompleted(state, 'CT-01-S2', new Date('2026-12-27T12:00:00'));
    expect(state.completedLessonIds).toEqual(['CT-01-S1', 'CT-01-S2']);
    expect(state.streakDays).toBe(2);

    // Unchecking preserves streakDays and lastPracticeDate
    state = toggleLessonCompleted(state, 'CT-01-S1', new Date('2026-12-27T13:00:00'));
    expect(state.completedLessonIds).toEqual(['CT-01-S2']);
    expect(state.streakDays).toBe(2);
    expect(state.lastPracticeDate).toBe('2026-12-27');
  });

  it('tracks favorites, monotonic personal bests, and lesson sessions', () => {
    let state = createEmptyProgress();
    state = toggleFavoriteLesson(state, 'AP-01-S3');
    expect(state.favoriteLessonIds).toEqual(['AP-01-S3']);

    state = updateLessonPersonalBest(state, 'AP-01-S3', 92);
    state = updateLessonPersonalBest(state, 'AP-01-S3', 84); // lower does not overwrite
    expect(state.personalBests['AP-01-S3']).toBe(92);

    // Logging session with markCompleted=false logs time & PB without checking off
    state = recordLessonSession(state, {
      lessonId: 'AP-01-S3',
      durationSec: 65,
      maxBpm: 98,
      markCompleted: false,
      now: new Date('2026-12-27T14:00:00'),
    });
    expect(state.totalPracticeSec).toBe(65);
    expect(state.personalBests['AP-01-S3']).toBe(98);
    expect(state.completedLessonIds).toEqual([]);
    expect(state.sessions).toHaveLength(1);

    // Logging with markCompleted=true checks off
    state = recordLessonSession(state, {
      lessonId: 'AP-01-S3',
      durationSec: 40,
      maxBpm: 100,
      markCompleted: true,
      now: new Date('2026-12-27T14:05:00'),
    });
    expect(state.totalPracticeSec).toBe(105);
    expect(state.completedLessonIds).toEqual(['AP-01-S3']);
    expect(state.sessions[0].completedFull).toBe(true);
  });

  it('migrates legacy completedRoutineIds, favoriteRoutineIds, and sessions[].routineId', () => {
    const migrated = mergeProgress({
      completedRoutineIds: ['CT-01'],
      favoriteRoutineIds: ['ap-02'],
      sessions: [{ routineId: 'ch-01', durationSec: 180, maxBpm: 90, completedFull: true, timestamp: 123 }],
      totalPracticeSec: 180,
      streakDays: 3,
      lastPracticeDate: '2026-12-26',
    });

    expect(migrated.completedLessonIds).toEqual(['CT-01-S1', 'CT-01-S2', 'CT-01-S3', 'CT-01-S4']);
    expect(migrated.favoriteLessonIds).toEqual(['AP-02-S1']);
    expect(migrated.sessions[0].lessonId).toBe('CH-01-S1');
    expect(migrated.streakDays).toBe(3);
  });

  it('migrates previous PentatonicTarget records schema and never re-expands empty completedLessonIds', () => {
    const fromOldRecords = mergeProgress({
      records: {
        'ct-01': { completedCount: 2, bestBpm: 96, favorite: true, totalMinutes: 20 },
      },
      totalMinutes: 20,
      streakDays: 2,
      lastPracticeDate: '2026-12-26',
    });
    expect(fromOldRecords.completedLessonIds).toEqual([
      'CT-01-S1',
      'CT-01-S2',
      'CT-01-S3',
      'CT-01-S4',
    ]);
    expect(fromOldRecords.favoriteLessonIds).toEqual(['CT-01-S1']);
    expect(fromOldRecords.personalBests['CT-01-S1']).toBe(96);
    expect(fromOldRecords.totalPracticeSec).toBe(1200);

    // CRITICAL: empty array completedLessonIds MUST prevent re-expanding legacy data
    const uncheckedAll = mergeProgress({
      completedLessonIds: [],
      completedRoutineIds: ['CT-01'],
      records: {
        'ct-01': { completedCount: 2, bestBpm: 96, favorite: false, totalMinutes: 20 },
      },
    });
    expect(uncheckedAll.completedLessonIds).toEqual([]);
  });

  it('round-trips JSON export and import cleanly', () => {
    let state = createEmptyProgress();
    state = toggleLessonCompleted(state, 'CT-02-S1', new Date('2026-12-27T10:00:00'));
    state = toggleFavoriteLesson(state, 'CT-02-S1');

    const restored = importProgressJson(exportProgressJson(state));
    expect(restored.completedLessonIds).toEqual(['CT-02-S1']);
    expect(restored.favoriteLessonIds).toEqual(['CT-02-S1']);
  });
});
