import type { GuitarString, LeadMeasure, LeadTechnique, TabNote, TabStep } from '../types/guitar';
import {
  fretToMidi,
  getChordToneRole,
  isCoreChordToneForChord,
  midiToNoteName,
  parseChordSymbol,
  shouldPreferFlatsForKey,
} from '../music/theory';

/**
 * Compact Lead Guitar Tab DSL:
 * Space-separated tokens totaling exactly `4 * stepsPerBeat` slots:
 *   `.`           = rest
 *   `-`           = hold / sustain the previous note (increments its durationSlots)
 *   `s<1-6>:<f>`  = fretted note (join simultaneous notes with `+`, e.g. `s3:7+s2:8`)
 *
 * Optional suffixes on each note token (or at the end of a double-stop group):
 *   `*`  = explicitly marked Target Chord Tone (must resolve to a core chord tone!)
 *   `qb` = quarter-step blues curl (+0.5 semitones)
 *   `hb` = half-step bend (+1 semitone)
 *   `b`  = full-step bend (+2 semitones)
 *   `/`  = slide up into note
 *   `\`  = slide down into note
 *   `H`  = hammer-on (legato, no pick mark)
 *   `P`  = pull-off (legato, no pick mark)
 *   `~`  = vibrato
 *   `>`  = accent
 */
function parseNoteUnit(
  unit: string,
  chord: string,
  preferFlats: boolean
): { note: TabNote; hasAccent: boolean; isLegato: boolean } {
  let rest = unit.trim();
  let isTarget = false;
  let hasAccent = false;
  let bendSemitones: 0.5 | 1 | 2 | undefined;
  let technique: LeadTechnique | undefined;

  if (rest.includes('>')) {
    hasAccent = true;
    rest = rest.replace(/>/g, '');
  }
  if (rest.includes('*')) {
    isTarget = true;
    rest = rest.replace(/\*/g, '');
  }
  if (rest.includes('~')) {
    technique = 'vibrato';
    rest = rest.replace(/~/g, '');
  }
  if (rest.includes('qb')) {
    bendSemitones = 0.5;
    technique = 'micro-bend';
    rest = rest.replace(/qb/g, '');
  } else if (rest.includes('hb')) {
    bendSemitones = 1;
    technique = 'half-bend';
    rest = rest.replace(/hb/g, '');
  } else if (rest.includes('b')) {
    bendSemitones = 2;
    technique = 'bend';
    rest = rest.replace(/b/g, '');
  }
  if (rest.includes('/')) {
    technique = 'slide-up';
    rest = rest.replace(/\//g, '');
  } else if (rest.includes('\\')) {
    technique = 'slide-down';
    rest = rest.replace(/\\/g, '');
  }
  if (rest.includes('H')) {
    technique = 'hammer';
    rest = rest.replace(/H/g, '');
  } else if (rest.includes('P')) {
    technique = 'pull';
    rest = rest.replace(/P/g, '');
  }

  const match = /^s([1-6]):(\d{1,2})$/.exec(rest);
  if (!match) {
    throw new Error(`Invalid tab note token "${unit}" in chord "${chord}"`);
  }

  const stringNum = Number(match[1]) as GuitarString;
  const fret = Number(match[2]);
  if (fret < 0 || fret > 20) {
    throw new Error(`Fret out of range (${fret}) in token "${unit}"`);
  }

  const midi = fretToMidi(stringNum, fret);
  // For quarter-step blues curl (0.5), sounding target for chord-tone checking is floor(midi)
  const soundingOffset =
    bendSemitones === 2 ? 2 : bendSemitones === 1 ? 1 : 0;
  const soundingMidi = midi + soundingOffset;

  const parsed = parseChordSymbol(chord);
  const role = getChordToneRole(soundingMidi, chord);
  const isCoreChordTone = isCoreChordToneForChord(role, parsed.quality);
  const isLegato = technique === 'hammer' || technique === 'pull';

  return {
    note: {
      string: stringNum,
      fret,
      midi,
      soundingMidi,
      bendSemitones,
      technique,
      isTarget,
      role,
      noteName: midiToNoteName(midi, preferFlats),
      targetNoteName: midiToNoteName(soundingMidi, preferFlats),
      isCoreChordTone,
    },
    hasAccent,
    isLegato,
  };
}

export function buildLeadMeasure(
  chord: string,
  positionLabel: string,
  stepsPerBeat: 2 | 3 | 4,
  pattern: string,
  callouts?: Record<number, string>
): LeadMeasure {
  const expectedSlots = 4 * stepsPerBeat;
  const tokens = pattern.trim().split(/\s+/).filter(Boolean);

  if (tokens.length !== expectedSlots) {
    throw new Error(
      `Expected ${expectedSlots} slots (${stepsPerBeat}/beat) for "${chord}" [${positionLabel}], got ${tokens.length}: "${pattern}"`
    );
  }

  const preferFlats = shouldPreferFlatsForKey(chord);
  const steps: TabStep[] = [];
  let lastNoteIndex = -1;
  let pickToggle = 0;

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i];
    const callout = callouts?.[i];

    if (tok === '.') {
      steps.push({ kind: 'rest', notes: [], durationSlots: 1, callout });
      continue;
    }

    if (tok === '-') {
      steps.push({ kind: 'hold', notes: [], durationSlots: 1, callout });
      if (lastNoteIndex >= 0) {
        steps[lastNoteIndex].durationSlots += 1;
      }
      continue;
    }

    const parts = tok.split('+');
    const parsedUnits = parts.map((p) => parseNoteUnit(p, chord, preferFlats));
    const notes = parsedUnits.map((u) => u.note);
    const hasAccent = parsedUnits.some((u) => u.hasAccent);
    const isLegato = parsedUnits.every((u) => u.isLegato);
    const isBeatStart = i % stepsPerBeat === 0;

    let pick: 'D' | 'U' | undefined;
    if (!isLegato) {
      if (isBeatStart) {
        pick = 'D';
        pickToggle = 1;
      } else {
        pick = pickToggle % 2 === 0 ? 'D' : 'U';
        pickToggle++;
      }
    }

    steps.push({
      kind: 'note',
      notes,
      durationSlots: 1,
      pick,
      accent: hasAccent || undefined,
      callout,
    });
    lastNoteIndex = i;
  }

  return {
    chord,
    positionLabel,
    stepsPerBeat,
    steps,
  };
}
