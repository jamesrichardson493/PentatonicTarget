import { useMemo, useState } from 'react';
import {
  Check,
  Clock,
  Flame,
  Heart,
  Play,
  Search,
  Sparkles,
  Trophy,
} from 'lucide-react';
import type {
  PillarId,
  PracticeKey,
  ProgressState,
  ScaleFlavor,
  SingleLesson,
} from '../types/guitar';
import {
  getPillarMeta,
  PILLARS,
  PRACTICE_KEYS,
  SCALE_FLAVOR_LABELS,
} from '../music/theory';
import { ALL_LESSONS, ALL_MODULES, pickNextLesson } from '../data/routines';
import { formatTimeMMSS } from '../audio/metronomeMath';

interface LessonLibraryProps {
  progress: ProgressState;
  activeLessonId: string;
  onSelectLesson: (lesson: SingleLesson) => void;
  onToggleCompleted: (lessonId: string) => void;
  onToggleFavorite: (lessonId: string) => void;
}

type StatusFilter = 'all' | 'todo' | 'mastered' | 'saved';

export function LessonLibrary({
  progress,
  activeLessonId,
  onSelectLesson,
  onToggleCompleted,
  onToggleFavorite,
}: LessonLibraryProps) {
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>('all');
  const [selectedKey, setSelectedKey] = useState<PracticeKey | 'all'>('all');
  const [selectedFlavor, setSelectedFlavor] = useState<ScaleFlavor | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [search, setSearch] = useState('');

  const completedSet = useMemo(
    () => new Set(progress.completedLessonIds),
    [progress.completedLessonIds]
  );
  const favoriteSet = useMemo(
    () => new Set(progress.favoriteLessonIds),
    [progress.favoriteLessonIds]
  );
  const nextLesson = useMemo(() => pickNextLesson(progress), [progress]);
  const nextPillar = getPillarMeta(nextLesson.pillar);

  const filteredLessons = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_LESSONS.filter((lesson) => {
      if (selectedPillar !== 'all' && lesson.pillar !== selectedPillar) return false;
      if (selectedKey !== 'all' && lesson.key !== selectedKey) return false;
      if (selectedFlavor !== 'all' && lesson.scaleFlavor !== selectedFlavor) return false;
      if (selectedDifficulty !== 'all' && lesson.difficulty !== selectedDifficulty) return false;
      if (statusFilter === 'todo' && completedSet.has(lesson.id)) return false;
      if (statusFilter === 'mastered' && !completedSet.has(lesson.id)) return false;
      if (statusFilter === 'saved' && !favoriteSet.has(lesson.id)) return false;
      if (q) {
        const hay =
          `${lesson.id} ${lesson.title} ${lesson.moduleId} ${lesson.moduleTitle} ${lesson.focusTag} ${lesson.key} ${lesson.scaleFlavor} ${lesson.progressionSummary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    selectedPillar,
    selectedKey,
    selectedFlavor,
    selectedDifficulty,
    statusFilter,
    search,
    completedSet,
    favoriteSet,
  ]);

  // Group filtered single lessons under parent module series headers
  const groupedModules = useMemo(() => {
    const map = new Map<string, SingleLesson[]>();
    for (const lesson of filteredLessons) {
      const list = map.get(lesson.moduleId);
      if (list) list.push(lesson);
      else map.set(lesson.moduleId, [lesson]);
    }
    return ALL_MODULES.filter((mod) => map.has(mod.code)).map((mod) => {
      const allModLessons = ALL_LESSONS.filter((l) => l.moduleId === mod.code);
      const moduleDone = allModLessons.filter((l) => completedSet.has(l.id)).length;
      return {
        module: mod,
        lessons: map.get(mod.code) ?? [],
        moduleDone,
        moduleTotal: allModLessons.length,
      };
    });
  }, [filteredLessons, completedSet]);

  const totalMastered = ALL_LESSONS.filter((l) => completedSet.has(l.id)).length;
  const overallPct = Math.round((totalMastered / ALL_LESSONS.length) * 100);

  return (
    <div className="space-y-5">
      {/* Next Lesson to Master Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-amber-400/35 bg-gradient-to-br from-[#1a2230] via-[#141c28] to-[#11241f] p-5 shadow-2xl">
        <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-amber-500/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-500/15 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-amber-200">
                <Sparkles className="h-3 w-3" />
                Next Lesson to Master
              </span>
              <span
                className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0d1117]"
                style={{ backgroundColor: nextPillar.accentHex }}
              >
                {nextPillar.shortLabel}
              </span>
              <span className="font-mono text-[11px] font-semibold text-slate-400">
                Lesson #{nextLesson.lessonNumber} of {ALL_LESSONS.length} · {nextLesson.moduleId} (
                {nextLesson.partNumber}/4)
              </span>
            </div>

            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {nextLesson.title}
            </h2>
            <p className="max-w-2xl text-sm text-slate-300">
              {nextLesson.moduleTitle} — {nextLesson.focusTag}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-amber-400" />~
                {formatTimeMMSS(nextLesson.recommendedDurationSec)} focused drill
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Flame className="h-3.5 w-3.5 text-emerald-400" />
                {nextLesson.targetBpm} BPM
              </span>
              <span className="rounded-md border border-sky-400/40 bg-sky-500/15 px-2 py-0.5 font-bold text-sky-200">
                Key {nextLesson.key} · {SCALE_FLAVOR_LABELS[nextLesson.scaleFlavor]}
              </span>
              <span className="rounded-md border border-[#2a364a] bg-[#0d1117] px-2 py-0.5 text-amber-200">
                {nextLesson.progressionSummary}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="min-w-[132px] rounded-xl border border-[#2b384d] bg-[#0d1117]/85 px-4 py-2.5 text-center">
              <div className="font-mono text-xl font-bold text-white tabular-nums">
                {totalMastered}/{ALL_LESSONS.length}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {overallPct}% Mastered
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#1e293b]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${overallPct}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-400 px-5 py-3 text-sm font-bold text-[#0d1117] shadow-[0_0_24px_rgba(245,158,11,0.3)] transition hover:brightness-110"
            >
              <Play className="h-4 w-4 fill-current" />
              Practice Lesson
            </button>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="space-y-3 rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
        {/* Pillar Tabs with done/total counts */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedPillar('all')}
            className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
              selectedPillar === 'all'
                ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:border-slate-500 hover:text-white'
            }`}
          >
            All ({totalMastered}/{ALL_LESSONS.length})
          </button>
          {PILLARS.map((pillar) => {
            const pLessons = ALL_LESSONS.filter((l) => l.pillar === pillar.id);
            const pDone = pLessons.filter((l) => completedSet.has(l.id)).length;
            const active = selectedPillar === pillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setSelectedPillar(pillar.id)}
                className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-semibold transition ${
                  active
                    ? 'border-white/50 bg-slate-700/60 text-white'
                    : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:border-slate-500 hover:text-white'
                }`}
              >
                <span
                  className="mr-1.5 inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: pillar.accentHex }}
                />
                {pillar.shortLabel} ({pDone}/{pLessons.length})
              </button>
            );
          })}
        </div>

        {/* Search + Key + Scale + Status + Difficulty */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#202a3b] pt-3">
          <div className="relative min-w-[210px] max-w-xs flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search lessons, chords, keys, tags..."
              className="w-full rounded-xl border border-[#253042] bg-[#0d1117] py-1.5 pr-3 pl-8 text-xs text-white placeholder-slate-500 outline-none transition focus:border-amber-400/60"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {/* Key filter */}
            <div className="flex items-center gap-0.5 rounded-xl border border-[#253042] bg-[#0d1117] p-0.5">
              <button
                type="button"
                onClick={() => setSelectedKey('all')}
                className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition ${
                  selectedKey === 'all' ? 'bg-sky-500/25 text-sky-200' : 'text-slate-400 hover:text-white'
                }`}
              >
                All
              </button>
              {PRACTICE_KEYS.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setSelectedKey(k)}
                  className={`rounded-lg px-2 py-1 font-mono text-[10px] font-bold transition ${
                    selectedKey === k ? 'bg-sky-500/25 text-sky-200' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>

            {/* Scale flavor */}
            <div className="flex items-center gap-0.5 rounded-xl border border-[#253042] bg-[#0d1117] p-0.5">
              {(['all', 'major', 'minor', 'hybrid'] as const).map((fl) => (
                <button
                  key={fl}
                  type="button"
                  onClick={() => setSelectedFlavor(fl)}
                  className={`rounded-lg px-2 py-1 font-mono text-[10px] font-semibold capitalize transition ${
                    selectedFlavor === fl
                      ? 'bg-emerald-500/20 text-emerald-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {fl}
                </button>
              ))}
            </div>

            {/* Status filter */}
            <div className="flex items-center gap-0.5 rounded-xl border border-[#253042] bg-[#0d1117] p-0.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'todo', label: 'To Master' },
                  { id: 'mastered', label: 'Mastered' },
                  { id: 'saved', label: 'Saved' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStatusFilter(item.id)}
                  className={`rounded-lg px-2 py-1 font-mono text-[10px] font-semibold transition ${
                    statusFilter === item.id
                      ? item.id === 'mastered'
                        ? 'bg-emerald-500/20 text-emerald-200'
                        : item.id === 'saved'
                        ? 'bg-rose-500/20 text-rose-200'
                        : 'bg-[#1f293a] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Difficulty filter */}
            <div className="flex items-center gap-0.5 rounded-xl border border-[#253042] bg-[#0d1117] p-0.5">
              {(['all', 1, 2, 3] as const).map((diff) => (
                <button
                  key={diff}
                  type="button"
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`rounded-lg px-2 py-1 font-mono text-[10px] font-semibold transition ${
                    selectedDifficulty === diff
                      ? 'bg-[#1f293a] text-amber-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {diff === 'all' ? 'All ★' : `${diff}★`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grouped Single-Lesson Checklist */}
      {groupedModules.length === 0 ? (
        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-10 text-center">
          <p className="text-sm text-slate-400">No lessons match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedPillar('all');
              setSelectedKey('all');
              setSelectedFlavor('all');
              setSelectedDifficulty('all');
              setStatusFilter('all');
              setSearch('');
            }}
            className="mt-3 rounded-lg border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {groupedModules.map(({ module, lessons, moduleDone, moduleTotal }) => {
            const pillar = getPillarMeta(module.pillar);
            const modPct = Math.round((moduleDone / Math.max(1, moduleTotal)) * 100);
            return (
              <section
                key={module.code}
                className="overflow-hidden rounded-2xl border border-[#243044] bg-[#131922] shadow-lg"
              >
                {/* Module series header (grouping only) */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1f293a] bg-[#101620] px-4 py-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0d1117]"
                      style={{ backgroundColor: pillar.accentHex }}
                    >
                      {module.code}
                    </span>
                    <h3 className="text-sm font-bold text-white">{module.title}</h3>
                    <span className="rounded border border-sky-400/35 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                      Key {module.key}
                    </span>
                    <span className="rounded border border-emerald-400/35 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold capitalize text-emerald-200">
                      {module.scaleFlavor}
                    </span>
                    <span className="font-mono text-[10.5px] text-amber-300/90">
                      {module.progressionSummary}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[10.5px] font-semibold text-slate-300 tabular-nums">
                      {moduleDone}/{moduleTotal} mastered
                    </span>
                    <div className="h-1.5 w-20 overflow-hidden rounded-full bg-[#1e293b]">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${modPct}%`,
                          backgroundColor: moduleDone === moduleTotal ? '#10b981' : pillar.accentHex,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Single Lesson Checklist Rows */}
                <div className="divide-y divide-[#1c2535]">
                  {lessons.map((lesson) => {
                    const isMastered = completedSet.has(lesson.id);
                    const isFav = favoriteSet.has(lesson.id);
                    const pb = progress.personalBests[lesson.id];
                    const isActive = lesson.id === activeLessonId;

                    return (
                      <div
                        key={lesson.id}
                        className={`flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 transition ${
                          isActive
                            ? 'bg-amber-500/10'
                            : isMastered
                            ? 'bg-emerald-500/[0.04] hover:bg-emerald-500/[0.08]'
                            : 'hover:bg-[#17202e]'
                        }`}
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          {/* Inline mastery checkbox */}
                          <button
                            type="button"
                            onClick={() => onToggleCompleted(lesson.id)}
                            className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition ${
                              isMastered
                                ? 'border-emerald-400 bg-emerald-500 text-[#0d1117]'
                                : 'border-[#334155] bg-[#0d1117] text-transparent hover:border-emerald-400/70'
                            }`}
                            aria-label={
                              isMastered
                                ? `Unmark ${lesson.title} as mastered`
                                : `Mark ${lesson.title} as mastered`
                            }
                            title={isMastered ? 'Mastered — click to uncheck' : 'Mark as mastered'}
                          >
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          </button>

                          {/* Sequential # badge */}
                          <span className="w-8 shrink-0 font-mono text-[11px] font-bold text-slate-500 tabular-nums">
                            #{String(lesson.lessonNumber).padStart(2, '0')}
                          </span>

                          {/* Clickable lesson title + focus tag */}
                          <button
                            type="button"
                            onClick={() => onSelectLesson(lesson)}
                            className="flex min-w-0 flex-1 flex-wrap items-center gap-2 text-left"
                          >
                            <span
                              className={`truncate text-sm font-semibold transition ${
                                isMastered
                                  ? 'text-emerald-200 hover:text-white'
                                  : 'text-white hover:text-amber-200'
                              }`}
                            >
                              {lesson.title}
                            </span>
                            <span className="rounded border border-[#283548] bg-[#0d1117] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                              {lesson.focusTag}
                            </span>
                          </button>
                        </div>

                        {/* Meta + Favorite + Practice CTA */}
                        <div className="flex shrink-0 items-center gap-2.5 font-mono text-[10.5px]">
                          <span className="hidden text-amber-400/85 sm:inline">
                            {'★'.repeat(lesson.difficulty)}
                            <span className="text-slate-700">{'★'.repeat(3 - lesson.difficulty)}</span>
                          </span>
                          <span className="w-16 text-right text-slate-300 tabular-nums">
                            {lesson.targetBpm} BPM
                          </span>
                          {pb && pb > 0 ? (
                            <span className="inline-flex items-center gap-1 rounded border border-sky-400/35 bg-sky-500/10 px-1.5 py-0.5 text-[9.5px] font-bold text-sky-200 tabular-nums">
                              <Trophy className="h-2.5 w-2.5" />
                              {pb}
                            </span>
                          ) : (
                            <span className="hidden w-12 sm:inline" />
                          )}
                          <button
                            type="button"
                            onClick={() => onToggleFavorite(lesson.id)}
                            className={`rounded-lg p-1 transition ${
                              isFav ? 'text-rose-400' : 'text-slate-600 hover:text-slate-300'
                            }`}
                            title={isFav ? 'Remove from Saved' : 'Save lesson'}
                          >
                            <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectLesson(lesson)}
                            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[10.5px] font-bold text-amber-200 transition hover:bg-amber-500 hover:text-[#0d1117]"
                          >
                            <Play className="h-3 w-3 fill-current" />
                            Practice
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
