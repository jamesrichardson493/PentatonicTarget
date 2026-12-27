import { useState } from 'react';
import { ChevronDown, ChevronUp, Radio, Volume2 } from 'lucide-react';
import type { AllKey, DroneConfig, DroneRegister, DroneTimbre } from '../types/guitar';
import { ALL_KEYS, PRACTICE_KEYS } from '../music/theory';

interface DronePlayerPanelProps {
  config: DroneConfig;
  isRunning: boolean;
  activeChord?: string | null;
  allowFollowChords?: boolean;
  compact?: boolean;
  onToggleDrone: () => void;
  onChangeConfig: (partial: Partial<DroneConfig>) => void;
}

const TIMBRE_OPTIONS: { id: DroneTimbre; label: string; hint: string }[] = [
  { id: 'power5', label: 'Power 5th', hint: 'Neutral R+5 works for major & minor' },
  { id: 'tanpura', label: 'Tanpura', hint: 'Rich shimmering octave/fifth drone' },
  { id: 'major', label: 'Major', hint: 'R + 3 + 5 warm sunlit bed' },
  { id: 'minor', label: 'Minor', hint: 'R + b3 + 5 dark soulful bed' },
  { id: 'dom7', label: 'Dom 7', hint: 'R + 3 + 5 + b7 blues bed' },
  { id: 'follow-chords', label: 'Follow Tab', hint: 'Auto-tracks the active bar chord' },
];

const REGISTER_OPTIONS: { id: DroneRegister; label: string }[] = [
  { id: 'low', label: 'Low' },
  { id: 'mid', label: 'Mid' },
  { id: 'full', label: 'Full' },
];

export function DronePlayerPanel({
  config,
  isRunning,
  activeChord,
  allowFollowChords = true,
  compact = false,
  onToggleDrone,
  onChangeConfig,
}: DronePlayerPanelProps) {
  const [showAllKeys, setShowAllKeys] = useState(false);

  const visibleTimbres = allowFollowChords
    ? TIMBRE_OPTIONS
    : TIMBRE_OPTIONS.filter((t) => t.id !== 'follow-chords');

  const keyList: readonly AllKey[] = showAllKeys ? ALL_KEYS : PRACTICE_KEYS;
  const displayedSound =
    config.timbre === 'follow-chords' && activeChord
      ? activeChord
      : `${config.key} ${TIMBRE_OPTIONS.find((t) => t.id === config.timbre)?.label ?? ''}`;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border bg-[#131922] shadow-2xl transition ${
        compact ? 'p-2.5' : 'p-4'
      } ${
        isRunning
          ? 'border-sky-400/55 shadow-[0_0_28px_rgba(56,189,248,0.16)]'
          : 'border-[#243044]'
      }`}
    >
      {/* Subtle breathing aura when drone is playing */}
      {isRunning && (
        <div className="drone-halo pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-sky-500/20 blur-2xl" />
      )}

      {/* Header + Power button */}
      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-xl border transition ${
              isRunning
                ? 'border-sky-400/70 bg-sky-500/20 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.45)]'
                : 'border-[#2a364a] bg-[#1a2230] text-slate-400'
            }`}
          >
            <Radio className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
                Drone Player
              </h3>
              {isRunning && (
                <span className="rounded-full bg-sky-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-sky-200">
                  ON
                </span>
              )}
            </div>
            <p className="font-mono text-[10px] text-slate-400">
              {isRunning ? `Sounding: ${displayedSound}` : 'Practice intervals over a live tone (D)'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleDrone}
          className={`rounded-xl font-mono text-xs font-bold transition ${
            compact ? 'px-3 py-1.5' : 'px-3.5 py-2'
          } ${
            isRunning
              ? 'border border-sky-400/60 bg-sky-500/20 text-sky-100 hover:bg-sky-500/30'
              : 'bg-sky-500 text-[#0d1117] hover:bg-sky-400'
          }`}
        >
          {isRunning ? 'Stop' : compact ? 'Drone' : 'Start Drone'}
        </button>
      </div>

      {/* 5 Pareto Key Selector */}
      <div className={compact ? 'relative mt-2.5' : 'relative mt-3.5'}>
        <div className="mb-1 flex items-center justify-between">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            {showAllKeys ? 'All 12 Keys' : 'Core 5 Keys'}
          </span>
          <button
            type="button"
            onClick={() => setShowAllKeys((p) => !p)}
            className="inline-flex items-center gap-0.5 font-mono text-[9.5px] font-medium text-sky-300 hover:text-sky-200"
          >
            {showAllKeys ? 'Core 5' : 'All 12'}
            {showAllKeys ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>
        </div>

        <div className={`grid gap-1 ${showAllKeys ? 'grid-cols-6' : 'grid-cols-5'}`}>
          {keyList.map((k) => {
            const active = config.key === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => onChangeConfig({ key: k })}
                className={`rounded-lg border font-mono text-xs font-bold transition ${
                  compact ? 'py-1' : 'py-1.5'
                } ${
                  active
                    ? 'border-sky-400 bg-sky-500/25 text-white shadow-[0_0_12px_rgba(56,189,248,0.28)]'
                    : 'border-[#253042] bg-[#0f141c] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                {k}
              </button>
            );
          })}
        </div>
      </div>

      {/* Harmonic Flavor */}
      <div className={compact ? 'relative mt-2' : 'relative mt-3'}>
        <span className="mb-1 block font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
          Drone Flavor
        </span>
        <div className={`grid gap-1 ${compact ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3'}`}>
          {visibleTimbres.map((t) => {
            const active = config.timbre === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeConfig({ timbre: t.id })}
                title={t.hint}
                className={`rounded-lg border px-1.5 font-mono text-[9.5px] font-semibold transition ${
                  compact ? 'py-1' : 'py-1.5'
                } ${
                  active
                    ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-100'
                    : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Register + Warmth + Volume */}
      <div className={`relative border-t border-[#202a3b] ${compact ? 'mt-2 space-y-1.5 pt-2' : 'mt-3 space-y-2.5 pt-3'}`}>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            Register
          </span>
          <div className="flex items-center gap-0.5 rounded-lg border border-[#253042] bg-[#0d1117] p-0.5">
            {REGISTER_OPTIONS.map((reg) => (
              <button
                key={reg.id}
                type="button"
                onClick={() => onChangeConfig({ register: reg.id })}
                className={`rounded-md px-2 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                  config.register === reg.id
                    ? 'bg-sky-500/25 text-sky-200'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {reg.label}
              </button>
            ))}
          </div>
        </div>

        <div className={compact ? 'grid grid-cols-2 gap-2.5' : 'space-y-2.5'}>
          <div className="flex items-center gap-1.5">
            <span className="font-mono text-[9px] uppercase text-slate-400">Tone</span>
            <input
              type="range"
              min={350}
              max={2800}
              step={50}
              value={config.warmthHz}
              onChange={(e) => onChangeConfig({ warmthHz: Number(e.target.value) })}
              className="studio-slider studio-slider-sky min-w-0 flex-1"
              aria-label="Drone tone warmth"
            />
            {!compact && (
              <span className="w-8 text-right font-mono text-[9.5px] text-slate-400 tabular-nums">
                {Math.round(config.warmthHz / 100) / 10}k
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <Volume2 className="h-3 w-3 shrink-0 text-sky-400" />
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={config.volume}
              onChange={(e) => onChangeConfig({ volume: Number(e.target.value) })}
              className="studio-slider studio-slider-sky min-w-0 flex-1"
              aria-label="Drone volume"
            />
            {!compact && (
              <span className="w-8 text-right font-mono text-[9.5px] text-slate-400 tabular-nums">
                {Math.round(config.volume * 100)}%
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
