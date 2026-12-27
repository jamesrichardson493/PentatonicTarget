import { useEffect, useMemo, useRef } from 'react';
import {
  Guitar,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  TrendingUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { AutoRampConfig, MetronomeSound, SubdivisionMode } from '../types/guitar';
import {
  clampBpm,
  computeBeatFlash,
  computePendulumAngle,
  computeWeightPosition,
  PENDULUM_MAX_ANGLE_DEG,
  PENDULUM_TOTAL_SWEEP_DEG,
  SIXTEENTH_ARC_ANGLES,
} from '../audio/metronomeMath';
import type { AudioVisualSnapshot, LeadPracticeAudioEngine } from '../audio/LeadPracticeAudioEngine';

interface PendulumMetronomeProps {
  engine: LeadPracticeAudioEngine;
  bpm: number;
  targetBpm?: number;
  isPlaying: boolean;
  sound: MetronomeSound;
  subdivision: SubdivisionMode;
  swingAmount: number;
  countInEnabled: boolean;
  autoRamp: AutoRampConfig;
  enableGuitarRef?: boolean;
  showGuitarControls?: boolean;
  compact?: boolean;
  metronomeVolume: number;
  guitarVolume?: number;
  barCount?: number;
  onTogglePlay: () => void;
  onBpmChange: (nextBpm: number) => void;
  onSoundChange: (sound: MetronomeSound) => void;
  onSubdivisionChange: (mode: SubdivisionMode) => void;
  onSwingChange: (amount: number) => void;
  onToggleCountIn: () => void;
  onAutoRampChange: (config: AutoRampConfig) => void;
  onToggleGuitarRef?: () => void;
  onMetronomeVolumeChange: (vol: number) => void;
  onGuitarVolumeChange?: (vol: number) => void;
  onRestart?: () => void;
  onVisualFrame?: (snapshot: AudioVisualSnapshot) => void;
}

const SOUND_OPTIONS: { id: MetronomeSound; label: string }[] = [
  { id: 'woodblock', label: 'Wood' },
  { id: 'studio-click', label: 'Click' },
  { id: 'rim-hat', label: 'Rim' },
  { id: 'blues-shuffle', label: 'Shuffle' },
  { id: 'muted', label: 'Mute' },
];

const SUBDIVISION_OPTIONS: { id: SubdivisionMode; label: string }[] = [
  { id: 'quarter', label: '1/4' },
  { id: 'eighth', label: '1/8' },
  { id: 'triplet', label: 'Trip' },
  { id: 'sixteenth', label: '1/16' },
];

const AUTO_RAMP_PRESETS: { id: string; label: string; config: AutoRampConfig }[] = [
  { id: 'off', label: 'Off', config: { enabled: false, bpmStep: 2, everyBars: 4 } },
  { id: '2-4', label: '+2 / 4b', config: { enabled: true, bpmStep: 2, everyBars: 4 } },
  { id: '4-4', label: '+4 / 4b', config: { enabled: true, bpmStep: 4, everyBars: 4 } },
  { id: '2-8', label: '+2 / 8b', config: { enabled: true, bpmStep: 2, everyBars: 8 } },
];

const PIVOT_X = 200;
const PIVOT_Y = 224;
const ARC_RADIUS = 172;
const ROD_LENGTH = 180;

export function PendulumMetronome({
  engine,
  bpm,
  targetBpm,
  isPlaying,
  sound,
  subdivision,
  swingAmount,
  countInEnabled,
  autoRamp,
  enableGuitarRef = true,
  showGuitarControls = true,
  compact = false,
  metronomeVolume,
  guitarVolume = 0.78,
  barCount = 4,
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
  onRestart,
  onVisualFrame,
}: PendulumMetronomeProps) {
  const armRef = useRef<SVGGElement | null>(null);
  const leftGlowRef = useRef<SVGCircleElement | null>(null);
  const rightGlowRef = useRef<SVGCircleElement | null>(null);
  const centerGlowRef = useRef<SVGCircleElement | null>(null);
  const bigBeatRef = useRef<HTMLDivElement | null>(null);
  const barCounterRef = useRef<HTMLSpanElement | null>(null);
  const subReadoutRef = useRef<HTMLSpanElement | null>(null);
  const beatDotRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const countInBadgeRef = useRef<HTMLDivElement | null>(null);
  const tapTimesRef = useRef<number[]>([]);
  const onVisualFrameRef = useRef(onVisualFrame);
  onVisualFrameRef.current = onVisualFrame;

  const ticks = useMemo(() => {
    const items: { angle: number; major: boolean; label?: string }[] = [];
    for (let deg = -PENDULUM_MAX_ANGLE_DEG; deg <= PENDULUM_MAX_ANGLE_DEG; deg += 5) {
      const major = deg % 15 === 0;
      const showLabel = deg === -75 || deg === -45 || deg === 0 || deg === 45 || deg === 75;
      items.push({
        angle: deg,
        major,
        label: showLabel ? (deg === 0 ? '0°' : `${deg > 0 ? '+' : ''}${deg}°`) : undefined,
      });
    }
    return items;
  }, []);

  const pivotX = PIVOT_X;
  const pivotY = compact ? 148 : PIVOT_Y;
  const arcRadius = compact ? 116 : ARC_RADIUS;
  const rodLength = compact ? 120 : ROD_LENGTH;
  const viewBoxH = compact ? 162 : 248;

  const polar = (angleDeg: number, radius: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    return {
      x: pivotX + radius * Math.sin(rad),
      y: pivotY - radius * Math.cos(rad),
    };
  };

  const arcPath = (startDeg: number, endDeg: number, radius: number) => {
    const s = polar(startDeg, radius);
    const e = polar(endDeg, radius);
    return `M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${radius} ${radius} 0 0 1 ${e.x.toFixed(2)} ${e.y.toFixed(2)}`;
  };

  const sweepArcPath = useMemo(
    () => arcPath(-PENDULUM_MAX_ANGLE_DEG, PENDULUM_MAX_ANGLE_DEG, arcRadius),
    [arcRadius, pivotY]
  );
  const innerArcPath = useMemo(
    () => arcPath(-PENDULUM_MAX_ANGLE_DEG, PENDULUM_MAX_ANGLE_DEG, arcRadius - 14),
    [arcRadius, pivotY]
  );
  const leftApex = useMemo(() => polar(-PENDULUM_MAX_ANGLE_DEG, arcRadius), [arcRadius, pivotY]);
  const rightApex = useMemo(() => polar(PENDULUM_MAX_ANGLE_DEG, arcRadius), [arcRadius, pivotY]);
  const centerApex = useMemo(() => polar(0, arcRadius), [arcRadius, pivotY]);
  const eMarker = useMemo(() => polar(SIXTEENTH_ARC_ANGLES[1], arcRadius - 24), [arcRadius, pivotY]);
  const aMarker = useMemo(() => polar(SIXTEENTH_ARC_ANGLES[3], arcRadius - 24), [arcRadius, pivotY]);

  const weightNorm = computeWeightPosition(bpm);
  const bobY = pivotY - rodLength * (1 - weightNorm);

  useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const snap = engine.getVisualSnapshot();
      const angle = snap.isRunning ? snap.angleDeg : computePendulumAngle(0);

      if (armRef.current) {
        armRef.current.setAttribute('transform', `rotate(${angle.toFixed(2)} ${pivotX} ${pivotY})`);
      }

      if (snap.isRunning) {
        const flash = computeBeatFlash(snap.continuousBeat, 4);

        if (leftGlowRef.current) {
          leftGlowRef.current.setAttribute('opacity', (0.14 + flash.leftIntensity * 0.86).toFixed(2));
          leftGlowRef.current.setAttribute(
            'fill',
            flash.isBeatOne && flash.leftIntensity > 0.1 ? '#10b981' : '#f59e0b'
          );
        }
        if (rightGlowRef.current) {
          rightGlowRef.current.setAttribute('opacity', (0.14 + flash.rightIntensity * 0.86).toFixed(2));
          rightGlowRef.current.setAttribute('fill', '#f59e0b');
        }
        if (centerGlowRef.current) {
          centerGlowRef.current.setAttribute('opacity', (0.18 + flash.centerIntensity * 0.78).toFixed(2));
        }

        const displayBeat = snap.isCountIn ? snap.countInBeat : snap.currentBeatInBar + 1;
        if (bigBeatRef.current) {
          bigBeatRef.current.textContent = String(displayBeat);
          bigBeatRef.current.style.color = snap.isCountIn
            ? '#38bdf8'
            : displayBeat === 1
            ? '#34d399'
            : '#fbbf24';
        }
        if (barCounterRef.current) {
          barCounterRef.current.textContent = snap.isCountIn
            ? 'COUNT-IN'
            : `BAR ${snap.currentBarIndex + 1} / ${barCount}`;
        }
        if (subReadoutRef.current) {
          if (snap.isCountIn) {
            subReadoutRef.current.textContent = `${snap.countInBeat} OF 4`;
          } else {
            const slotInBeat = snap.currentSlotInBar % snap.stepsPerBeat;
            const label =
              snap.stepsPerBeat === 3
                ? ['1', 'trip', 'let'][slotInBeat] ?? '1'
                : snap.stepsPerBeat === 4
                ? [String(displayBeat), 'e', '&', 'a'][slotInBeat] ?? '1'
                : [String(displayBeat), '&'][slotInBeat] ?? '1';
            subReadoutRef.current.textContent = label === '1' ? String(displayBeat) : label;
          }
        }

        for (let i = 0; i < 4; i++) {
          const el = beatDotRefs.current[i];
          if (!el) continue;
          const active = snap.isCountIn ? snap.countInBeat - 1 === i : snap.currentBeatInBar === i;
          if (active) {
            el.style.transform = 'scale(1.16)';
            el.style.backgroundColor = snap.isCountIn
              ? '#38bdf8'
              : i === 0
              ? '#10b981'
              : '#f59e0b';
            el.style.color = '#0d1117';
            el.style.boxShadow = snap.isCountIn
              ? '0 0 12px rgba(56,189,248,0.85)'
              : i === 0
              ? '0 0 12px rgba(16,185,129,0.85)'
              : '0 0 12px rgba(245,158,11,0.8)';
          } else {
            el.style.transform = 'scale(1)';
            el.style.backgroundColor = '#1e293b';
            el.style.color = '#94a3b8';
            el.style.boxShadow = 'none';
          }
        }

        if (countInBadgeRef.current) {
          if (snap.isCountIn) {
            countInBadgeRef.current.textContent = `COUNT-IN  ${snap.countInBeat}`;
            countInBadgeRef.current.style.opacity = '1';
          } else {
            countInBadgeRef.current.style.opacity = '0';
          }
        }
      } else {
        if (leftGlowRef.current) leftGlowRef.current.setAttribute('opacity', '0.18');
        if (rightGlowRef.current) rightGlowRef.current.setAttribute('opacity', '0.18');
        if (centerGlowRef.current) centerGlowRef.current.setAttribute('opacity', '0.2');
        if (bigBeatRef.current) {
          bigBeatRef.current.textContent = '1';
          bigBeatRef.current.style.color = '#94a3b8';
        }
        if (barCounterRef.current) {
          barCounterRef.current.textContent = `BAR 1 / ${barCount}`;
        }
        if (subReadoutRef.current) {
          subReadoutRef.current.textContent = 'READY';
        }
        for (let i = 0; i < 4; i++) {
          const el = beatDotRefs.current[i];
          if (!el) continue;
          el.style.transform = 'scale(1)';
          el.style.backgroundColor = '#1e293b';
          el.style.color = '#94a3b8';
          el.style.boxShadow = 'none';
        }
        if (countInBadgeRef.current) {
          countInBadgeRef.current.style.opacity = '0';
        }
      }

      onVisualFrameRef.current?.(snap);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [engine, barCount, pivotX, pivotY]);

  const handleTapTempo = () => {
    const now = performance.now();
    const recent = tapTimesRef.current.filter((t) => now - t < 2400);
    recent.push(now);
    tapTimesRef.current = recent;

    if (recent.length >= 2) {
      const diffs: number[] = [];
      for (let i = 1; i < recent.length; i++) {
        diffs.push(recent[i] - recent[i - 1]);
      }
      const avgMs = diffs.reduce((a, b) => a + b, 0) / diffs.length;
      if (avgMs > 200) {
        onBpmChange(clampBpm(60000 / avgMs));
      }
    }
  };

  return (
    <div className={`rounded-2xl border border-[#243044] bg-[#131922] shadow-2xl ${compact ? 'p-2.5' : 'p-4'}`}>
      {/* Header badge */}
      <div className="mb-0.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.85)]" />
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            {PENDULUM_TOTAL_SWEEP_DEG}° Sweep Metronome
          </span>
        </div>
        <div
          ref={countInBadgeRef}
          className="rounded-full border border-sky-400/50 bg-sky-500/15 px-2 py-0.5 font-mono text-[9.5px] font-bold tracking-wider text-sky-200 transition-opacity"
          style={{ opacity: 0 }}
        >
          COUNT-IN 1
        </div>
      </div>

      {/* 150-degree Mechanical Pendulum SVG */}
      <div className={`relative mx-auto w-full ${compact ? 'max-w-[238px]' : 'max-w-[340px]'}`}>
        <svg viewBox={`0 0 400 ${viewBoxH}`} className="h-auto w-full select-none overflow-visible">
          <defs>
            <linearGradient id="pt-rod-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#64748b" />
              <stop offset="45%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
            <linearGradient id="pt-bob-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <radialGradient id="pt-face-glow" cx="50%" cy="85%" r="75%">
              <stop offset="0%" stopColor="rgba(245,158,11,0.14)" />
              <stop offset="65%" stopColor="rgba(16,185,129,0.04)" />
              <stop offset="100%" stopColor="rgba(13,17,23,0)" />
            </radialGradient>
            <filter id="pt-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d={`M ${pivotX} ${pivotY} L ${leftApex.x.toFixed(2)} ${leftApex.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 1 ${rightApex.x.toFixed(2)} ${rightApex.y.toFixed(2)} Z`}
            fill="url(#pt-face-glow)"
          />

          <line x1={pivotX} y1={pivotY} x2={leftApex.x} y2={leftApex.y} stroke="#2a364a" strokeDasharray="3 5" strokeWidth="1" />
          <line x1={pivotX} y1={pivotY} x2={rightApex.x} y2={rightApex.y} stroke="#2a364a" strokeDasharray="3 5" strokeWidth="1" />

          <path d={sweepArcPath} fill="none" stroke="#283548" strokeWidth="4" strokeLinecap="round" />
          <path d={innerArcPath} fill="none" stroke="#1d2736" strokeWidth="1.5" strokeLinecap="round" />

          {ticks.map(({ angle, major, label }) => {
            const pOuter = polar(angle, arcRadius - 2);
            const pInner = polar(angle, arcRadius - (major ? 12 : 7));
            const pLabel = polar(angle, arcRadius + (compact ? 15 : 18));
            return (
              <g key={angle}>
                <line
                  x1={pOuter.x}
                  y1={pOuter.y}
                  x2={pInner.x}
                  y2={pInner.y}
                  stroke={major ? '#94a3b8' : '#334155'}
                  strokeWidth={major ? 1.8 : 1}
                  strokeLinecap="round"
                />
                {label && (
                  <text
                    x={pLabel.x}
                    y={pLabel.y}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={angle === 0 ? '#38bdf8' : '#94a3b8'}
                    fontSize={compact ? '9.5' : '10'}
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight={angle === 0 || Math.abs(angle) === 75 ? '700' : '500'}
                  >
                    {label}
                  </text>
                )}
              </g>
            );
          })}

          <g opacity="0.72">
            <circle cx={eMarker.x} cy={eMarker.y} r="2" fill="#38bdf8" />
            <text x={eMarker.x} y={eMarker.y + 11} textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              e
            </text>
            <text x={centerApex.x} y={centerApex.y + (compact ? 28 : 34)} textAnchor="middle" fill="#7dd3fc" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              &amp;
            </text>
            <circle cx={aMarker.x} cy={aMarker.y} r="2" fill="#38bdf8" />
            <text x={aMarker.x} y={aMarker.y + 11} textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              a
            </text>
          </g>

          <circle ref={leftGlowRef} cx={leftApex.x} cy={leftApex.y} r="9" fill="#f59e0b" opacity="0.18" filter="url(#pt-soft-glow)" />
          <circle cx={leftApex.x} cy={leftApex.y} r="4" fill="#131922" stroke="#10b981" strokeWidth="1.5" />

          <circle ref={centerGlowRef} cx={centerApex.x} cy={centerApex.y} r="7" fill="#38bdf8" opacity="0.2" filter="url(#pt-soft-glow)" />
          <circle cx={centerApex.x} cy={centerApex.y} r="3" fill="#131922" stroke="#38bdf8" strokeWidth="1.4" />

          <circle ref={rightGlowRef} cx={rightApex.x} cy={rightApex.y} r="9" fill="#f59e0b" opacity="0.18" filter="url(#pt-soft-glow)" />
          <circle cx={rightApex.x} cy={rightApex.y} r="4" fill="#131922" stroke="#f59e0b" strokeWidth="1.5" />

          <g ref={armRef} transform={`rotate(${computePendulumAngle(0).toFixed(2)} ${pivotX} ${pivotY})`}>
            <rect
              x={pivotX - 2.4}
              y={pivotY - rodLength}
              width="4.8"
              height={rodLength + 8}
              rx="2.4"
              fill="url(#pt-rod-grad)"
            />
            <circle cx={pivotX} cy={pivotY - rodLength} r="4" fill="#fde68a" filter="url(#pt-soft-glow)" />
            <g transform={`translate(${pivotX}, ${bobY})`}>
              <polygon
                points="-12,-9 12,-9 9,10 -9,10"
                fill="url(#pt-bob-grad)"
                stroke="#fef3c7"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
              <line x1="-8" y1="0" x2="8" y2="0" stroke="#78350f" strokeWidth="1.1" opacity="0.65" />
            </g>
          </g>

          <circle cx={pivotX} cy={pivotY} r="11" fill="#1e293b" stroke="#475569" strokeWidth="2" />
          <circle cx={pivotX} cy={pivotY} r="4.5" fill="#f59e0b" />
        </svg>
      </div>

      {/* Prominent Live Beat Counter Strip */}
      <div className={`mt-1 flex items-center justify-between gap-2 rounded-xl border border-[#243044] bg-[#0d1117] px-2.5 ${compact ? 'py-1.5' : 'py-2'}`}>
        <div className="flex items-center gap-2">
          <div
            ref={bigBeatRef}
            className={`flex items-center justify-center rounded-lg border border-[#2d3b52] bg-[#161e2b] font-mono font-bold text-slate-400 tabular-nums ${
              compact ? 'h-8 w-8 text-xl' : 'h-10 w-10 text-2xl'
            }`}
          >
            1
          </div>
          <div className="flex flex-col leading-tight">
            <span ref={barCounterRef} className="font-mono text-[10.5px] font-bold tracking-wider text-slate-200">
              BAR 1 / {barCount}
            </span>
            <span ref={subReadoutRef} className="font-mono text-[9.5px] font-semibold uppercase tracking-widest text-sky-400">
              READY
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {[1, 2, 3, 4].map((num, idx) => (
            <div
              key={num}
              ref={(el) => {
                beatDotRefs.current[idx] = el;
              }}
              className={`flex items-center justify-center rounded-full bg-slate-800 font-mono font-bold text-slate-400 transition-transform ${
                compact ? 'h-6 w-6 text-[11px]' : 'h-7 w-7 text-xs'
              }`}
            >
              {num}
            </div>
          ))}
        </div>
      </div>

      {/* BPM Readout + Quick Tempo Controls */}
      <div className={`flex items-center justify-between gap-2 rounded-xl border border-[#243044] bg-[#0d1117] px-2.5 ${compact ? 'mt-1.5 py-1' : 'mt-3 py-2'}`}>
        <div className="flex items-baseline gap-1">
          <span className={`font-mono font-bold tracking-tight text-white tabular-nums ${compact ? 'text-xl' : 'text-3xl'}`}>
            {bpm}
          </span>
          <span className="font-mono text-[10px] font-semibold uppercase text-slate-400">BPM</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onBpmChange(clampBpm(bpm - 5))}
            className="rounded-lg border border-[#2a364a] bg-[#17202e] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-200 transition hover:border-amber-400/60 hover:text-white"
          >
            -5
          </button>
          <button
            type="button"
            onClick={() => onBpmChange(clampBpm(bpm - 1))}
            className="rounded-lg border border-[#2a364a] bg-[#17202e] p-1 text-slate-200 transition hover:border-amber-400/60 hover:text-white"
            aria-label="Decrease BPM by 1"
          >
            <Minus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => onBpmChange(clampBpm(bpm + 1))}
            className="rounded-lg border border-[#2a364a] bg-[#17202e] p-1 text-slate-200 transition hover:border-amber-400/60 hover:text-white"
            aria-label="Increase BPM by 1"
          >
            <Plus className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={() => onBpmChange(clampBpm(bpm + 5))}
            className="rounded-lg border border-[#2a364a] bg-[#17202e] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-slate-200 transition hover:border-amber-400/60 hover:text-white"
          >
            +5
          </button>
        </div>
      </div>

      {/* Slider + Speed % presets + Tap */}
      <div className={compact ? 'mt-2 space-y-1.5' : 'mt-2.5 space-y-2'}>
        <input
          type="range"
          min={40}
          max={220}
          value={bpm}
          onChange={(e) => onBpmChange(clampBpm(Number(e.target.value)))}
          className="studio-slider w-full"
          aria-label="Tempo BPM"
        />
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            {targetBpm
              ? [0.7, 0.85, 1].map((mult) => {
                  const presetBpm = clampBpm(targetBpm * mult);
                  const active = Math.abs(bpm - presetBpm) <= 1;
                  return (
                    <button
                      key={mult}
                      type="button"
                      onClick={() => onBpmChange(presetBpm)}
                      className={`rounded-md border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                        active
                          ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                          : 'border-[#263246] bg-[#101620] text-slate-400 hover:text-white'
                      }`}
                    >
                      {Math.round(mult * 100)}%
                    </button>
                  );
                })
              : [72, 88, 104, 120].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => onBpmChange(val)}
                    className={`rounded-md border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                      bpm === val
                        ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                        : 'border-[#263246] bg-[#101620] text-slate-400 hover:text-white'
                    }`}
                  >
                    {val}
                  </button>
                ))}
          </div>
          <button
            type="button"
            onClick={handleTapTempo}
            className="rounded-md border border-[#2d3b52] bg-[#1a2230] px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-slate-200 transition hover:border-sky-400/60 hover:text-sky-200"
          >
            Tap
          </button>
        </div>
      </div>

      {/* Transport */}
      <div className={`flex items-center gap-2 ${compact ? 'mt-2' : 'mt-3.5'}`}>
        <button
          type="button"
          onClick={onTogglePlay}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl font-bold transition ${
            compact ? 'py-2 text-xs' : 'py-2.5 text-sm'
          } ${
            isPlaying
              ? 'bg-amber-500 text-[#0d1117] shadow-[0_0_24px_rgba(245,158,11,0.4)] hover:bg-amber-400'
              : 'bg-gradient-to-r from-amber-500 to-emerald-400 text-[#0d1117] shadow-[0_0_18px_rgba(245,158,11,0.28)] hover:brightness-110'
          }`}
        >
          {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          {isPlaying ? 'Stop (Space)' : compact ? 'Play (Space)' : 'Start Metronome & Tab'}
        </button>

        {onRestart && (
          <button
            type="button"
            onClick={onRestart}
            title="Restart Bar 1 (R)"
            className={`flex items-center justify-center rounded-xl border border-[#2c3a50] bg-[#17202e] text-slate-300 transition hover:border-amber-400/50 hover:text-white ${
              compact ? 'h-8 w-8' : 'h-10 w-10'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Click Sound + Subdivisions + Ramp */}
      <div className={`border-t border-[#202a3b] ${compact ? 'mt-2 space-y-1.5 pt-1.5' : 'mt-3.5 space-y-2.5 pt-3'}`}>
        <div className="grid grid-cols-5 gap-1">
          {SOUND_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSoundChange(opt.id)}
              className={`rounded-lg border px-1 font-mono text-[9.5px] font-semibold transition ${
                compact ? 'py-1' : 'py-1.5'
              } ${
                sound === opt.id
                  ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                  : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <div className="flex items-center gap-0.5 rounded-lg border border-[#253042] bg-[#0d1117] p-0.5">
            {SUBDIVISION_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSubdivisionChange(opt.id)}
                className={`rounded-md px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                  subdivision === opt.id
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onSwingChange(swingAmount > 0 ? 0 : 0.2)}
              className={`rounded-lg border px-2 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                swingAmount > 0
                  ? 'border-violet-400/60 bg-violet-500/20 text-violet-200'
                  : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
              }`}
            >
              {swingAmount > 0 ? 'Swing' : 'Str'}
            </button>
            <button
              type="button"
              onClick={onToggleCountIn}
              className={`rounded-lg border px-2 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                countInEnabled
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                  : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
              }`}
            >
              4-Cnt
            </button>
          </div>
        </div>

        {/* Auto-Ramp */}
        <div className="flex items-center justify-between gap-1.5">
          <span className="inline-flex items-center gap-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em] text-slate-400">
            <TrendingUp className="h-3 w-3 text-amber-400" />
            Ramp
          </span>
          <div className="flex items-center gap-1">
            {AUTO_RAMP_PRESETS.map((preset) => {
              const selected =
                autoRamp.enabled === preset.config.enabled &&
                (!autoRamp.enabled ||
                  (autoRamp.bpmStep === preset.config.bpmStep &&
                    autoRamp.everyBars === preset.config.everyBars));
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onAutoRampChange(preset.config)}
                  className={`rounded-md border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                    selected
                      ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                      : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Volume Sliders */}
        <div className={compact ? 'grid grid-cols-2 gap-2 pt-0.5' : 'space-y-2 pt-1'}>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onSoundChange(sound === 'muted' ? 'woodblock' : 'muted')}
              className="text-slate-400 hover:text-white"
              title="Mute/unmute click (M)"
            >
              {sound === 'muted' ? <VolumeX className="h-3.5 w-3.5 text-rose-400" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={metronomeVolume}
              onChange={(e) => onMetronomeVolumeChange(Number(e.target.value))}
              className="studio-slider min-w-0 flex-1"
              aria-label="Metronome volume"
            />
          </div>

          {showGuitarControls && onGuitarVolumeChange && onToggleGuitarRef && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleGuitarRef}
                className={`transition ${enableGuitarRef ? 'text-emerald-400' : 'text-slate-600'}`}
                title="Toggle lead guitar reference (G)"
              >
                <Guitar className="h-3.5 w-3.5" />
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.02}
                value={guitarVolume}
                onChange={(e) => onGuitarVolumeChange(Number(e.target.value))}
                className="studio-slider studio-slider-emerald min-w-0 flex-1"
                aria-label="Lead guitar reference volume"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
