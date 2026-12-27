import { useEffect, useState } from 'react';
import { CheckCircle2, Clock, Pause, Play, RotateCcw, Star } from 'lucide-react';
import type {
  AutoRampConfig,
  DroneConfig,
  LeadRoutine,
  MetronomeSound,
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
  routine: LeadRoutine;
  stageIndex: number;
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
  isFavorite: boolean;
  bestBpm: number;
  completedCount: number;
  onSelectStage: (idx: number) => void;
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
  onToggleFavorite: () => void;
  onCompleteSession: (minutesPracticed: number) => void;
  onAuditionMidi: (midi: number) => void;
}

export function PracticeStudio({
  routine,
  stageIndex,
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
  isFavorite,
  bestBpm,
  completedCount,
  onSelectStage,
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
  onToggleFavorite,
  onCompleteSession,
  onAuditionMidi,
}: PracticeStudioProps) {
  const stage = routine.stages[stageIndex];
  const pillar = getPillarMeta(routine.pillar);

  const [sessionRunning, setSessionRunning] = useState(false);
  const [stageElapsedSec, setStageElapsedSec] = useState(0);
  const [loggedToast, setLoggedToast] = useState(false);

  const [visualState, setVisualState] = useState<{
    barIdx: number;
    slotIdx: number;
    chord: string | null;
    notes: { string: number; fret: number }[];
  }>({
    barIdx: 0,
    slotIdx: -1,
    chord: stage.measures[0]?.chord ?? null,
    notes: [],
  });

  // Reset stage timer when switching routine or stage
  useEffect(() => {
    setStageElapsedSec(0);
  }, [routine.id, stageIndex]);

  useEffect(() => {
    setSessionRunning(false);
    setStageElapsedSec(0);
  }, [routine.id]);

  // 10-minute Pareto auto-advance timer
  useEffect(() => {
    if (!sessionRunning) return;
    const id = window.setInterval(() => {
      setStageElapsedSec((prev) => {
        const next = prev + 1;
        if (next >= stage.durationSec) {
          if (stageIndex < 3) {
            onSelectStage(stageIndex + 1);
            return 0;
          }
          setSessionRunning(false);
          return stage.durationSec;
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [sessionRunning, stage.durationSec, stageIndex, onSelectStage]);

  const handleVisualFrame = (snap: AudioVisualSnapshot) => {
    setVisualState((prev) => {
      const nextBar = snap.isRunning && !snap.isCountIn ? snap.currentBarIndex : 0;
      const nextSlot = snap.isRunning && !snap.isCountIn ? snap.currentSlotInBar : -1;
      const nextChord =
        snap.isRunning && !snap.isCountIn
          ? snap.activeChord
          : stage.measures[loopBarIndex ?? 0]?.chord ?? null;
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

  const handleLogComplete = () => {
    const mins = Math.max(1, Math.round(totalElapsedSec / 60) || 10);
    onCompleteSession(mins);
    setLoggedToast(true);
    window.setTimeout(() => setLoggedToast(false), 2600);
  };

  const priorDurationSec = routine.stages
    .slice(0, stageIndex)
    .reduce((sum, s) => sum + s.durationSec, 0);
  const totalElapsedSec = priorDurationSec + stageElapsedSec;
  const totalSessionSec = routine.stages.reduce((sum, s) => sum + s.durationSec, 0);

  return (
    <div className="grid min-h-0 flex-1 gap-2.5 lg:grid-cols-[1fr_314px] lg:overflow-hidden">
      {/* Left main workspace — fits cleanly on 1 desktop screen with zero scroll */}
      <div className="flex min-h-0 min-w-0 flex-col gap-2">
        {/* Compact Routine Header + 4-Stage Stepper */}
        <div className="shrink-0 rounded-2xl border border-[#243044] bg-[#131922] px-3.5 py-2 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex min-w-0 flex-wrap items-center gap-1.5">
              <span
                className="rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#0d1117]"
                style={{ backgroundColor: pillar.accentHex }}
              >
                {routine.code}
              </span>
              <span className="rounded border border-sky-400/50 bg-sky-500/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-sky-200">
                {routine.key}
              </span>
              <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-emerald-200">
                {SCALE_FLAVOR_LABELS[routine.scaleFlavor]}
              </span>
              <h2 className="truncate font-display text-lg font-bold tracking-tight text-white">
                {routine.title}
              </h2>
              <span className="hidden rounded border border-[#2a364a] bg-[#0f141c] px-1.5 py-0.5 font-mono text-[10px] text-amber-300/90 md:inline">
                {routine.progressionSummary}
              </span>
              {bestBpm > 0 && (
                <span className="font-mono text-[10px] font-semibold text-amber-300">
                  PB {bestBpm}
                </span>
              )}
              {completedCount > 0 && (
                <span className="font-mono text-[10px] text-emerald-300">
                  ✓{completedCount}×
                </span>
              )}
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {/* Compact 10m Session Timer */}
              <div className="flex items-center gap-1.5 rounded-lg border border-[#202a3b] bg-[#0d1117] px-2 py-1">
                <Clock className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-mono text-[11px] font-bold text-slate-200 tabular-nums">
                  {formatTimeMMSS(totalElapsedSec)}/{formatTimeMMSS(totalSessionSec)}
                </span>
                <button
                  type="button"
                  onClick={() => setSessionRunning((p) => !p)}
                  className="rounded border border-amber-400/50 bg-amber-500/15 p-0.5 text-amber-200 hover:bg-amber-500/25"
                  title={sessionRunning ? 'Pause 10m Timer' : 'Start 10m Timer'}
                >
                  {sessionRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSessionRunning(false);
                    setStageElapsedSec(0);
                    onSelectStage(0);
                  }}
                  className="rounded p-0.5 text-slate-400 hover:text-white"
                  title="Reset 10m Timer"
                >
                  <RotateCcw className="h-3 w-3" />
                </button>
              </div>

              <button
                type="button"
                onClick={onToggleFavorite}
                className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                  isFavorite
                    ? 'border-amber-400/70 bg-amber-500/20 text-amber-300'
                    : 'border-[#29364a] bg-[#0f141c] text-slate-400 hover:text-white'
                }`}
                title="Favorite routine"
              >
                <Star className={`h-3.5 w-3.5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={handleLogComplete}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-[10.5px] font-bold transition ${
                  loggedToast
                    ? 'bg-emerald-500 text-[#0d1117]'
                    : 'border border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {loggedToast ? 'Logged!' : 'Log'}
              </button>
            </div>
          </div>

          {/* Slim 4-Stage Stepper */}
          <div className="mt-1.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
            {routine.stages.map((st, idx) => {
              const active = idx === stageIndex;
              const done = idx < stageIndex;
              return (
                <button
                  key={st.stageNumber}
                  type="button"
                  onClick={() => onSelectStage(idx)}
                  className={`flex items-center justify-between gap-1 rounded-lg border px-2 py-1 text-left transition ${
                    active
                      ? 'border-amber-400/75 bg-amber-500/18 text-white'
                      : done
                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                      : 'border-[#222d3f] bg-[#0d1117] text-slate-400 hover:border-slate-500 hover:text-slate-200'
                  }`}
                >
                  <div className="min-w-0 truncate text-[11px] font-semibold">
                    <span className="mr-1 font-mono text-[9.5px] font-bold opacity-75">
                      S{st.stageNumber}
                    </span>
                    {st.title}
                  </div>
                  <span className="shrink-0 font-mono text-[9.5px] opacity-75 tabular-nums">
                    {st.targetBpm}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Regular Guitar Pro Tab Sheet (fills available vertical height!) */}
        <GuitarProTabView
          measures={stage.measures}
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
          activeKey={routine.key}
          stageListenFor={stage.listenFor}
          coachingTip={stage.coachingTip}
          improvPrompt={stage.improvPrompt}
          onAuditionMidi={onAuditionMidi}
          compactStudio
        />

        {/* Compact Synced Fretboard */}
        <FretboardView
          activeKey={routine.key}
          scaleFlavor={routine.scaleFlavor}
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
          targetBpm={stage.targetBpm}
          isPlaying={isPlaying}
          sound={sound}
          subdivision={subdivision}
          swingAmount={swingAmount}
          countInEnabled={countInEnabled}
          autoRamp={autoRamp}
          enableGuitarRef={enableGuitarRef}
          metronomeVolume={metronomeVolume}
          guitarVolume={guitarVolume}
          barCount={stage.measures.length}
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
