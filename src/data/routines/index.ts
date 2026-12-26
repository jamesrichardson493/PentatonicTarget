import type { LeadRoutine, PillarId, PracticeKey, ScaleFlavor } from '../../types/guitar';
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

export function getRoutineById(id: string): LeadRoutine | undefined {
  return ALL_ROUTINES.find((r) => r.id === id);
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
