import { useMemo, useState } from 'react';
import { RefreshCw, Target } from 'lucide-react';
import type {
  AllKey,
  AutoRampConfig,
  DroneConfig,
  MetronomeSound,
  ScaleFlavor,
  SubdivisionMode,
} from '../types/guitar';
import { PRACTICE_KEYS, SCALE_FLAVOR_LABELS } from '../music/theory';
import type { LeadPracticeAudioEngine } from '../audio/LeadPracticeAudioEngine';
import { PendulumMetronome } from './PendulumMetronome';
import { DronePlayerPanel } from './DronePlayerPanel';
import { FretboardView } from './FretboardView';
import { EarCoachCard } from './EarCoachCard';

interface DroneScaleLabProps {
  engine: LeadPracticeAudioEngine;
  bpm: number;
  isPlaying: boolean;
  sound: MetronomeSound;
  subdivision: SubdivisionMode;
  swingAmount: number;
  countInEnabled: boolean;
  autoRamp: AutoRampConfig;
  metronomeVolume: number;
  droneConfig: DroneConfig;
  droneRunning: boolean;
  onTogglePlay: () => void;
  onBpmChange: (nextBpm: number) => void;
  onSoundChange: (s: MetronomeSound) => void;
  onSubdivisionChange: (m: SubdivisionMode) => void;
  onSwingChange: (val: number) => void;
  onToggleCountIn: () => void;
  onAutoRampChange: (cfg: AutoRampConfig) => void;
  onMetronomeVolumeChange: (v: number) => void;
  onToggleDrone: () => void;
  onDroneConfigChange: (partial: Partial<DroneConfig>) => void;
  onAuditionMidi: (midi: number) => void;
}

const MISSIONS: { title: string; rule: string; listen: string }[] = [
  {
    title: '60s One-String Storyteller',
    rule: 'Play ONLY on the G string for 60 seconds using 3-note phrases separated by 2 beats of silence.',
    listen: 'Feel how removing "box autopilot" forces your ear to lock straight onto 3rds and Roots.',
  },
  {
    title: '60s Beat-1 3rd Mandate',
    rule: 'Every single phrase you start MUST land on the 3rd (major) or b3 (minor) — never the Root!',
    listen: 'Notice how much richer, warmer, and more melodic your lead lines sound immediately.',
  },
  {
    title: '60s Two-Box Slide Bridge',
    rule: 'Start in Box 1 and cross into Box 2 via a single G-string slide every 4 bars.',
    listen: 'Hear the soaring shift in emotional height without losing track of the home chord tone.',
  },
  {
    title: '60s Bend-to-Zero-Wobble',
    rule: 'Pick any whole-step bend up into the 5th or Root and hold it 4 full beats against the drone.',
    listen: 'Listen closely as the pitch "beats" slow down and snap into crystalline harmonic stillness.',
  },
  {
    title: '60s 50% Silence Challenge',
    rule: 'For every 2 beats you play, leave 2 beats completely quiet while keeping your eyes on the pendulum.',
    listen: 'Notice that silence turns ordinary pentatonic notes into confident, dramatic statements.',
  },
];

export function DroneScaleLab({
  engine,
  bpm,
  isPlaying,
  sound,
  subdivision,
  swingAmount,
  countInEnabled,
  autoRamp,
  metronomeVolume,
  droneConfig,
  droneRunning,
  onTogglePlay,
  onBpmChange,
  onSoundChange,
  onSubdivisionChange,
  onSwingChange,
  onToggleCountIn,
  onAutoRampChange,
  onMetronomeVolumeChange,
  onToggleDrone,
  onDroneConfigChange,
  onAuditionMidi,
}: DroneScaleLabProps) {
  const [scaleFlavor, setScaleFlavor] = useState<ScaleFlavor>('major');
  const [missionIdx, setMissionIdx] = useState(0);

  const mission = useMemo(() => MISSIONS[missionIdx % MISSIONS.length], [missionIdx]);

  const handleQuickKey = (k: AllKey) => {
    onDroneConfigChange({ key: k });
  };

  return (
    <div className="space-y-5">
      <div className="grid gap-5 lg:grid-cols-2">
        <DronePlayerPanel
          config={droneConfig}
          isRunning={droneRunning}
          allowFollowChords={false}
          onToggleDrone={onToggleDrone}
          onChangeConfig={onDroneConfigChange}
        />

        <PendulumMetronome
          engine={engine}
          bpm={bpm}
          isPlaying={isPlaying}
          sound={sound}
          subdivision={subdivision}
          swingAmount={swingAmount}
          countInEnabled={countInEnabled}
          autoRamp={autoRamp}
          showGuitarControls={false}
          metronomeVolume={metronomeVolume}
          onTogglePlay={onTogglePlay}
          onBpmChange={onBpmChange}
          onSoundChange={onSoundChange}
          onSubdivisionChange={onSubdivisionChange}
          onSwingChange={onSwingChange}
          onToggleCountIn={onToggleCountIn}
          onAutoRampChange={onAutoRampChange}
          onMetronomeVolumeChange={onMetronomeVolumeChange}
        />
      </div>

      {/* Scale Flavor & Mission Bar */}
      <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
        <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
          <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
            Lab Key & Pentatonic Flavor
          </div>
          <div className="flex flex-wrap gap-1.5">
            {PRACTICE_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => handleQuickKey(k)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition ${
                  droneConfig.key === k
                    ? 'border-sky-400 bg-sky-500/25 text-white'
                    : 'border-[#253042] bg-[#0f141c] text-slate-300 hover:text-white'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {(['major', 'minor', 'hybrid'] as const).map((fl) => (
              <button
                key={fl}
                type="button"
                onClick={() => setScaleFlavor(fl)}
                className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition ${
                  scaleFlavor === fl
                    ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100'
                    : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
                }`}
              >
                {SCALE_FLAVOR_LABELS[fl]}
              </button>
            ))}
          </div>
        </div>

        {/* Pareto 60s Improv Mission */}
        <div className="flex flex-col justify-between rounded-2xl border border-amber-400/35 bg-gradient-to-r from-[#18212f] to-[#13221d] p-4 shadow-xl">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300">
                <Target className="h-3.5 w-3.5" />
                Pareto Micro-Drill over {droneConfig.key} Drone
              </div>
              <h3 className="mt-1 text-base font-bold text-white">{mission.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-200">{mission.rule}</p>
              <p className="mt-1 text-xs text-emerald-200/90">
                <strong>Listen for:</strong> {mission.listen}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMissionIdx((i) => i + 1)}
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-amber-400/45 bg-amber-500/15 px-2.5 py-1.5 font-mono text-[10px] font-bold text-amber-200 hover:bg-amber-500/25"
            >
              <RefreshCw className="h-3 w-3" />
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Full Interactive Fretboard */}
      <FretboardView
        activeKey={droneConfig.key}
        scaleFlavor={scaleFlavor}
        activeChord={
          droneConfig.timbre === 'minor'
            ? `${droneConfig.key}m`
            : droneConfig.timbre === 'dom7'
            ? `${droneConfig.key}7`
            : droneConfig.key
        }
        onAuditionMidi={onAuditionMidi}
        defaultBox="two-box"
      />

      {/* Full Ear-Training Interval Explorer */}
      <EarCoachCard
        activeKey={droneConfig.key}
        title="Interval Ear Trainer — Audition Over Drone"
        stageListenFor="Start the Drone above (Power 5th is neutral so you can hear BOTH major and minor 3rds clearly), then click each interval below and match its feeling on your guitar."
        onAuditionMidi={onAuditionMidi}
      />
    </div>
  );
}
