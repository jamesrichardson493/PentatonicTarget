import { useState } from 'react';
import { Eye, EyeOff, Pause, Play, Repeat } from 'lucide-react';
import type { GuitarString, LeadMeasure, TabStep } from '../types/guitar';
import { getRoleVisualStyle, STRING_LABELS } from '../music/theory';

interface GuitarProTabViewProps {
  measures: LeadMeasure[];
  activeBarIndex: number;
  activeSlotIndex: number; // -1 when stopped/count-in
  loopBarIndex: number | null;
  isPlaying: boolean;
  onLoopBarChange: (barIndex: number | null) => void;
  onTogglePlay: () => void;
  onAuditionMidi: (midi: number) => void;
}

const STRING_ORDER: GuitarString[] = [1, 2, 3, 4, 5, 6];

function getCountLabels(stepsPerBeat: 2 | 3 | 4): string[] {
  if (stepsPerBeat === 3) {
    return ['1', 't', 'l', '2', 't', 'l', '3', 't', 'l', '4', 't', 'l'];
  }
  if (stepsPerBeat === 4) {
    return ['1', 'e', '&', 'a', '2', 'e', '&', 'a', '3', 'e', '&', 'a', '4', 'e', '&', 'a'];
  }
  return ['1', '&', '2', '&', '3', '&', '4', '&'];
}

function getTechniqueTag(step: TabStep): string {
  const note = step.notes[0];
  if (!note) return '';
  switch (note.technique) {
    case 'bend':
      return 'full↑';
    case 'half-bend':
      return '½↑';
    case 'micro-bend':
      return '¼↑';
    case 'slide-up':
      return 's/';
    case 'slide-down':
      return 's\\';
    case 'hammer':
      return 'H';
    case 'pull':
      return 'P';
    case 'vibrato':
      return '~';
    default:
      return '';
  }
}

/**
 * Guitar Pro-style SVG rhythmic notation row supporting 8th (2/beat),
 * Triplet (3/beat), and 16th (4/beat) grids with stems, beams, triplet brackets,
 * augmentation dots, rests, and accent chevrons.
 */
function LeadRhythmRow({
  steps,
  stepsPerBeat,
  isActiveBar,
  activeSlotIndex,
}: {
  steps: TabStep[];
  stepsPerBeat: 2 | 3 | 4;
  isActiveBar: boolean;
  activeSlotIndex: number;
}) {
  const totalSlots = 4 * stepsPerBeat;
  const colW = 48;
  const width = totalSlots * colW;
  const height = 48;
  const stemTop = 12;
  const stemBottom = 34;
  const beam2Y = 19;

  const cx = (slot: number) => slot * colW + colW / 2;
  const elems: React.ReactNode[] = [];

  for (let beat = 0; beat < 4; beat++) {
    const bStart = beat * stepsPerBeat;
    const beatSteps = steps.slice(bStart, bStart + stepsPerBeat);
    const noteItems = beatSteps
      .map((s, offset) => ({ s, offset, slot: bStart + offset }))
      .filter((item) => item.s.kind === 'note');

    if (beat > 0) {
      elems.push(
        <line
          key={`sep-${beat}`}
          x1={bStart * colW}
          y1={4}
          x2={bStart * colW}
          y2={height - 4}
          stroke="#222d3f"
          strokeWidth="1"
          strokeDasharray="2 3"
        />
      );
    }

    // Triplet bracket label "3"
    if (stepsPerBeat === 3 && noteItems.length >= 2) {
      const bx1 = bStart * colW + 8;
      const bx2 = (bStart + 3) * colW - 8;
      const mid = (bx1 + bx2) / 2;
      elems.push(
        <g key={`trip-${beat}`}>
          <path d={`M ${bx1} 7 L ${bx1} 3 L ${mid - 8} 3 M ${mid + 8} 3 L ${bx2} 3 L ${bx2} 7`} fill="none" stroke="#38bdf8" strokeWidth="1.2" opacity="0.8" />
          <text x={mid} y={6} textAnchor="middle" fill="#7dd3fc" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            3
          </text>
        </g>
      );
    }

    for (let offset = 0; offset < stepsPerBeat; offset++) {
      const slot = bStart + offset;
      const step = beatSteps[offset];
      const x = cx(slot);
      const isActive = isActiveBar && activeSlotIndex === slot;

      if (isActive) {
        elems.push(
          <rect
            key={`hl-${slot}`}
            x={slot * colW + 3}
            y={2}
            width={colW - 6}
            height={height - 4}
            rx={4}
            fill="rgba(245,158,11,0.16)"
          />
        );
      }

      if (step.kind === 'note') {
        const hasTarget = step.notes.some((n) => n.isTarget);
        const color = isActive ? '#fde68a' : hasTarget ? '#34d399' : '#cbd5e1';
        const isLong = step.durationSlots >= stepsPerBeat * 2;
        const isQuarter = step.durationSlots >= stepsPerBeat && !isLong;

        elems.push(
          <g key={`n-${slot}`}>
            <line x1={x} y1={stemTop} x2={x} y2={stemBottom} stroke={color} strokeWidth={isActive ? 2.2 : 1.7} />
            <ellipse
              cx={x}
              cy={stemBottom}
              rx="4.2"
              ry="3"
              fill={isLong ? '#0d1117' : color}
              stroke={color}
              strokeWidth="1.5"
              transform={`rotate(-18 ${x} ${stemBottom})`}
            />
            {isQuarter && step.durationSlots > stepsPerBeat && (
              <circle cx={x + 8} cy={stemBottom - 1} r="1.7" fill={color} />
            )}
            {step.accent && (
              <path
                d={`M ${x - 4} ${stemTop - 6} L ${x + 4} ${stemTop - 3.5} L ${x - 4} ${stemTop - 1}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="1.5"
              />
            )}
          </g>
        );
      } else if (step.kind === 'rest') {
        elems.push(
          <text
            key={`r-${slot}`}
            x={x}
            y={stemBottom - 5}
            textAnchor="middle"
            dominantBaseline="central"
            fill={isActive ? '#fde68a' : '#475569'}
            fontSize="13"
            fontFamily="serif"
          >
            𝄿
          </text>
        );
      }
    }

    // Horizontal beams
    if (noteItems.length >= 2) {
      const firstX = cx(noteItems[0].slot);
      const lastX = cx(noteItems[noteItems.length - 1].slot);
      elems.push(
        <line
          key={`b1-${beat}`}
          x1={firstX}
          y1={stemTop}
          x2={lastX}
          y2={stemTop}
          stroke="#94a3b8"
          strokeWidth="3"
          strokeLinecap="square"
        />
      );
      if (stepsPerBeat === 4) {
        for (let i = 0; i < noteItems.length - 1; i++) {
          const cur = noteItems[i];
          const nxt = noteItems[i + 1];
          if (nxt.offset === cur.offset + 1 && cur.s.durationSlots === 1) {
            elems.push(
              <line
                key={`b2-${cur.slot}`}
                x1={cx(cur.slot)}
                y1={beam2Y}
                x2={cx(nxt.slot)}
                y2={beam2Y}
                stroke="#38bdf8"
                strokeWidth="2.4"
              />
            );
          }
        }
      }
    }
  }

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block h-[48px] w-full overflow-visible" preserveAspectRatio="none">
      {elems}
    </svg>
  );
}

/**
 * Curved tie / sustain arcs above notes that ring across multiple slots.
 */
function SustainArcsRow({ steps, stepsPerBeat }: { steps: TabStep[]; stepsPerBeat: 2 | 3 | 4 }) {
  const totalSlots = 4 * stepsPerBeat;
  const colW = 48;
  const width = totalSlots * colW;
  const height = 14;
  const arcs: React.ReactNode[] = [];

  for (let i = 0; i < steps.length; i++) {
    const s = steps[i];
    if (s.kind === 'note' && s.durationSlots >= 2) {
      const endSlot = Math.min(totalSlots - 1, i + s.durationSlots - 1);
      const x1 = i * colW + colW / 2;
      const x2 = endSlot * colW + colW / 2;
      const mid = (x1 + x2) / 2;
      const hasBend = s.notes.some((n) => (n.bendSemitones ?? 0) > 0);
      arcs.push(
        <path
          key={`arc-${i}`}
          d={`M ${x1} 12 Q ${mid} 0 ${x2} 12`}
          fill="none"
          stroke={hasBend ? '#f59e0b' : '#34d399'}
          strokeWidth={hasBend ? '2' : '1.5'}
          strokeOpacity={hasBend ? '0.9' : '0.65'}
          strokeLinecap="round"
        />
      );
    }
  }

  if (arcs.length === 0) return <div className="h-[6px]" />;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="block h-[14px] w-full overflow-visible" preserveAspectRatio="none">
      {arcs}
    </svg>
  );
}

export function GuitarProTabView({
  measures,
  activeBarIndex,
  activeSlotIndex,
  loopBarIndex,
  isPlaying,
  onLoopBarChange,
  onTogglePlay,
  onAuditionMidi,
}: GuitarProTabViewProps) {
  const [showIntervals, setShowIntervals] = useState(true);

  return (
    <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-2xl">
      {/* Header Toolbar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#202a3b] pb-3">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-100">
            Guitar Pro Tab · Chord-Tone Targets
          </span>
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-amber-500" /> R
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> 3/b3
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-sky-400" /> 5
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-violet-400" /> b7
            </span>
            <span className="text-amber-300">full↑ Bend</span>
            <span className="text-sky-300">H/P Slur</span>
            <span className="text-emerald-300">s/ Slide</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowIntervals((p) => !p)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-[10px] font-semibold transition ${
              showIntervals
                ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                : 'border-[#2b384d] bg-[#0f141c] text-slate-400 hover:text-white'
            }`}
          >
            {showIntervals ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
            Degrees
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-[10px] font-bold transition ${
              isPlaying
                ? 'bg-amber-500 text-[#0d1117] hover:bg-amber-400'
                : 'border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
            }`}
          >
            {isPlaying ? <Pause className="h-3 w-3 fill-current" /> : <Play className="h-3 w-3 fill-current" />}
            {isPlaying ? 'Pause' : 'Hear Tab'}
          </button>
        </div>
      </div>

      {/* Loop bar pills */}
      {measures.length > 1 && (
        <div className="mb-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
            <Repeat className="h-3 w-3" />
            Loop:
          </span>
          <button
            type="button"
            onClick={() => onLoopBarChange(null)}
            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
              loopBarIndex === null
                ? 'border-amber-400/60 bg-amber-500/20 text-amber-200'
                : 'border-[#263246] bg-[#0f141c] text-slate-400 hover:text-white'
            }`}
          >
            All {measures.length} Bars
          </button>
          {measures.map((m, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onLoopBarChange(loopBarIndex === idx ? null : idx)}
              className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold transition ${
                loopBarIndex === idx
                  ? 'border-sky-400/60 bg-sky-500/20 text-sky-200'
                  : 'border-[#263246] bg-[#0f141c] text-slate-400 hover:text-white'
              }`}
            >
              Bar {idx + 1} ({m.chord})
            </button>
          ))}
        </div>
      )}

      {/* Measure Stack (2-up grid on wide screens when 8-slot bars!) */}
      <div className="space-y-3.5 overflow-x-auto pb-1">
        {measures.map((measure, barIdx) => {
          const isActiveBar = isPlaying && activeBarIndex === barIdx;
          const isLooped = loopBarIndex === barIdx;
          const isDimmed = loopBarIndex !== null && loopBarIndex !== barIdx;
          const totalSlots = 4 * measure.stepsPerBeat;
          const countLabels = getCountLabels(measure.stepsPerBeat);
          const gridColsStyle = {
            gridTemplateColumns: `28px repeat(${totalSlots}, minmax(0, 1fr))`,
          };

          return (
            <div
              key={barIdx}
              onClick={() => {
                if (measures.length > 1) {
                  onLoopBarChange(isLooped ? null : barIdx);
                }
              }}
              className={`min-w-[540px] rounded-xl border p-3.5 transition ${
                measures.length > 1 ? 'cursor-pointer' : ''
              } ${
                isActiveBar
                  ? 'border-amber-400/65 bg-[#182130] shadow-[0_0_24px_rgba(245,158,11,0.12)]'
                  : isLooped
                  ? 'border-sky-400/55 bg-[#151e2c]'
                  : 'border-[#222d3f] bg-[#0f141c] hover:border-[#32425c]'
              } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
            >
              {/* Bar Header */}
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-amber-500/20 px-2.5 py-0.5 font-mono text-sm font-bold text-amber-300">
                    {measure.chord}
                  </span>
                  <span className="rounded border border-[#283548] bg-[#151c27] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {measure.positionLabel}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    Bar {barIdx + 1} · {measure.stepsPerBeat === 3 ? 'Triplet' : measure.stepsPerBeat === 4 ? '16th' : '8th'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {isLooped && (
                    <span className="rounded-full bg-sky-500/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-sky-200">
                      Looping
                    </span>
                  )}
                  {isActiveBar && (
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.95)]" />
                  )}
                </div>
              </div>

              {/* Callouts + Technique + Count Ruler */}
              <div className="grid items-end" style={gridColsStyle}>
                <span className="pb-1 font-mono text-[9px] text-slate-500">cnt</span>
                {countLabels.map((lbl, slotIdx) => {
                  const step = measure.steps[slotIdx];
                  const isColActive = isActiveBar && activeSlotIndex === slotIdx;
                  const isBeatStart = slotIdx % measure.stepsPerBeat === 0;
                  const tech = getTechniqueTag(step);

                  return (
                    <div
                      key={slotIdx}
                      className={`flex flex-col items-center pb-0.5 ${
                        isBeatStart && slotIdx > 0 ? 'border-l border-[#222d3f]' : ''
                      }`}
                    >
                      {step.callout && (
                        <span className="mb-0.5 whitespace-nowrap rounded bg-emerald-500/20 px-1 py-0.5 font-mono text-[8.5px] font-bold text-emerald-200">
                          {step.callout}
                        </span>
                      )}
                      <span
                        className={`h-3 font-mono text-[9px] font-bold leading-none ${
                          tech.includes('↑')
                            ? 'text-amber-300'
                            : tech
                            ? 'text-sky-300'
                            : 'text-transparent'
                        }`}
                      >
                        {tech || '.'}
                      </span>
                      <span
                        className={`font-mono text-[11px] leading-tight ${
                          isColActive
                            ? 'font-bold text-amber-300'
                            : isBeatStart
                            ? 'font-bold text-slate-100'
                            : 'text-slate-500'
                        }`}
                      >
                        {lbl}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Sustain / Bend Arcs */}
              <div className="grid" style={{ gridTemplateColumns: '28px 1fr' }}>
                <span />
                <SustainArcsRow steps={measure.steps} stepsPerBeat={measure.stepsPerBeat} />
              </div>

              {/* 6-String Tab Staff */}
              <div className="relative">
                {STRING_ORDER.map((strNum) => (
                  <div
                    key={strNum}
                    className="relative grid h-[25px] items-center"
                    style={gridColsStyle}
                  >
                    <span className="font-mono text-[10px] font-semibold text-slate-400">
                      {STRING_LABELS[strNum]}
                    </span>
                    <div
                      className="pointer-events-none absolute right-0 left-[26px] top-1/2 -translate-y-1/2"
                      style={{
                        height: strNum >= 4 ? '1.5px' : '1px',
                        backgroundColor: strNum >= 5 ? '#3b4a62' : strNum >= 3 ? '#2c394d' : '#243044',
                      }}
                    />

                    {measure.steps.map((step, slotIdx) => {
                      const note = step.notes.find((n) => n.string === strNum);
                      const isColActive = isActiveBar && activeSlotIndex === slotIdx;
                      const isBeatStart = slotIdx % measure.stepsPerBeat === 0;
                      const roleStyle = note ? getRoleVisualStyle(note.role) : null;

                      return (
                        <div
                          key={slotIdx}
                          className={`relative z-10 flex h-full items-center justify-center ${
                            isBeatStart && slotIdx > 0 ? 'border-l border-[#1d2736]' : ''
                          } ${isColActive ? 'bg-amber-500/18' : ''}`}
                        >
                          {note && roleStyle && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onAuditionMidi(note.soundingMidi);
                              }}
                              title={`${note.noteName} (${note.role} of ${measure.chord})${
                                note.bendSemitones ? ` → bends to ${note.targetNoteName}` : ''
                              }`}
                              className={`inline-flex h-[20px] min-w-[24px] items-center justify-center gap-0.5 rounded px-1 font-mono text-[11px] font-bold leading-none transition-transform hover:scale-110 ${
                                isColActive
                                  ? 'scale-110 bg-amber-400 text-[#0d1117] shadow-[0_0_12px_rgba(245,158,11,0.85)]'
                                  : note.isTarget
                                  ? `border ${roleStyle.bgClass} ${roleStyle.borderClass} ${roleStyle.textClass}`
                                  : 'border border-[#334155] bg-[#161e2b] text-slate-200'
                              }`}
                            >
                              <span>{note.fret}</span>
                              {showIntervals && note.isTarget && !isColActive && (
                                <span className="text-[8px] font-extrabold opacity-85">
                                  {note.role}
                                </span>
                              )}
                            </button>
                          )}
                          {!note && step.kind === 'hold' && strNum === 3 && (
                            <span className="font-mono text-[10px] text-emerald-400/50">—</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* SVG Rhythmic Notation Row */}
              <div className="mt-1 grid items-center border-t border-[#1f293a] pt-1" style={{ gridTemplateColumns: '28px 1fr' }}>
                <span className="font-mono text-[9px] text-slate-500">rhy</span>
                <LeadRhythmRow
                  steps={measure.steps}
                  stepsPerBeat={measure.stepsPerBeat}
                  isActiveBar={isActiveBar}
                  activeSlotIndex={activeSlotIndex}
                />
              </div>

              {/* Pick Direction Row */}
              <div className="mt-0.5 grid items-center border-t border-[#1c2535] pt-1" style={gridColsStyle}>
                <span className="font-mono text-[9px] text-slate-500">pck</span>
                {measure.steps.map((step, slotIdx) => {
                  const isBeatStart = slotIdx % measure.stepsPerBeat === 0;
                  const isColActive = isActiveBar && activeSlotIndex === slotIdx;
                  const arrow = step.pick === 'D' ? '↓' : step.pick === 'U' ? '↑' : '';
                  return (
                    <div
                      key={slotIdx}
                      className={`flex h-4 items-center justify-center font-mono text-[11px] font-bold ${
                        isBeatStart && slotIdx > 0 ? 'border-l border-[#1d2736]' : ''
                      } ${isColActive ? 'bg-amber-500/18' : ''} ${
                        step.pick === 'D' ? 'text-amber-400/90' : 'text-sky-300/80'
                      }`}
                    >
                      {arrow}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
