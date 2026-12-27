import { useMemo, useState } from 'react';
import { MessageSquare, Pause, Play, Repeat } from 'lucide-react';
import type { GuitarString, LeadMeasure, TabNote, TabStep } from '../types/guitar';
import { getRoleVisualStyle } from '../music/theory';

interface GuitarProTabViewProps {
  measures: LeadMeasure[];
  activeBarIndex: number;
  activeSlotIndex: number; // -1 when stopped/count-in
  loopBarIndex: number | null;
  isPlaying: boolean;
  onLoopBarChange: (barIndex: number | null) => void;
  onTogglePlay: () => void;
  onAuditionMidi: (midi: number) => void;
  compact?: boolean;
}

const TAB_BG = '#0f151f';
const STRING_ORDER: GuitarString[] = [1, 2, 3, 4, 5, 6];

// SVG geometry for each 2-bar horizontal Guitar Pro system
const SVG_W = 1060;
const SVG_H = 192;
const CLEF_W = 36;
const BAR_PAD_X = 14;
const USABLE_W = SVG_W - CLEF_W - 8;
const BAR_W = USABLE_W / 2;
const STAFF_TOP = 66;
const STRING_GAP = 14;
const STAFF_BOTTOM = STAFF_TOP + 5 * STRING_GAP; // 136
const STEM_TOP = STAFF_BOTTOM + 7; // 143
const STEM_BOTTOM = STAFF_BOTTOM + 28; // 164
const BEAM_2_Y = STEM_BOTTOM - 5; // 159

function stringY(strNum: GuitarString): number {
  return STAFF_TOP + (strNum - 1) * STRING_GAP;
}

function getSlotX(localBarIdx: number, slotIdx: number, stepsPerBeat: 2 | 3 | 4): number {
  const totalSlots = 4 * stepsPerBeat;
  const barStartX = CLEF_W + localBarIdx * BAR_W;
  const innerStart = barStartX + (localBarIdx === 0 ? BAR_PAD_X + 28 : BAR_PAD_X);
  const innerEnd = barStartX + BAR_W - BAR_PAD_X;
  const span = innerEnd - innerStart;
  return innerStart + ((slotIdx + 0.5) / totalSlots) * span;
}

function getBendLabel(note: TabNote): string {
  if (note.bendSemitones === 2) return 'full';
  if (note.bendSemitones === 1) return '½';
  if (note.bendSemitones === 0.5) return '¼';
  return '';
}

function getTargetColor(note: TabNote): string {
  if (!note.isTarget) return '#e6edf3';
  return getRoleVisualStyle(note.role).fillHex;
}

interface GPSystemRowProps {
  measures: { measure: LeadMeasure; globalBarIdx: number }[];
  isLastRow: boolean;
  isFirstRow: boolean;
  activeBarIndex: number;
  activeSlotIndex: number;
  loopBarIndex: number | null;
  isPlaying: boolean;
  showAnnotations: boolean;
  onLoopBarChange: (barIndex: number | null) => void;
  onAuditionMidi: (midi: number) => void;
  totalMeasures: number;
}

function GPSystemRow({
  measures,
  isFirstRow,
  isLastRow,
  activeBarIndex,
  activeSlotIndex,
  loopBarIndex,
  isPlaying,
  showAnnotations,
  onLoopBarChange,
  onAuditionMidi,
  totalMeasures,
}: GPSystemRowProps) {
  const elements: React.ReactNode[] = [];

  // Clickable measure hitboxes & loop/active shading
  measures.forEach(({ globalBarIdx }, localIdx) => {
    const bx = CLEF_W + localIdx * BAR_W;
    const isActiveBar = isPlaying && activeBarIndex === globalBarIdx;
    const isLooped = loopBarIndex === globalBarIdx;
    const isDimmed = loopBarIndex !== null && loopBarIndex !== globalBarIdx;

    elements.push(
      <g
        key={`bar-bg-${globalBarIdx}`}
        onClick={() => {
          if (totalMeasures > 1) {
            onLoopBarChange(isLooped ? null : globalBarIdx);
          }
        }}
        style={{ cursor: totalMeasures > 1 ? 'pointer' : 'default' }}
      >
        <rect
          x={bx}
          y={2}
          width={BAR_W}
          height={SVG_H - 4}
          rx={6}
          fill={
            isActiveBar
              ? 'rgba(245, 158, 11, 0.055)'
              : isLooped
              ? 'rgba(56, 189, 248, 0.065)'
              : 'transparent'
          }
          stroke={
            isLooped
              ? 'rgba(56, 189, 248, 0.45)'
              : isActiveBar
              ? 'rgba(245, 158, 11, 0.25)'
              : 'transparent'
          }
          strokeWidth={1}
        />
        {isDimmed && (
          <rect
            x={bx}
            y={2}
            width={BAR_W}
            height={SVG_H - 4}
            rx={6}
            fill="rgba(13, 17, 23, 0.5)"
            pointerEvents="none"
          />
        )}
      </g>
    );
  });

  // Left vertical barline + repeat open dots on row 1
  const lineEndX = CLEF_W + measures.length * BAR_W;
  elements.push(
    <line
      key="left-border"
      x1={CLEF_W}
      y1={STAFF_TOP}
      x2={CLEF_W}
      y2={STAFF_BOTTOM}
      stroke="#64748b"
      strokeWidth={isFirstRow ? 3.2 : 1.8}
    />
  );

  if (isFirstRow) {
    elements.push(
      <g key="repeat-open">
        <line
          x1={CLEF_W + 4.5}
          y1={STAFF_TOP}
          x2={CLEF_W + 4.5}
          y2={STAFF_BOTTOM}
          stroke="#64748b"
          strokeWidth={1.1}
        />
        <circle cx={CLEF_W + 9.5} cy={STAFF_TOP + STRING_GAP * 1.5} r={2.2} fill="#94a3b8" />
        <circle cx={CLEF_W + 9.5} cy={STAFF_TOP + STRING_GAP * 3.5} r={2.2} fill="#94a3b8" />
      </g>
    );
  }

  // Horizontal TAB staff lines (graduated string thickness)
  STRING_ORDER.forEach((strNum) => {
    const y = stringY(strNum);
    elements.push(
      <line
        key={`str-${strNum}`}
        x1={CLEF_W}
        y1={y}
        x2={lineEndX}
        y2={y}
        stroke={strNum >= 5 ? '#46566f' : strNum >= 3 ? '#3a485f' : '#2f3c50'}
        strokeWidth={0.85 + (strNum - 1) * 0.16}
      />
    );
  });

  // Vertical TAB clef
  const tabYPositions = [STAFF_TOP + 15, STAFF_TOP + 35, STAFF_TOP + 55];
  ['T', 'A', 'B'].forEach((ch, idx) => {
    elements.push(
      <text
        key={`clef-${ch}`}
        x={CLEF_W / 2 - 1}
        y={tabYPositions[idx]}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#cbd5e1"
        fontSize="16"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="700"
      >
        {ch}
      </text>
    );
  });

  // 4/4 Time signature on first row (clear of left repeat dots)
  if (isFirstRow) {
    elements.push(
      <g
        key="time-sig"
        fill="#94a3b8"
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="700"
        fontSize="18"
        textAnchor="middle"
      >
        <text x={CLEF_W + 27} y={STAFF_TOP + 24}>4</text>
        <text x={CLEF_W + 27} y={STAFF_TOP + 54}>4</text>
      </g>
    );
  }

  // Render each measure in the row
  measures.forEach(({ measure, globalBarIdx }, localIdx) => {
    const bx = CLEF_W + localIdx * BAR_W;
    const bxEnd = bx + BAR_W;
    const isActiveBar = isPlaying && activeBarIndex === globalBarIdx;
    const isLooped = loopBarIndex === globalBarIdx;
    const totalSlots = 4 * measure.stepsPerBeat;
    const isVeryLastBar = isLastRow && localIdx === measures.length - 1;

    // Bar divider / repeat close barline
    if (isVeryLastBar) {
      elements.push(
        <g key={`barline-end-${globalBarIdx}`}>
          <circle cx={bxEnd - 9.5} cy={STAFF_TOP + STRING_GAP * 1.5} r={2.2} fill="#94a3b8" />
          <circle cx={bxEnd - 9.5} cy={STAFF_TOP + STRING_GAP * 3.5} r={2.2} fill="#94a3b8" />
          <line x1={bxEnd - 4.5} y1={STAFF_TOP} x2={bxEnd - 4.5} y2={STAFF_BOTTOM} stroke="#64748b" strokeWidth={1.1} />
          <line x1={bxEnd} y1={STAFF_TOP} x2={bxEnd} y2={STAFF_BOTTOM} stroke="#94a3b8" strokeWidth={3.2} />
        </g>
      );
    } else {
      elements.push(
        <line
          key={`barline-${globalBarIdx}`}
          x1={bxEnd}
          y1={STAFF_TOP}
          x2={bxEnd}
          y2={STAFF_BOTTOM}
          stroke="#64748b"
          strokeWidth={1.5}
        />
      );
    }

    // Bar number + Chord symbol + Position hint
    elements.push(
      <g key={`hdr-${globalBarIdx}`}>
        <text
          x={bx + 6}
          y={13}
          fill="#64748b"
          fontSize="10"
          fontFamily="JetBrains Mono, monospace"
          fontStyle="italic"
        >
          {globalBarIdx + 1}
        </text>
        <text
          x={bx + 21}
          y={16}
          fill="#fbbf24"
          fontSize="15.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="800"
        >
          {measure.chord}
        </text>
        <text
          x={bx + 21 + measure.chord.length * 10 + 8}
          y={14.5}
          fill="#64748b"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="500"
        >
          {measure.positionLabel}
        </text>
        {isLooped && (
          <text
            x={bxEnd - 8}
            y={13}
            textAnchor="end"
            fill="#38bdf8"
            fontSize="9"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
          >
            LOOP
          </text>
        )}
      </g>
    );

    // Subtle vertical beat dividers
    for (let beat = 1; beat < 4; beat++) {
      const gx =
        (getSlotX(localIdx, beat * measure.stepsPerBeat - 1, measure.stepsPerBeat) +
          getSlotX(localIdx, beat * measure.stepsPerBeat, measure.stepsPerBeat)) /
        2;
      elements.push(
        <line
          key={`bguide-${globalBarIdx}-${beat}`}
          x1={gx}
          y1={STAFF_TOP}
          x2={gx}
          y2={STAFF_BOTTOM}
          stroke="#1b2434"
          strokeWidth={1}
          strokeDasharray="2 4"
        />
      );
    }

    // Active translucent vertical playhead cursor
    if (isActiveBar && activeSlotIndex >= 0 && activeSlotIndex < totalSlots) {
      const px = getSlotX(localIdx, activeSlotIndex, measure.stepsPerBeat);
      const colW = (BAR_W - 2 * BAR_PAD_X) / totalSlots;
      elements.push(
        <rect
          key={`playhead-${globalBarIdx}`}
          x={px - Math.min(16, colW * 0.45)}
          y={STAFF_TOP - 8}
          width={Math.min(32, colW * 0.9)}
          height={STEM_BOTTOM - STAFF_TOP + 12}
          rx={4}
          fill="rgba(245, 158, 11, 0.16)"
          stroke="rgba(245, 158, 11, 0.55)"
          strokeWidth={1}
          pointerEvents="none"
        />
      );
    }

    let prevNoteInfo: { x: number; string: GuitarString } | null = null;
    let lastAnnotX = -999;

    // 1. Pass: Annotations, Techniques, and Fret Digits
    measure.steps.forEach((step, slotIdx) => {
      const x = getSlotX(localIdx, slotIdx, measure.stepsPerBeat);
      const isColActive = isActiveBar && activeSlotIndex === slotIdx;

      // Selective editorial annotation ONLY for important moments (step.callout)
      if (showAnnotations && step.callout) {
        const clampedX = Math.max(bx + 34, Math.min(bxEnd - 34, x));
        const hasBendOnStep = step.notes.some((n) => (n.bendSemitones ?? 0) > 0);
        const staggerY = hasBendOnStep || clampedX - lastAnnotX < 68 ? 33 : 40;
        lastAnnotX = clampedX;
        elements.push(
          <g key={`annot-${globalBarIdx}-${slotIdx}`} pointerEvents="none">
            <line
              x1={x}
              y1={staggerY + 2}
              x2={x}
              y2={hasBendOnStep ? STAFF_TOP - 22 : STAFF_TOP - 6}
              stroke="rgba(52, 211, 153, 0.48)"
              strokeWidth={1}
              strokeDasharray="2 2"
            />
            <text
              x={clampedX}
              y={staggerY}
              textAnchor="middle"
              fill="#6ee7b7"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              {step.callout}
            </text>
          </g>
        );
      }

      if (step.kind !== 'note' || step.notes.length === 0) return;

      step.notes.forEach((note, nIdx) => {
        const y = stringY(note.string);
        const digitText = String(note.fret);
        const boxW = digitText.length >= 2 ? 17 : 12;
        const fillCol = isColActive ? '#fbbf24' : getTargetColor(note);

        // Slide-in slash
        if (note.technique === 'slide-up') {
          elements.push(
            <line
              key={`slup-${globalBarIdx}-${slotIdx}-${nIdx}`}
              x1={x - boxW / 2 - 11}
              y1={y + 5}
              x2={x - boxW / 2 - 1}
              y2={y - 3}
              stroke="#38bdf8"
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          );
        } else if (note.technique === 'slide-down') {
          elements.push(
            <line
              key={`sldn-${globalBarIdx}-${slotIdx}-${nIdx}`}
              x1={x - boxW / 2 - 11}
              y1={y - 4}
              x2={x - boxW / 2 - 1}
              y2={y + 4}
              stroke="#38bdf8"
              strokeWidth={1.6}
              strokeLinecap="round"
            />
          );
        }

        // Hammer-on / Pull-off slur arc
        if (
          (note.technique === 'hammer' || note.technique === 'pull') &&
          prevNoteInfo &&
          prevNoteInfo.string === note.string
        ) {
          const sx1 = prevNoteInfo.x;
          const midX = (sx1 + x) / 2;
          const arcY = y - 13;
          elements.push(
            <g key={`slur-${globalBarIdx}-${slotIdx}-${nIdx}`} pointerEvents="none">
              <path
                d={`M ${sx1 + 2} ${y - 6} Q ${midX} ${arcY} ${x - 2} ${y - 6}`}
                fill="none"
                stroke="#38bdf8"
                strokeWidth={1.3}
              />
              <text
                x={midX}
                y={arcY - 1}
                textAnchor="middle"
                fill="#7dd3fc"
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                {note.technique === 'hammer' ? 'H' : 'P'}
              </text>
            </g>
          );
        }

        // Classic GP upward bend arrow
        if (note.bendSemitones && note.bendSemitones > 0) {
          const bendTopY = STAFF_TOP - 8;
          const bx2 = x + 13;
          elements.push(
            <g key={`bend-${globalBarIdx}-${slotIdx}-${nIdx}`} pointerEvents="none">
              <path
                d={`M ${x + boxW / 2 + 1} ${y - 2} Q ${bx2} ${y - 2} ${bx2} ${bendTopY + 4}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={1.35}
              />
              <path
                d={`M ${bx2 - 3} ${bendTopY + 7} L ${bx2} ${bendTopY + 2} L ${bx2 + 3} ${bendTopY + 7}`}
                fill="none"
                stroke="#f59e0b"
                strokeWidth={1.35}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x={bx2}
                y={bendTopY - 2}
                textAnchor="middle"
                fill="#fbbf24"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                {getBendLabel(note)}
              </text>
            </g>
          );
        }

        // Vibrato wavy line
        if (note.technique === 'vibrato') {
          const vx = x - 8;
          const vy = STAFF_TOP - 6;
          const span = Math.min(28, Math.max(16, step.durationSlots * 10));
          let d = `M ${vx} ${vy}`;
          const waves = Math.max(2, Math.floor(span / 6));
          for (let w = 0; w < waves; w++) {
            d += ' q 1.5 -3 3 0 q 1.5 3 3 0';
          }
          elements.push(
            <path
              key={`vib-${globalBarIdx}-${slotIdx}-${nIdx}`}
              d={d}
              fill="none"
              stroke="#94a3b8"
              strokeWidth={1.1}
              opacity={0.75}
              pointerEvents="none"
            />
          );
        }

        // Fret digit directly on string line with matching background mask (regular GP style)
        elements.push(
          <g
            key={`note-${globalBarIdx}-${slotIdx}-${nIdx}`}
            onClick={(e) => {
              e.stopPropagation();
              onAuditionMidi(note.soundingMidi);
            }}
            style={{ cursor: 'pointer' }}
          >
            <rect
              x={x - boxW / 2}
              y={y - 6.5}
              width={boxW}
              height={13}
              rx={2}
              fill={isColActive ? '#f59e0b' : TAB_BG}
            />
            <text
              x={x}
              y={y + 0.5}
              textAnchor="middle"
              dominantBaseline="central"
              fill={isColActive ? '#0d1117' : fillCol}
              fontSize="12.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight={note.isTarget || isColActive ? '800' : '600'}
            >
              {digitText}
            </text>
            {note.isTarget && !isColActive && (
              <circle cx={x} cy={y + 7.5} r={1.6} fill={fillCol} opacity={0.9} />
            )}
          </g>
        );

        prevNoteInfo = { x, string: note.string };
      });
    });

    // 2. Pass: Stems, beams, triplet brackets, rests & pick directions beneath the staff
    for (let beat = 0; beat < 4; beat++) {
      const bStart = beat * measure.stepsPerBeat;
      const beatSteps = measure.steps.slice(bStart, bStart + measure.stepsPerBeat);
      const noteItems = beatSteps
        .map((s, offset) => ({ s, offset, slot: bStart + offset }))
        .filter((item) => item.s.kind === 'note');

      if (measure.stepsPerBeat === 3 && noteItems.length >= 2) {
        const tx1 = getSlotX(localIdx, bStart, 3) - 6;
        const tx2 = getSlotX(localIdx, bStart + 2, 3) + 6;
        const tMid = (tx1 + tx2) / 2;
        elements.push(
          <g key={`trip-${globalBarIdx}-${beat}`}>
            <path
              d={`M ${tx1} ${STEM_BOTTOM + 4} L ${tx1} ${STEM_BOTTOM + 8} L ${tMid - 6} ${STEM_BOTTOM + 8} M ${tMid + 6} ${STEM_BOTTOM + 8} L ${tx2} ${STEM_BOTTOM + 8} L ${tx2} ${STEM_BOTTOM + 4}`}
              fill="none"
              stroke="#38bdf8"
              strokeWidth={1}
            />
            <text
              x={tMid}
              y={STEM_BOTTOM + 11}
              textAnchor="middle"
              fill="#7dd3fc"
              fontSize="8.5"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="700"
            >
              3
            </text>
          </g>
        );
      }

      for (let offset = 0; offset < measure.stepsPerBeat; offset++) {
        const slot = bStart + offset;
        const step: TabStep = beatSteps[offset];
        const x = getSlotX(localIdx, slot, measure.stepsPerBeat);
        const isActive = isActiveBar && activeSlotIndex === slot;

        if (step.kind === 'note') {
          const isHalfOrLonger = step.durationSlots >= measure.stepsPerBeat * 2;
          const isQuarter = step.durationSlots >= measure.stepsPerBeat && !isHalfOrLonger;
          const stemTopHere = isHalfOrLonger ? STEM_TOP + 8 : STEM_TOP;
          const stemColor = isActive ? '#fbbf24' : '#7c8ba1';

          elements.push(
            <g key={`stem-${globalBarIdx}-${slot}`}>
              <line
                x1={x}
                y1={stemTopHere}
                x2={x}
                y2={STEM_BOTTOM}
                stroke={stemColor}
                strokeWidth={isActive ? 1.9 : 1.3}
              />
              {isQuarter && step.durationSlots > measure.stepsPerBeat && (
                <circle cx={x + 4.5} cy={STEM_BOTTOM - 6} r={1.4} fill={stemColor} />
              )}
              {step.accent && (
                <path
                  d={`M ${x - 3.5} ${STEM_BOTTOM + 4} L ${x + 3.5} ${STEM_BOTTOM + 6.5} L ${x - 3.5} ${STEM_BOTTOM + 9}`}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth={1.3}
                />
              )}
              {step.pick && measure.stepsPerBeat <= 2 && (
                <text
                  x={x}
                  y={STEM_BOTTOM + 12}
                  textAnchor="middle"
                  fill={step.pick === 'D' ? 'rgba(245,158,11,0.75)' : 'rgba(56,189,248,0.75)'}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  {step.pick === 'D' ? '∏' : 'V'}
                </text>
              )}
            </g>
          );
        } else if (step.kind === 'rest' && offset === 0) {
          elements.push(
            <text
              key={`rest-${globalBarIdx}-${slot}`}
              x={x}
              y={STEM_TOP + 13}
              textAnchor="middle"
              fill={isActive ? '#fbbf24' : '#475569'}
              fontSize="13"
              fontFamily="serif"
            >
              𝄿
            </text>
          );
        }
      }

      if (noteItems.length >= 2) {
        const x1 = getSlotX(localIdx, noteItems[0].slot, measure.stepsPerBeat);
        const x2 = getSlotX(localIdx, noteItems[noteItems.length - 1].slot, measure.stepsPerBeat);
        elements.push(
          <line
            key={`beam1-${globalBarIdx}-${beat}`}
            x1={x1}
            y1={STEM_BOTTOM}
            x2={x2}
            y2={STEM_BOTTOM}
            stroke="#94a3b8"
            strokeWidth={2.6}
            strokeLinecap="square"
          />
        );
        if (measure.stepsPerBeat === 4) {
          for (let i = 0; i < noteItems.length - 1; i++) {
            const cur = noteItems[i];
            const nxt = noteItems[i + 1];
            if (nxt.offset === cur.offset + 1 && cur.s.durationSlots === 1) {
              elements.push(
                <line
                  key={`beam2-${globalBarIdx}-${cur.slot}`}
                  x1={getSlotX(localIdx, cur.slot, 4)}
                  y1={BEAM_2_Y}
                  x2={getSlotX(localIdx, nxt.slot, 4)}
                  y2={BEAM_2_Y}
                  stroke="#38bdf8"
                  strokeWidth={2}
                />
              );
            }
          }
        }
      }
    }
  });

  return (
    <svg
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      className="block h-full w-full select-none"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={`Guitar Pro tablature bars ${measures[0].globalBarIdx + 1} to ${measures[measures.length - 1].globalBarIdx + 1}`}
    >
      {elements}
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
  compact = false,
}: GuitarProTabViewProps) {
  const [showAnnotations, setShowAnnotations] = useState(true);

  const systemRows = useMemo(() => {
    const rows: { measure: LeadMeasure; globalBarIdx: number }[][] = [];
    for (let i = 0; i < measures.length; i += 2) {
      rows.push(
        measures.slice(i, i + 2).map((m, off) => ({ measure: m, globalBarIdx: i + off }))
      );
    }
    return rows;
  }, [measures]);

  return (
    <div
      className={`flex flex-col rounded-2xl border border-[#243044] bg-[#0f151f] shadow-2xl ${
        compact ? 'min-h-0 flex-1 px-3 py-2' : 'p-4'
      }`}
    >
      {/* Compact GP Header Toolbar */}
      <div className="mb-1.5 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1e293b] pb-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200">
            Tablature (GP Style)
          </span>
          <div className="hidden items-center gap-2 font-mono text-[9.5px] text-slate-400 sm:flex">
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> R
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> 3/b3
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> 5
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" /> b7
            </span>
            <span className="text-slate-500">· ∏ Down / V Up · Click bar to loop</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {measures.length > 1 && (
            <div className="flex items-center gap-1 rounded-lg border border-[#222d3f] bg-[#0b1018] p-0.5">
              <Repeat className="ml-1 h-3 w-3 text-slate-500" />
              <button
                type="button"
                onClick={() => onLoopBarChange(null)}
                className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                  loopBarIndex === null
                    ? 'bg-amber-500/20 text-amber-200'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                All
              </button>
              {measures.map((m, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onLoopBarChange(loopBarIndex === idx ? null : idx)}
                  className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                    loopBarIndex === idx
                      ? 'bg-sky-500/25 text-sky-200'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  title={`Loop Bar ${idx + 1} (${m.chord})`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowAnnotations((p) => !p)}
            className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono text-[9.5px] font-semibold transition ${
              showAnnotations
                ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                : 'border-[#263246] bg-[#0b1018] text-slate-400 hover:text-white'
            }`}
          >
            <MessageSquare className="h-3 w-3" />
            Notes
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 font-mono text-[9.5px] font-bold transition ${
              isPlaying
                ? 'bg-amber-500 text-[#0d1117] hover:bg-amber-400'
                : 'border border-amber-400/50 bg-amber-500/15 text-amber-200 hover:bg-amber-500/25'
            }`}
          >
            {isPlaying ? <Pause className="h-3 w-3 fill-current" /> : <Play className="h-3 w-3 fill-current" />}
            {isPlaying ? 'Pause' : 'Hear'}
          </button>
        </div>
      </div>

      {/* Horizontal 2-bar GP staff systems (evenly fill remaining height with zero scroll) */}
      <div className={compact ? 'grid min-h-0 flex-1 grid-rows-2 gap-1' : 'space-y-3'}>
        {systemRows.map((rowMeasures, rowIdx) => (
          <div key={rowIdx} className={compact ? 'min-h-0 w-full' : 'w-full'}>
            <GPSystemRow
              measures={rowMeasures}
              isFirstRow={rowIdx === 0}
              isLastRow={rowIdx === systemRows.length - 1}
              activeBarIndex={activeBarIndex}
              activeSlotIndex={activeSlotIndex}
              loopBarIndex={loopBarIndex}
              isPlaying={isPlaying}
              showAnnotations={showAnnotations}
              onLoopBarChange={onLoopBarChange}
              onAuditionMidi={onAuditionMidi}
              totalMeasures={measures.length}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
