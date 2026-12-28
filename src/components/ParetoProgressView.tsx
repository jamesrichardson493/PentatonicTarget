import { useRef, useState } from 'react';
import { CheckCircle2, Clock, Download, Flame, Sparkles, Trophy, Upload } from 'lucide-react';
import type { ProgressState } from '../types/guitar';
import { PILLARS, PRACTICE_KEYS } from '../music/theory';
import { ALL_LESSONS, getLessonById } from '../data/routines';
import { exportProgressJson, importAndMergeProgressJson } from '../utils/storage';
import { formatTimeMMSS } from '../audio/metronomeMath';

interface ParetoProgressViewProps {
  progress: ProgressState;
  onImportProgress: (next: ProgressState) => void;
  onSelectLessonId: (lessonId: string) => void;
}

const PARETO_LAWS = [
  {
    num: '01',
    title: 'The 3rd Rule',
    body: 'Roots sound safe; 3rds (and b3rds) sound like music. Landing on the 3rd on beat 1 accounts for ~80% of "I can hear the chord changes!"',
    accent: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200',
  },
  {
    num: '02',
    title: 'The Two-Box Unlock',
    body: 'Don’t waste months memorizing 5 shapes in isolation. 80% of classic solos live inside Box 1 + Box 2 connected by one G-string slide.',
    accent: 'border-amber-500/35 bg-amber-500/10 text-amber-200',
  },
  {
    num: '03',
    title: 'Relative Twins',
    body: 'G Maj = E Min, C Maj = A Min, D Maj = B Min. Learn ONE pentatonic shape and immediately play both sweet major and soulful minor by shifting which note you rest on.',
    accent: 'border-sky-500/35 bg-sky-500/10 text-sky-200',
  },
  {
    num: '04',
    title: 'Bend to Target Pitch',
    body: 'A fast sloppy bend kills a great solo. Spend 2 minutes per day matching your bent pitch against the drone until the wobble stops dead.',
    accent: 'border-violet-500/35 bg-violet-500/10 text-violet-200',
  },
  {
    num: '05',
    title: 'The 50% Silence Rule',
    body: 'Leaving deliberate space between 3-note motifs makes your target chord tones hit twice as hard and teaches your ear to hear the next bar early.',
    accent: 'border-rose-500/35 bg-rose-500/10 text-rose-200',
  },
];

export function ParetoProgressView({
  progress,
  onImportProgress,
  onSelectLessonId,
}: ParetoProgressViewProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const completedSet = new Set(progress.completedLessonIds);
  const masteredCount = ALL_LESSONS.filter((l) => completedSet.has(l.id)).length;
  const totalMinutes = Math.round(progress.totalPracticeSec / 60);
  const fastestPb = Object.values(progress.personalBests).reduce((a, b) => Math.max(a, b), 0);

  const handleExport = () => {
    const blob = new Blob([exportProgressJson(progress)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pentatonic-target-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup exported.');
    window.setTimeout(() => setStatusMsg(null), 2200);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const merged = importAndMergeProgressJson(progress, text);
      const added = merged.completedLessonIds.length - progress.completedLessonIds.length;
      onImportProgress(merged);
      setStatusMsg(
        `Merged: ${merged.completedLessonIds.length} mastered lessons (+${Math.max(0, added)} new).`
      );
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : 'Failed to import backup.');
    }
    e.target.value = '';
    window.setTimeout(() => setStatusMsg(null), 3000);
  };

  return (
    <div className="space-y-5">
      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>Lessons Mastered</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-white tabular-nums">
            {masteredCount}
            <span className="text-base font-normal text-slate-500"> / {ALL_LESSONS.length}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>Practice Time</span>
            <Clock className="h-4 w-4 text-sky-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-sky-300 tabular-nums">
            {totalMinutes} <span className="text-sm font-normal text-slate-400">min</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>Daily Streak</span>
            <Flame className="h-4 w-4 text-amber-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-white tabular-nums">
            {progress.streakDays}{' '}
            <span className="text-sm font-normal text-slate-400">
              {progress.streakDays === 1 ? 'day' : 'days'}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
          <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>Fastest PB</span>
            <Trophy className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="mt-2 font-mono text-3xl font-bold text-emerald-300 tabular-nums">
            {fastestPb || '—'}
            {fastestPb > 0 && (
              <span className="ml-1 text-sm font-normal text-slate-400">BPM</span>
            )}
          </div>
        </div>
      </div>

      {/* The 5 Pareto Laws */}
      <div className="rounded-2xl border border-[#243044] bg-[#131922] p-5 shadow-xl">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400" />
          <h2 className="font-display text-xl font-bold text-white">
            The 5 Pareto (80/20) Laws of Chord-Tone Lead Guitar
          </h2>
        </div>
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {PARETO_LAWS.map((law) => (
            <div key={law.num} className={`rounded-xl border p-3.5 ${law.accent}`}>
              <div className="font-mono text-[10px] font-bold opacity-80">RULE {law.num}</div>
              <h3 className="mt-1 text-sm font-bold text-white">{law.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-200/90">{law.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Key Coverage & 6-Pillar Mastery */}
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-5 shadow-xl">
          <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
            Core 5-Key Mastery (E · A · C · G · D)
          </h3>
          <div className="space-y-3">
            {PRACTICE_KEYS.map((k) => {
              const inKey = ALL_LESSONS.filter((l) => l.key === k);
              const done = inKey.filter((l) => completedSet.has(l.id)).length;
              const pct = inKey.length > 0 ? Math.round((done / inKey.length) * 100) : 0;
              return (
                <div key={k} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-sky-300">Key of {k}</span>
                    <span className="text-slate-400 tabular-nums">
                      {done} / {inKey.length} lessons
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#0d1117]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-all"
                      style={{ width: `${done === 0 ? 0 : Math.max(3, pct)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-5 shadow-xl">
          <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
            6-Pillar Mastery (6 × 16 Lessons)
          </h3>
          <div className="space-y-3">
            {PILLARS.map((p) => {
              const inPillar = ALL_LESSONS.filter((l) => l.pillar === p.id);
              const done = inPillar.filter((l) => completedSet.has(l.id)).length;
              const pct = inPillar.length > 0 ? Math.round((done / inPillar.length) * 100) : 0;
              return (
                <div key={p.id} className="space-y-1">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-semibold text-slate-200">{p.title}</span>
                    <span className="text-slate-400 tabular-nums">
                      {done} / {inPillar.length}
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#0d1117]">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${done === 0 ? 0 : Math.max(3, pct)}%`,
                        backgroundColor: p.accentHex,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Practice Log */}
      <section className="rounded-2xl border border-[#243044] bg-[#131922] p-5 shadow-xl">
        <h3 className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
          Recent Practice Log
        </h3>
        {progress.sessions.length === 0 ? (
          <p className="text-xs text-slate-400">
            Practice a single lesson and check it off as mastered to start building your practice log.
          </p>
        ) : (
          <div className="divide-y divide-[#1e293b]">
            {progress.sessions.slice(0, 12).map((session) => {
              const lesson = getLessonById(session.lessonId);
              return (
                <div
                  key={session.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#0d1117] px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                      {session.lessonId}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectLessonId(session.lessonId)}
                      className="font-semibold text-white transition hover:text-amber-300"
                    >
                      {lesson ? lesson.title : session.lessonId}
                    </button>
                    {session.completedFull && (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-emerald-300">
                        Mastered
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[11px] text-slate-400 tabular-nums">
                    <span>{formatTimeMMSS(session.durationSec)}</span>
                    <span className="text-sky-300">{session.maxBpm} BPM</span>
                    <span>{session.dateIso}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Backup Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
        <div>
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
            Local-First Backup
          </h3>
          <p className="text-xs text-slate-400">
            All streaks, mastered lessons, favorites, and personal best BPMs stay in your browser.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {statusMsg && <span className="font-mono text-xs text-emerald-300">{statusMsg}</span>}
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2c3a50] bg-[#192231] px-3 py-2 font-mono text-xs font-semibold text-slate-200 hover:border-sky-400/60"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#2c3a50] bg-[#192231] px-3 py-2 font-mono text-xs font-semibold text-slate-200 hover:border-emerald-400/60"
          >
            <Upload className="h-3.5 w-3.5" />
            Import / Merge JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
}
