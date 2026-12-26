import type { LeadRoutine, PracticeKey, ProgressState, RoutineRecord } from '../types/guitar';
import { PRACTICE_KEYS } from '../music/theory';

export const STORAGE_KEY = 'pentatonic-target-progress-v1';

export function createEmptyProgress(): ProgressState {
  return {
    version: 1,
    records: {},
    streakDays: 0,
    lastPracticeDate: null,
    totalSessions: 0,
    totalMinutes: 0,
    keyMinutes: { E: 0, A: 0, C: 0, G: 0, D: 0 },
  };
}

export function getLocalDateString(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return normalizeProgress(parsed);
  } catch {
    return createEmptyProgress();
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function normalizeProgress(raw: Partial<ProgressState>): ProgressState {
  const base = createEmptyProgress();
  if (!raw || typeof raw !== 'object') return base;

  const keyMinutes: Record<PracticeKey, number> = { E: 0, A: 0, C: 0, G: 0, D: 0 };
  if (raw.keyMinutes && typeof raw.keyMinutes === 'object') {
    for (const k of PRACTICE_KEYS) {
      const val = Number(raw.keyMinutes[k]);
      keyMinutes[k] = Number.isFinite(val) && val >= 0 ? val : 0;
    }
  }

  return {
    version: 1,
    records: raw.records && typeof raw.records === 'object' ? { ...raw.records } : {},
    streakDays: Number.isFinite(Number(raw.streakDays)) ? Math.max(0, Number(raw.streakDays)) : 0,
    lastPracticeDate: typeof raw.lastPracticeDate === 'string' ? raw.lastPracticeDate : null,
    totalSessions: Number.isFinite(Number(raw.totalSessions))
      ? Math.max(0, Number(raw.totalSessions))
      : 0,
    totalMinutes: Number.isFinite(Number(raw.totalMinutes))
      ? Math.max(0, Number(raw.totalMinutes))
      : 0,
    keyMinutes,
  };
}

function diffDays(dateA: string, dateB: string): number {
  const a = new Date(`${dateA}T00:00:00`);
  const b = new Date(`${dateB}T00:00:00`);
  return Math.round((b.getTime() - a.getTime()) / (1000 * 60 * 60 * 24));
}

export function recordSessionCompletion(
  state: ProgressState,
  routine: LeadRoutine,
  bpmAchieved: number,
  minutesPracticed = 10,
  todayStr = getLocalDateString()
): ProgressState {
  const existing: RoutineRecord = state.records[routine.id] ?? {
    completedCount: 0,
    bestBpm: 0,
    lastPracticedIso: new Date().toISOString(),
    favorite: false,
    totalMinutes: 0,
  };

  let streakDays = state.streakDays;
  if (!state.lastPracticeDate) {
    streakDays = 1;
  } else if (state.lastPracticeDate === todayStr) {
    streakDays = Math.max(1, state.streakDays);
  } else {
    const gap = diffDays(state.lastPracticeDate, todayStr);
    streakDays = gap === 1 ? state.streakDays + 1 : 1;
  }

  const nextRecord: RoutineRecord = {
    ...existing,
    completedCount: existing.completedCount + 1,
    bestBpm: Math.max(existing.bestBpm, Math.round(bpmAchieved)),
    lastPracticedIso: new Date().toISOString(),
    totalMinutes: existing.totalMinutes + minutesPracticed,
  };

  return {
    ...state,
    records: {
      ...state.records,
      [routine.id]: nextRecord,
    },
    streakDays,
    lastPracticeDate: todayStr,
    totalSessions: state.totalSessions + 1,
    totalMinutes: state.totalMinutes + minutesPracticed,
    keyMinutes: {
      ...state.keyMinutes,
      [routine.key]: (state.keyMinutes[routine.key] ?? 0) + minutesPracticed,
    },
  };
}

export function toggleFavorite(state: ProgressState, routineId: string): ProgressState {
  const existing: RoutineRecord = state.records[routineId] ?? {
    completedCount: 0,
    bestBpm: 0,
    lastPracticedIso: '',
    favorite: false,
    totalMinutes: 0,
  };
  return {
    ...state,
    records: {
      ...state.records,
      [routineId]: {
        ...existing,
        favorite: !existing.favorite,
      },
    },
  };
}

/**
 * Pareto 80/20 Daily Picker:
 * Scores each routine to maximize skill gain per minute:
 *  - Strongly favors least-practiced keys among E, A, C, G, D
 *  - Favors uncompleted or least-completed routines
 *  - Slightly prioritizes approachable difficulty (1 -> 2 -> 3) for early sessions
 */
export function pickParetoRecommendedRoutine(
  routines: LeadRoutine[],
  state: ProgressState
): LeadRoutine {
  if (routines.length === 0) {
    throw new Error('Cannot pick recommendation from empty routine list');
  }

  const minKeyMinutes = Math.min(...PRACTICE_KEYS.map((k) => state.keyMinutes[k] ?? 0));

  let best = routines[0];
  let bestScore = -Infinity;

  for (const r of routines) {
    const rec = state.records[r.id];
    const completed = rec?.completedCount ?? 0;
    const keyMins = state.keyMinutes[r.key] ?? 0;

    let score = 0;
    // Uncompleted routines get strong boost
    score += completed === 0 ? 50 : Math.max(0, 20 - completed * 6);
    // Least-practiced keys (E, A, C, G, D) get strong boost
    score += Math.max(0, 30 - (keyMins - minKeyMinutes) * 2);
    // Gentle progression ramp based on total sessions
    const idealDiff = state.totalSessions < 4 ? 1 : state.totalSessions < 12 ? 2 : 3;
    score += r.difficulty === idealDiff ? 18 : 6 - Math.abs(r.difficulty - idealDiff) * 4;
    // Prioritize core chord-tone anchors and hybrid on day 1
    if (state.totalSessions < 2 && r.pillar === 'chord-tone-anchors') score += 20;

    if (score > bestScore) {
      bestScore = score;
      best = r;
    }
  }

  return best;
}

export function exportProgressJson(state: ProgressState): string {
  return JSON.stringify(state, null, 2);
}

export function importProgressJson(jsonText: string): ProgressState {
  const parsed = JSON.parse(jsonText) as Partial<ProgressState>;
  if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
    throw new Error('Invalid PentatonicTarget backup file (expected version 1 JSON).');
  }
  return normalizeProgress(parsed);
}
