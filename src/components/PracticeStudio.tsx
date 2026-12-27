import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock,
  Heart,
  RotateCcw,
  Trophy,
} from 'lucide-react';
import type {
  AutoRampConfig,
  DroneConfig,
  MetronomeSound,
  SingleLesson,
  SubdivisionMode,
} from '../types/guitar';
import { getPillarMeta, SCALE_FLAVOR_LABELS } from '../music/theory';
import { formatTimeMMSS } from '../audio/metronomeMath';
import type { AudioVisualSnapshot, LeadPracticeAudioEngine } from '../audio/LeadPracticeAudioEngine';
import { PendulumMetronome } from './PendulumMetronome';
import { DronePlayerPanel } from './DronePlayerPanel';
import { GuitarProTabView } from './GuitarProTabView';
import { FretboardView } from './FretboardView';
import { EarCoachCard } from './EarCoachCard';

interface PracticeStudioProps {
  lesson: SingleLesson;
  totalLessonCount: number;
  prevLesson?: SingleLesson;
  nextLesson?: SingleLesson;
  engine: LeadPracticeAudioEngine;
  bpm: number;
  isPlaying: boolean;
  sound: MetronomeSound;
  subdivision: SubdivisionMode;
  swingAmount: number;
  countInEnabled: boolean;
  autoRamp: AutoRampConfig;
  enableGuitarRef: boolean;
  metronomeVolume: number;
  guitarVolume: number;
  loopBarIndex: number | null;
  droneConfig: DroneConfig;
  droneRunning: boolean;
  isCompleted: boolean;
  isFavorite: boolean;
  personalBestBpm: number;
  onBack: () => void;
  onSelectLesson: (lesson: SingleLesson) => void;
  onTogglePlay: () => void;
  onBpmChange: (nextBpm: number) => void;
  onSoundChange: (s: MetronomeSound) => void;
  onSubdivisionChange: (m: SubdivisionMode) => void;
  onSwingChange: (val: number) => void;
  onToggleCountIn: () => void;
  onAutoRampChange: (cfg: AutoRampConfig) => void;
  onToggleGuitarRef: () => void;
  onMetronomeVolumeChange: (v: number) => void;
  onGuitarVolumeChange: (v: number) => void;
  onLoopBarChange: (idx: number | null) => void;
  onRestart: () => void;
  onToggleDrone: () => void;
  onDroneConfigChange: (partial: Partial<DroneConfig>) => void;
  onToggleCompleted: () => void;
  onToggleFavorite: () => void;
  onSavePersonalBest: (bpm: number) => void;
  onLogSession: (params: { durationSec: number; maxBpm: number; markCompleted: boolean }) => void;
  onAuditionMidi: (midi: number) => void;
}

export function PracticeStudio({
  lesson,
  totalLessonCount,
  prevLesson,
  nextLesson,
  engine,
  bpm,
  isPlaying,
  sound,
  subdivision,
  swingAmount,
  countInEnabled,
  autoRamp,
  enableGuitarRef,
  metronomeVolume,
  guitarVolume,
  loopBarIndex,
  droneConfig,
  droneRunning,
  isCompleted,
  isFavorite,
  personalBestBpm,
  onBack,
  onSelectLesson,
  onTogglePlay,
  onBpmChange,
  onSoundChange,
  onSubdivisionChange,
  onSwingChange,
  onToggleCountIn,
  onAutoRampChange,
  onToggleGuitarRef,
  onMetronomeVolumeChange,
  onGuitarVolumeChange,
  onLoopBarChange,
  onRestart,
  onToggleDrone,
  onDroneConfigChange,
  onToggleCompleted,
  onToggleFavorite,
  onSavePersonalBest,
  onLogSession,
  onAuditionMidi,
}: PracticeStudioProps) {
  const pillar = getPillarMeta(lesson.pillar);

  // Elapsed focus timer — counts UP only while playing (no auto-jump away!)
  const [elapsedSec, setElapsedSec] = useState(0);
  const [justMasteredBanner, setJustMasteredBanner] = useState(false);
  const [pbSavedToast, setPbSavedToast] = useState(false);
  const maxBpmReachedRef = useRef(lesson.targetBpm);

  const [visualState, setVisualState] = useState<{
    barIdx: number;
    slotIdx: number;
    chord: string | null;
    notes: { string: number; fret: number }[];
  }>({
    barIdx: 0,
    slotIdx: -1,
    chord: lesson.measures[0]?.chord ?? null,
    notes: [],
  });

  // Reset per-lesson studio state cleanly whenever lesson.id changes
  useEffect(() => {
    setElapsedSec(0);
    setJustMasteredBanner(false);
    setPbSavedToast(false);
    maxBpmReachedRef.current = lesson.targetBpm;
    setVisualState({
      barIdx: 0,
      slotIdx: -1,
      chord: lesson.measures[0]?.chord ?? null,
      notes: [],
    });
  }, [lesson.id, lesson.targetBpm, lesson.measures]);

  // Track max BPM reached during this lesson
  useEffect(() => {
    if (bpm > maxBpmReachedRef.current) {
      maxBpmReachedRef.current = bpm;
    }
  }, [bpm]);

  // Count up while playing
  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const flushSessionIfPracticed = useCallback(() => {
    if (elapsedSec >= 15) {
      onLogSession({
        durationSec: elapsedSec,
        maxBpm: Math.max(maxBpmReachedRef.current, bpm),
        markCompleted: false,
      });
    }
  }, [elapsedSec, bpm, onLogSession]);

  const handleMasteryClick = useCallback(() => {
    if (!isCompleted) {
      if (elapsedSec >= 5) {
        onLogSession({
          durationSec: elapsedSec,
          maxBpm: Math.max(maxBpmReachedRef.current, bpm),
          markCompleted: true,
        });
      } else {
        onToggleCompleted();
      }
      setJustMasteredBanner(true);
    } else {
      onToggleCompleted();
      setJustMasteredBanner(false);
    }
  }, [isCompleted, elapsedSec, bpm, onLogSession, onToggleCompleted]);

  const handleNavigateLesson = useCallback(
    (target: SingleLesson) => {
      flushSessionIfPracticed();
      onSelectLesson(target);
    },
    [flushSessionIfPracticed, onSelectLesson]
  );

  const handleBackClick = useCallback(() => {
    flushSessionIfPracticed();
    onBack();
  }, [flushSessionIfPracticed, onBack]);

  const handleSavePb = () => {
    onSavePersonalBest(bpm);
    setPbSavedToast(true);
    window.setTimeout(() => setPbSavedToast(false), 1600);
  };

  // Studio-specific keyboard shortcuts: C (Mastered) and Left/Right (Prev/Next lesson)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }
      if (e.key === 'c' || e.key === 'C') {
        handleMasteryClick();
      } else if (e.key === 'ArrowLeft' && prevLesson) {
        e.preventDefault();
        handleNavigateLesson(prevLesson);
      } else if (e.key === 'ArrowRight' && nextLesson) {
        e.preventDefault();
        handleNavigateLesson(nextLesson);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleMasteryClick, handleNavigateLesson, prevLesson, nextLesson]);

  const handleVisualFrame = (snap: AudioVisualSnapshot) => {
    setVisualState((prev) => {
      const nextBar = snap.isRunning && !snap.isCountIn ? snap.currentBarIndex : 0;
      const nextSlot = snap.isRunning && !snap.isCountIn ? snap.currentSlotInBar : -1;
      const nextChord =
        snap.isRunning && !snap.isCountIn
          ? snap.activeChord
          : lesson.measures[loopBarIndex ?? 0]?.chord ?? null;
      const nextNotes = snap.isRunning && !snap.isCountIn ? snap.activeNotes : [];

      if (
        prev.barIdx === nextBar &&
        prev.slotIdx === nextSlot &&
        prev.chord === nextChord &&
        prev.notes.length === nextNotes.length &&
        prev.notes.every((n, i) => n.string === nextNotes[i]?.string && n.fret === nextNotes[i]?.fret)
      ) {
        return prev;
      }
      return { barIdx: nextBar, slotIdx: nextSlot, chord: nextChord, notes: nextNotes };
    });
  };

  return (
    <div className="grid min-h-0 flex-1 gap-2.5 lg:grid-cols-[1fr_314px] lg:overflow-hidden">
      {/* Left main workspace — single topic per screen, zero desktop scroll */}
      <div className="flex min-h-0 min-w-0 flex-col gap-2">
        {/* Compact Single-Lesson Header */}
        <div className="shrink-0 rounded-2xl border border-[#243044] bg-[#131922] px-3 py-2 shadow-xl">
          {/* Top breadcrumb + controls row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={handleBackClick}
                className="inline-flex items-center gap-1 rounded-lg border border-[#2a364a] bg-[#0f141c] px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-300 transition hover:border-amber-400/50 hover:text-white"
              >
                <ArrowLeft className="h-3 w-3" />
                Lessons
              </button>
              <span className="font-mono text-[10px] font-bold text-slate-400 tabular-nums">
                #{lesson.lessonNumber}/{totalLessonCount}
              </span>
              <span
                className="rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-[#0d1117]"
                style={{ backgroundColor: pillar.accentHex }}
              >
                {pillar.shortLabel}
              </span>
              <span className="rounded border border-sky-400/45 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-sky-200">
                Key {lesson.key}
              </span>
              <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-emerald-200">
                {SCALE_FLAVOR_LABELS[lesson.scaleFlavor]}
              </span>
              <span className="hidden truncate font-mono text-[10px] text-slate-400 xl:inline">
                {lesson.moduleId} · {lesson.moduleTitle} ({lesson.partNumber}/4)
              </span>
            </div>

            {/* Right: Elapsed Timer + Fav + PB + Mastered + Prev/Next */}
            <div className="flex shrink-0 flex-wrap items-center gap-1.5">
              <div
                className="flex items-center gap-1 rounded-lg border border-[#202a3b] bg-[#0d1117] px-2 py-1"
                title="Elapsed focus time (counts while playing)"
              >
                <Clock className="h-3 w-3 text-amber-400" />
                <span className="font-mono text-[10.5px] font-bold text-slate-200 tabular-nums">
                  {formatTimeMMSS(elapsedSec)}
                </span>
                <span className="font-mono text-[9.5px] text-slate-500 tabular-nums">
                  / rec {formatTimeMMSS(lesson.recommendedDurationSec)}
                </span>
                {elapsedSec > 0 && (
                  <button
                    type="button"
                    onClick={() => setElapsedSec(0)}
                    className="ml-0.5 rounded p-0.5 text-slate-500 hover:text-white"
                    title="Reset elapsed timer"
                  >
                    <RotateCcw className="h-2.5 w-2.5" />
                  </button>
                )}
              </div>

              {bpm > personalBestBpm && (
                <button
                  type="button"
                  onClick={handleSavePb}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/45 bg-sky-500/15 px-2 py-1 font-mono text-[10px] font-bold text-sky-200 transition hover:bg-sky-500/25"
                  title="Save current BPM as personal best"
                >
                  <Trophy className="h-3 w-3" />
                  {pbSavedToast ? 'Saved!' : `PB ${bpm}`}
                </button>
              )}

              <button
                type="button"
                onClick={onToggleFavorite}
                className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                  isFavorite
                    ? 'border-rose-400/60 bg-rose-500/15 text-rose-300'
                    : 'border-[#29364a] bg-[#0f141c] text-slate-400 hover:text-white'
                }`}
                title={isFavorite ? 'Remove from Saved' : 'Save lesson'}
              >
                <Heart className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={handleMasteryClick}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10.5px] font-bold transition ${
                  isCompleted
                    ? 'border-emerald-400 bg-emerald-500 text-[#0d1117] hover:bg-emerald-400'
                    : 'border-emerald-400/60 bg-emerald-500/12 text-emerald-200 hover:bg-emerald-500/25'
                }`}
                title="Toggle Mastered (C)"
              >
                {isCompleted ? (
                  <>
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                    Mastered
                  </>
                ) : (
                  <>
                    <Circle className="h-3.5 w-3.5" />
                    Mark as Mastered
                  </>
                )}
              </button>

              <div className="flex items-center gap-0.5 rounded-lg border border-[#253042] bg-[#0d1117] p-0.5">
                <button
                  type="button"
                  disabled={!prevLesson}
                  onClick={() => prevLesson && handleNavigateLesson(prevLesson)}
                  className="inline-flex items-center rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-300 transition hover:bg-[#1a2230] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                  title={prevLesson ? `Previous: ${prevLesson.title} (←)` : 'First lesson'}
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Prev
                </button>
                <button
                  type="button"
                  disabled={!nextLesson}
                  onClick={() => nextLesson && handleNavigateLesson(nextLesson)}
                  className="inline-flex items-center rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-300 transition hover:bg-[#1a2230] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                  title={nextLesson ? `Next: ${nextLesson.title} (→)` : 'Last lesson'}
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Second compact title/meta row */}
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex min-w-0 flex-wrap items-baseline gap-2">
              <h2 className="truncate font-display text-lg font-bold tracking-tight text-white">
                {lesson.title}
              </h2>
              <span className="rounded border border-[#283548] bg-[#0d1117] px-1.5 py-0.5 font-mono text-[9.5px] text-amber-300">
                {lesson.progressionSummary}
              </span>
              <span className="hidden font-mono text-[10px] text-slate-400 sm:inline">
                {lesson.focusTag} · {lesson.cagedBoxes}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-slate-400">
              <span>Target {lesson.targetBpm} BPM</span>
              {personalBestBpm > 0 && (
                <span className="font-bold text-sky-300">PB {personalBestBpm}</span>
              )}
              <span className="text-amber-400">
                {'★'.repeat(lesson.difficulty)}
                <span className="text-slate-700">{'★'.repeat(3 - lesson.difficulty)}</span>
              </span>
            </div>
          </div>

          {/* Slim Post-Mastery Banner */}
          {justMasteredBanner && (
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-400/45 bg-emerald-500/15 px-2.5 py-1 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-100">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                Checked off <strong className="font-mono">{lesson.id}</strong> as mastered!
              </span>
              {nextLesson && (
                <button
                  type="button"
                  onClick={() => handleNavigateLesson(nextLesson)}
                  className="inline-flex items-center gap-1 rounded-md bg-emerald-500 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0d1117] hover:bg-emerald-400"
                >
                  Next: {nextLesson.title}
                  <ChevronRight className="h-3 w-3" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Regular Guitar Pro Tab Sheet (fills available vertical height!) */}
        <GuitarProTabView
          measures={lesson.measures}
          activeBarIndex={visualState.barIdx}
          activeSlotIndex={visualState.slotIdx}
          loopBarIndex={loopBarIndex}
          isPlaying={isPlaying}
          onLoopBarChange={onLoopBarChange}
          onTogglePlay={onTogglePlay}
          onAuditionMidi={onAuditionMidi}
          compact
        />

        {/* Compact Ear Coach Strip ("What to Listen For") */}
        <EarCoachCard
          activeKey={lesson.key}
          stageListenFor={lesson.listenFor}
          coachingTip={lesson.coachingTip}
          improvPrompt={lesson.improvPrompt}
          onAuditionMidi={onAuditionMidi}
          compactStudio
        />

        {/* Compact Synced Fretboard */}
        <FretboardView
          activeKey={lesson.key}
          scaleFlavor={lesson.scaleFlavor}
          activeChord={visualState.chord}
          activeNotes={visualState.notes}
          onAuditionMidi={onAuditionMidi}
          compactStudio
        />
      </div>

      {/* Right control column — Metronome + Drone Player */}
      <div className="flex min-h-0 flex-col gap-2">
        <PendulumMetronome
          engine={engine}
          bpm={bpm}
          targetBpm={lesson.targetBpm}
          isPlaying={isPlaying}
          sound={sound}
          subdivision={subdivision}
          swingAmount={swingAmount}
          countInEnabled={countInEnabled}
          autoRamp={autoRamp}
          enableGuitarRef={enableGuitarRef}
          metronomeVolume={metronomeVolume}
          guitarVolume={guitarVolume}
          barCount={lesson.measures.length}
          onTogglePlay={onTogglePlay}
          onBpmChange={onBpmChange}
          onSoundChange={onSoundChange}
          onSubdivisionChange={onSubdivisionChange}
          onSwingChange={onSwingChange}
          onToggleCountIn={onToggleCountIn}
          onAutoRampChange={onAutoRampChange}
          onToggleGuitarRef={onToggleGuitarRef}
          onMetronomeVolumeChange={onMetronomeVolumeChange}
          onGuitarVolumeChange={onGuitarVolumeChange}
          onRestart={onRestart}
          onVisualFrame={handleVisualFrame}
          compact
        />

        <DronePlayerPanel
          config={droneConfig}
          isRunning={droneRunning}
          activeChord={visualState.chord}
          allowFollowChords
          compact
          onToggleDrone={onToggleDrone}
          onChangeConfig={onDroneConfigChange}
        />
      </div>
    </div>
  );
}
