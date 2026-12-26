import { useState } from 'react';
import { Ear, Sparkles, Volume2 } from 'lucide-react';
import type { AllKey, ChordToneRole } from '../types/guitar';
import {
  getRoleVisualStyle,
  INTERVAL_EAR_GUIDE,
  keyToPitchClass,
  type IntervalEarGuideItem,
} from '../music/theory';

interface EarCoachCardProps {
  activeKey: AllKey;
  stageListenFor?: string;
  coachingTip?: string;
  improvPrompt?: string;
  paretoWhy?: string;
  onAuditionMidi: (midi: number) => void;
  title?: string;
}

export function EarCoachCard({
  activeKey,
  stageListenFor,
  coachingTip,
  improvPrompt,
  paretoWhy,
  onAuditionMidi,
  title = 'What to Listen For',
}: EarCoachCardProps) {
  const [selectedRole, setSelectedRole] = useState<ChordToneRole>('3');
  const selectedGuide: IntervalEarGuideItem =
    INTERVAL_EAR_GUIDE.find((g) => g.role === selectedRole) ?? INTERVAL_EAR_GUIDE[1];

  const handleAuditionInterval = (item: IntervalEarGuideItem) => {
    setSelectedRole(item.role);
    const rootPc = keyToPitchClass(activeKey);
    // Warm guitar mid-register root (A3 = 57, E3 = 52, C4 = 60, D4 = 62, G3 = 55)
    let rootMidi = 52 + ((rootPc - 4 + 12) % 12);
    if (rootMidi > 62) rootMidi -= 12;
    onAuditionMidi(rootMidi + item.semitones);
  };

  const selectedStyle = getRoleVisualStyle(selectedGuide.role);

  return (
    <div className="rounded-2xl border border-[#243044] bg-[#131922] p-4 shadow-xl">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
            <Ear className="h-4 w-4" />
          </div>
          <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-slate-200">
            {title}
          </h3>
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          Click any interval to hear it over <strong className="text-sky-300">{activeKey}</strong>
        </span>
      </div>

      {/* Stage / Routine Ear Cue */}
      {stageListenFor && (
        <div className="mb-3 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3">
          <p className="text-sm leading-relaxed text-emerald-50">{stageListenFor}</p>
          {coachingTip && (
            <p className="mt-1.5 text-xs text-slate-300">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
                Coach:{' '}
              </span>
              {coachingTip}
            </p>
          )}
        </div>
      )}

      {/* Optional Pareto Why & Improv Prompt */}
      {(paretoWhy || improvPrompt) && (
        <div className="mb-3 grid gap-2 sm:grid-cols-2">
          {paretoWhy && (
            <div className="rounded-xl border border-[#243044] bg-[#0f141c] p-2.5">
              <div className="mb-1 inline-flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-amber-300">
                <Sparkles className="h-3 w-3" />
                80/20 Pareto Why
              </div>
              <p className="text-xs leading-relaxed text-slate-300">{paretoWhy}</p>
            </div>
          )}
          {improvPrompt && (
            <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 p-2.5">
              <div className="mb-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-sky-300">
                Drone Improv Prompt
              </div>
              <p className="text-xs leading-relaxed text-sky-100">{improvPrompt}</p>
            </div>
          )}
        </div>
      )}

      {/* Interactive Interval Audition Strip */}
      <div className="border-t border-[#202a3b] pt-3">
        <div className="flex flex-wrap gap-1.5">
          {INTERVAL_EAR_GUIDE.map((item) => {
            const st = getRoleVisualStyle(item.role);
            const active = selectedGuide.role === item.role;
            return (
              <button
                key={item.role}
                type="button"
                onClick={() => handleAuditionInterval(item)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-xs font-bold transition ${
                  active
                    ? `${st.bgClass} ${st.borderClass} ${st.textClass} scale-[1.03] shadow-lg`
                    : 'border-[#263246] bg-[#0f141c] text-slate-300 hover:border-slate-500 hover:text-white'
                }`}
              >
                <Volume2 className="h-3 w-3 opacity-75" />
                <span>{item.role}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Interval Explanation */}
        <div className="mt-2.5 flex flex-wrap items-start justify-between gap-2 rounded-xl border border-[#243044] bg-[#0d1117] px-3 py-2.5">
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${selectedStyle.bgClass} ${selectedStyle.borderClass} ${selectedStyle.textClass}`}
              >
                {selectedGuide.name}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {selectedGuide.stability} · {selectedGuide.feel}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {selectedGuide.listenFor}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
