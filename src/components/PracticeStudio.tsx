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
    <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
      {/* Left main workspace */}
      <div className="space-y-4 min-w-0">
        {/* Routine Header + 10-Min Stage Progress */}
        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#0d1117]"
                  style={{ backgroundColor: pillar.accentHex }}
                >
                  {routine.code}
                </span>
                <span className="rounded-md border border-sky-400/50 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-sky-200">
                  Key {routine.key}
                </span>
                <span className="rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200">
                  {SCALE_FLAVOR_LABELS[routine.scaleFlavor]}
                </span>
                <span className="rounded-md border border-[#2a364a] bg-[#0f141c] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  {routine.progressionSummary}
                </span>
              </div>

              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                {routine.title}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                {routine.cagedBoxes} · Difficulty {'●'.repeat(routine.difficulty)}
                {'○'.repeat(3 - routine.difficulty)}
                {bestBpm > 0 && (
                  <span className="ml-2 font-mono text-amber-300">PB: {bestBpm} BPM</span>
                )}
                {completedCount > 0 && (
                  <span className="ml-2 font-mono text-emerald-300">
                    ✓ {completedCount}× done
                  </span>
                )}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleFavorite}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition ${
                  isFavorite
                    ? 'border-amber-400/70 bg-amber-500/20 text-amber-300'
                    : 'border-[#29364a] bg-[#0f141c] text-slate-400 hover:text-white'
                }`}
                title="Favorite routine"
              >
                <Star className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={handleLogComplete}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-xs font-bold transition ${
                  loggedToast
                    ? 'bg-emerald-500 text-[#0d1117]'
                    : 'border border-emerald-400/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {loggedToast ? 'Session Logged!' : 'Log Session'}
              </button>
            </div>
          </div>

          {/* 4-Stage 10:00 Session Timer & Stepper */}
          <div className="mt-4 rounded-xl border border-[#202a3b] bg-[#0d1117] p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-amber-400" />
                <span className="font-mono text-xs font-bold text-slate-200 tabular-nums">
                  {formatTimeMMSS(totalElapsedSec)} / {formatTimeMMSS(totalSessionSec)}
                </span>
                <span className="font-mono text-[10px] text-slate-400">
                  (Stage {stage.stageNumber}: {formatTimeMMSS(stageElapsedSec)} /{' '}
                  {formatTimeMMSS(stage.durationSec)})
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSessionRunning((p) => !p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/15 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-200 hover:bg-amber-500/25"
                >
                  {sessionRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  {sessionRunning ? 'Pause Timer' : 'Start 10m Timer'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSessionRunning(false);
                    setStageElapsedSec(0);
                    onSelectStage(0);
                  }}
                  className="rounded-lg border border-[#273447] bg-[#131922] p-1 text-slate-400 hover:text-white"
                  title="Reset 10m session timer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="grid gap-1.5 sm:grid-cols-4">
              {routine.stages.map((st, idx) => {
                const active = idx === stageIndex;
                const done = idx < stageIndex;
                return (
                  <button
                    key={st.stageNumber}
                    type="button"
                    onClick={() => onSelectStage(idx)}
                    className={`rounded-lg border px-2.5 py-2 text-left transition ${
                      active
                        ? 'border-amber-400/75 bg-amber-500/18 text-white'
                        : done
                        ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
                        : 'border-[#222d3f] bg-[#131922] text-slate-400 hover:border-slate-500 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-[9px] font-bold uppercase">
                      <span>Stage {st.stageNumber}</span>
                      <span>{formatTimeMMSS(st.durationSec)}</span>
                    </div>
                    <div className="mt-0.5 truncate text-xs font-semibold">{st.title}</div>
                    <div className="font-mono text-[10px] opacity-75">
                      Target {st.targetBpm} BPM
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Guitar Pro Tab View */}
        <GuitarProTabView
          measures={stage.measures}
          activeBarIndex={visualState.barIdx}
          activeSlotIndex={visualState.slotIdx}
          loopBarIndex={loopBarIndex}
          isPlaying={isPlaying}
          onLoopBarChange={onLoopBarChange}
          onTogglePlay={onTogglePlay}
          onAuditionMidi={onAuditionMidi}
        />

        {/* Ear Coach ("What to Listen For") */}
        <EarCoachCard
          activeKey={routine.key}
          stageListenFor={stage.listenFor}
          coachingTip={stage.coachingTip}
          improvPrompt={stage.improvPrompt}
          paretoWhy={routine.paretoWhy}
          onAuditionMidi={onAuditionMidi}
        />

        {/* Synced Interactive Fretboard */}
        <FretboardView
          activeKey={routine.key}
          scaleFlavor={routine.scaleFlavor}
          activeChord={visualState.chord}
          activeNotes={visualState.notes}
          onAuditionMidi={onAuditionMidi}
          compact
        />
      </div>

      {/* Right sticky control column */}
      <div className="space-y-4 xl:sticky xl:top-20 xl:self-start">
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
