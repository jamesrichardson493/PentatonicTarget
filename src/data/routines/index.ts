import type {
  LeadRoutine,
  PillarId,
  PracticeKey,
  ProgressState,
  ScaleFlavor,
  SingleLesson,
} from '../../types/guitar';
import { PILLAR1_ANCHORS } from './pillar1Anchors';
import { PILLAR2_APPROACHES } from './pillar2Approaches';
import { PILLAR3_CHANGES } from './pillar3Changes';
import { PILLAR4_HYBRID } from './pillar4Hybrid';
import { PILLAR5_HORIZONTAL } from './pillar5Horizontal';
import { PILLAR6_PHRASING } from './pillar6Phrasing';

export const ALL_ROUTINES: LeadRoutine[] = [
  ...PILLAR1_ANCHORS,
  ...PILLAR2_APPROACHES,
  ...PILLAR3_CHANGES,
  ...PILLAR4_HYBRID,
  ...PILLAR5_HORIZONTAL,
  ...PILLAR6_PHRASING,
];

/** Module series metadata alias used for grouping single lessons in the Library. */
export const ALL_MODULES: LeadRoutine[] = ALL_ROUTINES;

/**
 * Deterministic flat list of all 96 standalone single-topic lessons (24 series × 4 parts).
 * Every lesson owns one focused screen and can be independently checked off as mastered.
 */
export const ALL_LESSONS: SingleLesson[] = (() => {
  let num = 1;
  const lessons: SingleLesson[] = [];
  for (const routine of ALL_ROUTINES) {
    for (const stage of routine.stages) {
      lessons.push({
        id: `${routine.code}-S${stage.stageNumber}`,
        lessonNumber: num++,
        moduleId: routine.code,
        moduleKeyId: routine.id,
        moduleTitle: routine.title,
        moduleSubtitle: routine.progressionSummary,
        partNumber: stage.stageNumber,
        pillar: routine.pillar,
        key: routine.key,
        scaleFlavor: routine.scaleFlavor,
        progressionSummary: routine.progressionSummary,
        cagedBoxes: routine.cagedBoxes,
        difficulty: routine.difficulty,
        title: stage.title,
        targetBpm: stage.targetBpm,
        recommendedDurationSec: stage.durationSec,
        swingDefault: routine.swingDefault,
        focusTag: stage.focusTag,
        listenFor: stage.listenFor,
        coachingTip: stage.coachingTip,
        improvPrompt: stage.improvPrompt,
        paretoWhy: routine.paretoWhy,
        measures: stage.measures,
      });
    }
  }
  return lessons;
})();

const LESSON_INDEX_BY_ID = new Map<string, number>(
  ALL_LESSONS.map((lesson, idx) => [lesson.id, idx])
);

export function getRoutineById(id: string): LeadRoutine | undefined {
  return ALL_ROUTINES.find((r) => r.id === id);
}

export function getLessonById(id: string): SingleLesson | undefined {
  const idx = LESSON_INDEX_BY_ID.get(id);
  return idx !== undefined ? ALL_LESSONS[idx] : undefined;
}

export function getPrevLesson(id: string): SingleLesson | undefined {
  const idx = LESSON_INDEX_BY_ID.get(id);
  if (idx === undefined || idx <= 0) return undefined;
  return ALL_LESSONS[idx - 1];
}

export function getNextLesson(id: string): SingleLesson | undefined {
  const idx = LESSON_INDEX_BY_ID.get(id);
  if (idx === undefined || idx >= ALL_LESSONS.length - 1) return undefined;
  return ALL_LESSONS[idx + 1];
}

export function getLessonsForModule(moduleId: string): SingleLesson[] {
  const normalized = moduleId.toUpperCase();
  return ALL_LESSONS.filter(
    (l) => l.moduleId === moduleId || l.moduleId.toUpperCase() === normalized || l.moduleKeyId === moduleId
  );
}

/**
 * Recommends the next single lesson to master:
 * returns the first uncompleted lesson in order, or cycles through the least-recently practiced one.
 */
export function pickNextLesson(progress: ProgressState): SingleLesson {
  const completedSet = new Set(progress.completedLessonIds);
  const nextUncompleted = ALL_LESSONS.find((l) => !completedSet.has(l.id));
  if (nextUncompleted) return nextUncompleted;

  if (progress.sessions.length === 0) return ALL_LESSONS[0];

  const lastPlayed: Record<string, number> = {};
  for (const s of progress.sessions) {
    lastPlayed[s.lessonId] = Math.max(lastPlayed[s.lessonId] ?? 0, s.timestamp);
  }
  return [...ALL_LESSONS].sort(
    (a, b) => (lastPlayed[a.id] ?? 0) - (lastPlayed[b.id] ?? 0)
  )[0];
}

export function filterRoutines(opts: {
  key?: PracticeKey | 'all';
  scaleFlavor?: ScaleFlavor | 'all';
  pillar?: PillarId | 'all';
  favoritesOnly?: boolean;
  favoriteIds?: Set<string>;
}): LeadRoutine[] {
  return ALL_ROUTINES.filter((r) => {
    if (opts.key && opts.key !== 'all' && r.key !== opts.key) return false;
    if (opts.scaleFlavor && opts.scaleFlavor !== 'all' && r.scaleFlavor !== opts.scaleFlavor) {
      return false;
    }
    if (opts.pillar && opts.pillar !== 'all' && r.pillar !== opts.pillar) return false;
    if (opts.favoritesOnly && (!opts.favoriteIds || !opts.favoriteIds.has(r.id))) {
      return false;
    }
    return true;
  });
}
