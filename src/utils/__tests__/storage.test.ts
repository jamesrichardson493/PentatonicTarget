import { describe, expect, it } from 'vitest';
import {
  createEmptyProgress,
  exportProgressJson,
  importProgressJson,
  pickParetoRecommendedRoutine,
  recordSessionCompletion,
  toggleFavorite,
} from '../storage';
import { ALL_ROUTINES } from '../../data/routines';

describe('storage & Pareto daily picker', () => {
  it('records completions, increments streaks, and tracks key minutes', () => {
    let state = createEmptyProgress();
    const ct01 = ALL_ROUTINES[0];

    state = recordSessionCompletion(state, ct01, 88, 10, '2026-12-24');
    expect(state.streakDays).toBe(1);
    expect(state.totalSessions).toBe(1);
    expect(state.totalMinutes).toBe(10);
    expect(state.keyMinutes[ct01.key]).toBe(10);
    expect(state.records[ct01.id].bestBpm).toBe(88);

    // Consecutive day bumps streak
    state = recordSessionCompletion(state, ct01, 96, 10, '2026-12-25');
    expect(state.streakDays).toBe(2);
    expect(state.records[ct01.id].bestBpm).toBe(96);
    expect(state.records[ct01.id].completedCount).toBe(2);

    // Same day keeps streak steady
    state = recordSessionCompletion(state, ct01, 90, 5, '2026-12-25');
    expect(state.streakDays).toBe(2);
    expect(state.records[ct01.id].bestBpm).toBe(96); // retains max PB
  });

  it('toggles favorites and round-trips JSON export/import', () => {
    let state = createEmptyProgress();
    state = toggleFavorite(state, 'ct-02');
    expect(state.records['ct-02'].favorite).toBe(true);

    const json = exportProgressJson(state);
    const restored = importProgressJson(json);
    expect(restored.records['ct-02'].favorite).toBe(true);
    expect(restored.version).toBe(1);
  });

  it('recommends least-practiced keys via Pareto picker', () => {
    let state = createEmptyProgress();
    const firstPick = pickParetoRecommendedRoutine(ALL_ROUTINES, state);
    expect(firstPick.pillar).toBe('chord-tone-anchors');

    // Heavily practice all E routines
    for (const r of ALL_ROUTINES.filter((item) => item.key === 'E')) {
      state = recordSessionCompletion(state, r, 100, 30, '2026-12-25');
    }
    const nextPick = pickParetoRecommendedRoutine(ALL_ROUTINES, state);
    expect(nextPick.key).not.toBe('E');
  });
});
