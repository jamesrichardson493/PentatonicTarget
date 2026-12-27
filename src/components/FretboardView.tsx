import { useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import type { AllKey, GuitarString, ScaleFlavor } from '../types/guitar';
import {
  fretToMidi,
  getChordToneRole,
  getPentatonicBoxWindows,
  getRoleVisualStyle,
  isCoreChordToneForChord,
  isNoteInScale,
  midiToNoteName,
  parseChordSymbol,
  SCALE_FLAVOR_LABELS,
  shouldPreferFlatsForKey,
  STRING_LABELS,
} from '../music/theory';

interface FretboardViewProps {
  activeKey: AllKey;
  scaleFlavor: ScaleFlavor;
  activeChord?: string | null;
  activeNotes?: { string: number; fret: number }[];
  onAuditionMidi: (midi: number) => void;
  defaultBox?: 'all' | 'two-box' | 'box1' | 'box2' | 'box3' | 'box4' | 'box5';
  compact?: boolean;
  compactStudio?: boolean;
}

const STRINGS: GuitarString[] = [1, 2, 3, 4, 5, 6];
const FRETS = Array.from({ length: 16 }, (_, i) => i); // 0..15
const INLAY_FRETS = [3, 5, 7, 9, 12, 15];

export function FretboardView({
  activeKey,
  scaleFlavor,
  activeChord,
  activeNotes = [],
  onAuditionMidi,
  defaultBox = 'two-box',
  compact = false,
  compactStudio = false,
}: FretboardViewProps) {
  const [selectedBox, setSelectedBox] = useState<
    'all' | 'two-box' | 'box1' | 'box2' | 'box3' | 'box4' | 'box5'
  >(defaultBox);
  const [labelMode, setLabelMode] = useState<'degree' | 'note'>('degree');

  const boxes = useMemo(
    () => getPentatonicBoxWindows(activeKey, scaleFlavor),
    [activeKey, scaleFlavor]
  );

  const boxWindow = boxes.find((b) => b.id === selectedBox) ?? boxes[0];
  const preferFlats = shouldPreferFlatsForKey(activeChord ?? activeKey);
  const chordToAnalyze = activeChord ?? (scaleFlavor === 'minor' ? `${activeKey}m` : activeKey);
  const parsedChord = useMemo(() => {
    try {
      return parseChordSymbol(chordToAnalyze);
    } catch {
      return parseChordSymbol(activeKey);
    }
  }, [chordToAnalyze, activeKey]);

  const activeNoteSet = useMemo(() => {
    const s = new Set<string>();
    activeNotes.forEach((n) => s.add(`${n.string}:${n.fret}`));
    return s;
  }, [activeNotes]);

  // SVG Layout
  const padLeft = 42;
  const nutX = 68;
  const fretW = 54;
  const width = nutX + 15 * fretW + 24;
  const topY = compactStudio ? 16 : compact ? 30 : 34;
  const rowH = compactStudio ? 17.5 : compact ? 25 : 29;
  const height = topY + 5 * rowH + (compactStudio ? 24 : 34);

  const fretCenterX = (fret: number) => (fret === 0 ? nutX - 18 : nutX + (fret - 0.5) * fretW);
  const stringY = (sIdx: number) => topY + sIdx * rowH;

  return (
    <div className={`rounded-2xl border border-[#243044] bg-[#131922] shadow-xl ${compactStudio ? 'shrink-0 px-3 py-2' : 'p-4'}`}>
      {/* Header Toolbar */}
      <div className={`flex flex-wrap items-center justify-between gap-2 ${compactStudio ? 'mb-1.5' : 'mb-3'}`}>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-slate-200">
            Fretboard
          </span>
          <span className="rounded border border-amber-400/40 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-amber-200">
            {activeKey} {compactStudio ? scaleFlavor : SCALE_FLAVOR_LABELS[scaleFlavor]}
          </span>
          {activeChord && (
            <span className="rounded border border-emerald-400/40 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-emerald-200">
              {activeChord}
            </span>
          )}
          {compactStudio && (
            <div className="ml-1 hidden flex-wrap items-center gap-1 lg:flex">
              {boxes.map((b) => {
                const isSelected = selectedBox === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBox(b.id)}
                    className={`rounded border px-1.5 py-0.5 font-mono text-[9px] font-semibold transition ${
                      isSelected
                        ? b.id === 'two-box'
                          ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                          : 'border-sky-400/70 bg-sky-500/20 text-sky-200'
                        : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
                    }`}
                  >
                    {b.shortLabel}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center rounded-lg border border-[#253042] bg-[#0d1117] p-0.5">
            <button
              type="button"
              onClick={() => setLabelMode('degree')}
              className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                labelMode === 'degree'
                  ? 'bg-emerald-500/25 text-emerald-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Deg
            </button>
            <button
              type="button"
              onClick={() => setLabelMode('note')}
              className={`rounded px-1.5 py-0.5 font-mono text-[9.5px] font-semibold transition ${
                labelMode === 'note'
                  ? 'bg-emerald-500/25 text-emerald-200'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Note
            </button>
          </div>
          {!compactStudio && (
            <span className="hidden items-center gap-1 font-mono text-[10px] text-slate-400 sm:inline-flex">
              <Volume2 className="h-3 w-3 text-sky-400" />
              Click any dot
            </span>
          )}
        </div>
      </div>

      {/* Box Selector Pills (shown in full view only; in compactStudio they live inline in header!) */}
      {!compactStudio && (
        <>
          <div className="mb-3 flex flex-wrap items-center gap-1.5">
            {boxes.map((b) => {
              const isSelected = selectedBox === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBox(b.id)}
                  className={`rounded-lg border px-2 py-1 font-mono text-[10px] font-semibold transition ${
                    isSelected
                      ? b.id === 'two-box'
                        ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                        : 'border-sky-400/70 bg-sky-500/20 text-sky-200'
                      : 'border-[#253042] bg-[#0f141c] text-slate-400 hover:text-white'
                  }`}
                >
                  {b.label}
                </button>
              );
            })}
          </div>

          <div className="mb-2.5 flex flex-wrap items-center gap-3 text-[10px] font-mono text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> R (Root)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> 3 / b3 (Soul/Color)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" /> 5th (Anchor)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-violet-400" /> b7 (Blues pull)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-slate-500 bg-slate-700" /> Scale tone
            </span>
          </div>
        </>
      )}

      {/* SVG Neck */}
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={`w-full select-none ${compactStudio ? 'h-auto max-h-[118px]' : 'min-w-[780px]'}`}
          role="img"
          aria-label={`Guitar fretboard in ${activeKey} ${scaleFlavor}`}
        >
          {/* Wood neck surface */}
          <rect
            x={nutX}
            y={topY - 12}
            width={15 * fretW}
            height={5 * rowH + 24}
            rx={6}
            fill="#0e1520"
            stroke="#243044"
          />

          {/* Highlighted box zone */}
          {selectedBox !== 'all' && (
            <rect
              x={boxWindow.minFret === 0 ? nutX - 30 : nutX + (boxWindow.minFret - 1) * fretW}
              y={topY - 12}
              width={
                boxWindow.minFret === 0
                  ? 30 + boxWindow.maxFret * fretW
                  : (boxWindow.maxFret - boxWindow.minFret + 1) * fretW
              }
              height={5 * rowH + 24}
              rx={5}
              fill="rgba(245, 158, 11, 0.07)"
              stroke="rgba(245, 158, 11, 0.28)"
              strokeDasharray="4 4"
            />
          )}

          {/* Fret wires */}
          <line
            x1={nutX}
            y1={topY - 12}
            x2={nutX}
            y2={topY + 5 * rowH + 12}
            stroke="#cbd5e1"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          {FRETS.slice(1).map((f) => {
            const x = nutX + f * fretW;
            return (
              <line
                key={`wire-${f}`}
                x1={x}
                y1={topY - 12}
                x2={x}
                y2={topY + 5 * rowH + 12}
                stroke="#2b374b"
                strokeWidth="1.5"
              />
            );
          })}

          {/* Fret inlays */}
          {INLAY_FRETS.map((f) => {
            const x = fretCenterX(f);
            const midY = topY + 2.5 * rowH;
            if (f === 12) {
              return (
                <g key={`inlay-${f}`} opacity="0.28">
                  <circle cx={x} cy={topY + 1.5 * rowH} r="5" fill="#94a3b8" />
                  <circle cx={x} cy={topY + 3.5 * rowH} r="5" fill="#94a3b8" />
                </g>
              );
            }
            return <circle key={`inlay-${f}`} cx={x} cy={midY} r="5" fill="#94a3b8" opacity="0.22" />;
          })}

          {/* Fret numbers */}
          {FRETS.map((f) => (
            <text
              key={`fnum-${f}`}
              x={fretCenterX(f)}
              y={height - 10}
              textAnchor="middle"
              fill={INLAY_FRETS.includes(f) ? '#cbd5e1' : '#64748b'}
              fontSize="10"
              fontFamily="JetBrains Mono, monospace"
              fontWeight={INLAY_FRETS.includes(f) ? '700' : '500'}
            >
              {f}
            </text>
          ))}

          {/* Guitar strings */}
          {STRINGS.map((strNum, idx) => (
            <g key={`str-${strNum}`}>
              <text
                x={padLeft - 20}
                y={stringY(idx)}
                dominantBaseline="central"
                textAnchor="middle"
                fill="#94a3b8"
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="700"
              >
                {STRING_LABELS[strNum]}
              </text>
              <line
                x1={nutX - 18}
                y1={stringY(idx)}
                x2={nutX + 15 * fretW}
                y2={stringY(idx)}
                stroke={strNum >= 4 ? '#475569' : '#334155'}
                strokeWidth={0.9 + (strNum - 1) * 0.28}
              />
            </g>
          ))}

          {/* Note dots */}
          {STRINGS.map((strNum, sIdx) =>
            FRETS.map((fret) => {
              const midi = fretToMidi(strNum, fret);
              const inScale = isNoteInScale(midi, activeKey, scaleFlavor);
              const role = getChordToneRole(midi, chordToAnalyze);
              const isCore = isCoreChordToneForChord(role, parsedChord.quality);
              const isSoundingNow = activeNoteSet.has(`${strNum}:${fret}`);
              if (!inScale && !isCore && !isSoundingNow) return null;

              const inBox =
                selectedBox === 'all' || (fret >= boxWindow.minFret && fret <= boxWindow.maxFret);
              const style = getRoleVisualStyle(role);
              const x = fretCenterX(fret);
              const y = stringY(sIdx);
              const label = labelMode === 'degree' ? role : midiToNoteName(midi, preferFlats);

              const r = compactStudio
                ? isSoundingNow
                  ? 8.5
                  : isCore
                  ? 7.5
                  : 6.2
                : isSoundingNow
                ? 12.5
                : isCore
                ? 10.5
                : 8.5;
              const opacity = isSoundingNow ? 1 : inBox ? (isCore ? 0.98 : 0.72) : 0.2;

              return (
                <g
                  key={`dot-${strNum}-${fret}`}
                  transform={`translate(${x}, ${y})`}
                  opacity={opacity}
                  onClick={() => onAuditionMidi(midi)}
                  style={{ cursor: 'pointer' }}
                >
                  {isSoundingNow && (
                    <circle r={compactStudio ? 12 : 17} fill="none" stroke="#fde68a" strokeWidth="2" opacity="0.85" />
                  )}
                  <circle
                    r={r}
                    fill={isCore ? style.fillHex : '#1e293b'}
                    stroke={isSoundingNow ? '#ffffff' : isCore ? style.strokeHex : '#64748b'}
                    strokeWidth={isSoundingNow ? 2 : isCore ? 1.3 : 1}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={compactStudio ? (label.length >= 2 ? '6.8' : '7.5') : label.length >= 2 ? '8.5' : '9.5'}
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="800"
                    fill={isCore ? '#0d1117' : '#e2e8f0'}
                  >
                    {label}
                  </text>
                </g>
              );
            })
          )}
        </svg>
      </div>
    </div>
  );
}
