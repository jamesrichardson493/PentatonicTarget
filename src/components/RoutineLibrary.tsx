import { useMemo, useState } from 'react';
import { ArrowRight, Sparkles, Star } from 'lucide-react';
import type {
  LeadRoutine,
  PillarId,
  PracticeKey,
  ProgressState,
  ScaleFlavor,
} from '../types/guitar';
import { getPillarMeta, PILLARS, PRACTICE_KEYS, SCALE_FLAVOR_LABELS } from '../music/theory';
import { filterRoutines } from '../data/routines';
import { pickParetoRecommendedRoutine } from '../utils/storage';

interface RoutineLibraryProps {
  routines: LeadRoutine[];
  progress: ProgressState;
  activeRoutineId: string;
  onSelectRoutine: (routine: LeadRoutine) => void;
  onToggleFavorite: (routineId: string) => void;
}

export function RoutineLibrary({
  routines,
  progress,
  activeRoutineId,
  onSelectRoutine,
  onToggleFavorite,
}: RoutineLibraryProps) {
  const [selectedKey, setSelectedKey] = useState<PracticeKey | 'all'>('all');
  const [selectedFlavor, setSelectedFlavor] = useState<ScaleFlavor | 'all'>('all');
  const [selectedPillar, setSelectedPillar] = useState<PillarId | 'all'>('all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const recommended = useMemo(
    () => pickParetoRecommendedRoutine(routines, progress),
    [routines, progress]
  );

  const favoriteIds = useMemo(() => {
    const s = new Set<string>();
    Object.entries(progress.records).forEach(([id, rec]) => {
      if (rec.favorite) s.add(id);
    });
    return s;
  }, [progress.records]);

  const filtered = useMemo(
    () =>
      filterRoutines({
        key: selectedKey,
        scaleFlavor: selectedFlavor,
        pillar: selectedPillar,
        favoritesOnly,
        favoriteIds,
      }),
    [selectedKey, selectedFlavor, selectedPillar, favoritesOnly, favoriteIds]
  );

  const recPillar = getPillarMeta(recommended.pillar);

  return (
    <div className="space-y-5">
      {/* 80/20 Today's High-ROI Recommender */}
      <div className="relative overflow-hidden rounded-2xl border border-amber-400/40 bg-gradient-to-r from-[#1a2230] via-[#15202e] to-[#132620] p-5 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-amber-200">
              <Sparkles className="h-3 w-3" />
              Pareto 80/20 · Highest-ROI Next 10 Minutes
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-white">
              {recommended.code}: {recommended.title}
            </h2>
            <p className="mt-1 text-sm text-slate-300">{recommended.paretoWhy}</p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span
                className="rounded px-2 py-0.5 font-bold text-[#0d1117]"
                style={{ backgroundColor: recPillar.accentHex }}
              >
                {recPillar.shortLabel}
              </span>
              <span className="rounded border border-sky-400/40 bg-sky-500/15 px-2 py-0.5 font-bold text-sky-200">
                Key {recommended.key}
              </span>
              <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-200">
                {SCALE_FLAVOR_LABELS[recommended.scaleFlavor]}
              </span>
              <span className="rounded border border-[#2c3a50] bg-[#0d1117] px-2 py-0.5 text-slate-300">
                {recommended.progressionSummary}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onSelectRoutine(recommended)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-400 px-5 py-3 text-sm font-bold text-[#0d1117] shadow-[0_0_24px_rgba(245,158,11,0.3)] transition hover:brightness-110"
          >
            Launch 10-Min Session
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Core 5 Keys */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Key:
            </span>
            <button
              type="button"
              onClick={() => setSelectedKey('all')}
              className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition ${
                selectedKey === 'all'
                  ? 'border-sky-400 bg-sky-500/20 text-white'
                  : 'border-[#263246] bg-[#0f141c] text-slate-400 hover:text-white'
              }`}
            >
              All
            </button>
            {PRACTICE_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSelectedKey(k)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition ${
                  selectedKey === k
                    ? 'border-sky-400 bg-sky-500/25 text-white'
                    : 'border-[#263246] bg-[#0f141c] text-slate-300 hover:text-white'
                }`}
              >
                {k}
              </button>
            ))}
          </div>

          {/* Scale Flavor */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Scale:
            </span>
            {(['all', 'major', 'minor', 'hybrid'] as const).map((fl) => (
              <button
                key={fl}
                type="button"
                onClick={() => setSelectedFlavor(fl)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold capitalize transition ${
                  selectedFlavor === fl
                    ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100'
                    : 'border-[#263246] bg-[#0f141c] text-slate-400 hover:text-white'
                }`}
              >
                {fl}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setFavoritesOnly((p) => !p)}
              className={`ml-1 inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition ${
                favoritesOnly
                  ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                  : 'border-[#263246] bg-[#0f141c] text-slate-400 hover:text-white'
              }`}
            >
              <Star className={`h-3 w-3 ${favoritesOnly ? 'fill-current' : ''}`} />
              Saved
            </button>
          </div>
        </div>

        {/* Pillars */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[#202a3b] pt-3">
          <button
            type="button"
            onClick={() => setSelectedPillar('all')}
            className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
              selectedPillar === 'all'
                ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                : 'border-[#263246] bg-[#0f141c] text-slate-400 hover:text-white'
            }`}
          >
            All 6 Pillars ({routines.length})
          </button>
          {PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPillar(p.id)}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
                selectedPillar === p.id
                  ? 'border-white/50 bg-slate-700/60 text-white'
                  : 'border-[#263246] bg-[#0f141c] text-slate-400 hover:text-white'
              }`}
            >
              {p.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Routine Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-10 text-center text-sm text-slate-400">
          No routines match those filters. Try clearing one filter above.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((r) => {
            const p = getPillarMeta(r.pillar);
            const rec = progress.records[r.id];
            const isActive = r.id === activeRoutineId;

            return (
              <div
                key={r.id}
                onClick={() => onSelectRoutine(r)}
                className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-4 shadow-lg transition hover:-translate-y-0.5 ${
                  isActive
                    ? 'border-amber-400/70 bg-[#182130]'
                    : 'border-[#243044] bg-[#131922] hover:border-slate-500/70'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#0d1117]"
                        style={{ backgroundColor: p.accentHex }}
                      >
                        {r.code}
                      </span>
                      <span className="rounded border border-sky-400/40 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                        {r.key}
                      </span>
                      <span className="rounded border border-emerald-400/35 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold capitalize text-emerald-200">
                        {r.scaleFlavor}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(r.id);
                      }}
                      className={`rounded-lg p-1 transition ${
                        rec?.favorite ? 'text-amber-300' : 'text-slate-600 hover:text-slate-300'
                      }`}
                      title="Save routine"
                    >
                      <Star className={`h-4 w-4 ${rec?.favorite ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <h3 className="mt-2.5 text-base font-bold text-white group-hover:text-amber-200 transition">
                    {r.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] text-amber-300/90">
                    {r.progressionSummary}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {r.listenForSummary}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#202a3b] pt-2.5 font-mono text-[10px] text-slate-400">
                  <span>{r.cagedBoxes}</span>
                  <div className="flex items-center gap-2">
                    {rec && rec.completedCount > 0 ? (
                      <span className="text-emerald-300 font-semibold">
                        ✓ {rec.completedCount}× · PB {rec.bestBpm}
                      </span>
                    ) : (
                      <span className="text-slate-500">4 stages · 10:00</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
