import type {
  AllKey,
  ChordQuality,
  ChordToneRole,
  GuitarString,
  ParsedChord,
  PillarMeta,
  PracticeKey,
  ScaleFlavor,
} from '../types/guitar';

export const PRACTICE_KEYS: readonly PracticeKey[] = ['E', 'A', 'C', 'G', 'D'];

export const ALL_KEYS: readonly AllKey[] = [
  'C',
  'Db',
  'D',
  'Eb',
  'E',
  'F',
  'Gb',
  'G',
  'Ab',
  'A',
  'Bb',
  'B',
];

export const OPEN_STRING_MIDI: Record<GuitarString, number> = {
  1: 64, // High e (E4)
  2: 59, // B3
  3: 55, // G3
  4: 50, // D3
  5: 45, // A2
  6: 40, // Low E (E2)
};

export const STRING_LABELS: Record<GuitarString, string> = {
  1: 'e',
  2: 'B',
  3: 'G',
  4: 'D',
  5: 'A',
  6: 'E',
};

const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

const ROOT_TO_PC: Record<string, number> = {
  C: 0,
  'B#': 0,
  'C#': 1,
  Db: 1,
  D: 2,
  'D#': 3,
  Eb: 3,
  E: 4,
  Fb: 4,
  F: 5,
  'E#': 5,
  'F#': 6,
  Gb: 6,
  G: 7,
  'G#': 8,
  Ab: 8,
  A: 9,
  'A#': 10,
  Bb: 10,
  B: 11,
  Cb: 11,
};

export const PILLARS: PillarMeta[] = [
  {
    id: 'chord-tone-anchors',
    shortLabel: 'Anchors',
    title: 'Chord-Tone Anchors',
    description: 'Lock your ear and downbeats onto R, 3/b3, and 5 inside the 5 core guitar keys.',
    accentHex: '#10b981',
    codePrefix: 'CT',
  },
  {
    id: 'approaches-bends',
    shortLabel: 'Bends & Slides',
    title: 'Approaches & Bends',
    description: 'Make pentatonic lines sing using bends, slides, slurs, and blue-note pickups.',
    accentHex: '#f59e0b',
    codePrefix: 'AP',
  },
  {
    id: 'follow-changes',
    shortLabel: 'Changes',
    title: 'Follow the Changes',
    description: 'Outline I–IV–V and pop/rock changes smoothly with guide tones and relative shifts.',
    accentHex: '#38bdf8',
    codePrefix: 'CH',
  },
  {
    id: 'major-minor-hybrid',
    shortLabel: 'Hybrid',
    title: 'Major/Minor Hybrid',
    description: 'Blend sweet major 3rds & 6ths with gritty minor 3rds for authentic blues-rock phrasing.',
    accentHex: '#a78bfa',
    codePrefix: 'HY',
  },
  {
    id: 'horizontal-neck',
    shortLabel: 'Horizontal',
    title: 'Horizontal Neck',
    description: 'Escape box prison using the 80/20 Two-Box Unlock and diagonal slide bridges.',
    accentHex: '#fb7185',
    codePrefix: 'HN',
  },
  {
    id: 'phrasing-space',
    shortLabel: 'Phrasing',
    title: 'Phrasing & Space',
    description: 'Turn scale notes into melodies using motifs, triplets, anticipations, and silence.',
    accentHex: '#2dd4bf',
    codePrefix: 'PH',
  },
];

export function getPillarMeta(id: string): PillarMeta {
  return PILLARS.find((p) => p.id === id) ?? PILLARS[0];
}

export function keyToPitchClass(key: string): number {
  const pc = ROOT_TO_PC[key];
  if (pc === undefined) {
    throw new Error(`Unknown key name: ${key}`);
  }
  return pc;
}

export function shouldPreferFlatsForKey(key: string): boolean {
  return ['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Dm', 'Gm', 'Cm'].includes(key);
}

export function fretToMidi(stringNum: GuitarString, fret: number): number {
  return OPEN_STRING_MIDI[stringNum] + fret;
}

export function midiToNoteName(midi: number, preferFlats = false): string {
  const pc = ((Math.round(midi) % 12) + 12) % 12;
  return preferFlats ? FLAT_NAMES[pc] : SHARP_NAMES[pc];
}

export function parseChordSymbol(chord: string): ParsedChord {
  const trimmed = chord.trim();
  const match = /^([A-G][#b]?)(.*)$/.exec(trimmed);
  if (!match) {
    throw new Error(`Invalid chord symbol: "${chord}"`);
  }
  const [, rootName, suffixRaw] = match;
  const rootPitchClass = ROOT_TO_PC[rootName];
  if (rootPitchClass === undefined) {
    throw new Error(`Unknown chord root "${rootName}" in "${chord}"`);
  }

  const suffix = suffixRaw.trim();
  let quality: ChordQuality = 'maj';
  let coreIntervals = [0, 4, 7];

  if (suffix === '5') {
    quality = 'pow5';
    coreIntervals = [0, 7];
  } else if (suffix === 'maj7' || suffix === 'M7') {
    quality = 'maj7';
    coreIntervals = [0, 4, 7, 11];
  } else if (suffix === 'm7' || suffix === 'min7' || suffix === '-7') {
    quality = 'min7';
    coreIntervals = [0, 3, 7, 10];
  } else if (suffix === 'm' || suffix === 'min' || suffix === '-') {
    quality = 'min';
    coreIntervals = [0, 3, 7];
  } else if (suffix === '7') {
    quality = 'dom7';
    coreIntervals = [0, 4, 7, 10];
  } else if (suffix === '' || suffix === 'maj' || suffix === 'M') {
    quality = 'maj';
    coreIntervals = [0, 4, 7];
  } else {
    throw new Error(`Unsupported chord quality "${suffix}" in "${chord}"`);
  }

  return { symbol: trimmed, rootName, rootPitchClass, quality, coreIntervals };
}

const SEMITONE_TO_ROLE: Record<number, ChordToneRole> = {
  0: 'R',
  2: '2',
  3: 'b3',
  4: '3',
  5: '4',
  6: 'b5',
  7: '5',
  9: '6',
  10: 'b7',
  11: '7',
};

export function getChordToneRole(midiNote: number, chordSymbol: string): ChordToneRole {
  const parsed = parseChordSymbol(chordSymbol);
  const pc = ((Math.round(midiNote) % 12) + 12) % 12;
  const interval = (pc - parsed.rootPitchClass + 12) % 12;
  return SEMITONE_TO_ROLE[interval] ?? 'other';
}

export function isCoreChordToneForChord(
  role: ChordToneRole,
  quality: ChordQuality
): boolean {
  switch (quality) {
    case 'maj':
      return role === 'R' || role === '3' || role === '5';
    case 'min':
      return role === 'R' || role === 'b3' || role === '5';
    case 'dom7':
      return role === 'R' || role === '3' || role === '5' || role === 'b7';
    case 'min7':
      return role === 'R' || role === 'b3' || role === '5' || role === 'b7';
    case 'maj7':
      return role === 'R' || role === '3' || role === '5' || role === '7';
    case 'pow5':
      return role === 'R' || role === '5';
  }
}

export function getScaleIntervals(flavor: ScaleFlavor): number[] {
  switch (flavor) {
    case 'major':
      return [0, 2, 4, 7, 9];
    case 'minor':
      return [0, 3, 5, 7, 10];
    case 'hybrid':
      return [0, 2, 3, 4, 5, 7, 9, 10];
  }
}

export function getScalePitchClasses(key: string, flavor: ScaleFlavor): number[] {
  const rootPc = keyToPitchClass(key);
  return getScaleIntervals(flavor).map((semi) => (rootPc + semi) % 12);
}

export function isNoteInScale(midi: number, key: string, flavor: ScaleFlavor): boolean {
  const pc = ((Math.round(midi) % 12) + 12) % 12;
  return getScalePitchClasses(key, flavor).includes(pc);
}

export interface PentatonicBoxWindow {
  id: 'all' | 'two-box' | 'box1' | 'box2' | 'box3' | 'box4' | 'box5';
  label: string;
  shortLabel: string;
  minFret: number;
  maxFret: number;
}

/**
 * Returns practical fret windows (0..15) for the 5 standard pentatonic boxes
 * plus the Pareto 2-Box Zone (Box 1 + Box 2 combined).
 *
 * Box 1 anchor is the minor pentatonic root on string 6 (for minor/hybrid),
 * or the relative minor root (key - 3 semitones) for major pentatonic so
 * standard guitar CAGED shapes match every player's muscle memory.
 */
export function getPentatonicBoxWindows(
  key: string,
  flavor: ScaleFlavor
): PentatonicBoxWindow[] {
  const rootPc = keyToPitchClass(key);
  const minorRootPc = flavor === 'major' ? (rootPc + 9) % 12 : rootPc;
  // Open E (low string 6) has pc = 4
  let box1Start = (minorRootPc - 4 + 12) % 12;
  // Keep Box 1 in a comfortable lower-to-mid region on frets 0..11
  if (box1Start === 0 && flavor === 'major') {
    box1Start = 12;
  }

  // Standard minor pentatonic box offsets relative to Box 1 start fret
  const rawBoxes: { id: 'box1' | 'box2' | 'box3' | 'box4' | 'box5'; offset: number; span: number }[] = [
    { id: 'box1', offset: 0, span: 3 },
    { id: 'box2', offset: 2, span: 3 },
    { id: 'box3', offset: 4, span: 4 },
    { id: 'box4', offset: 7, span: 3 },
    { id: 'box5', offset: 9, span: 4 },
  ];

  const normalizeWindow = (start: number, span: number): [number, number] => {
    let s = start;
    while (s > 12) s -= 12;
    if (s + span > 15 && s >= 12) s -= 12;
    return [Math.max(0, s), Math.min(15, s + span)];
  };

  const boxes: PentatonicBoxWindow[] = rawBoxes.map((b, idx) => {
    const [minFret, maxFret] = normalizeWindow(box1Start + b.offset, b.span);
    return {
      id: b.id,
      label: `Box ${idx + 1} (${minFret}–${maxFret})`,
      shortLabel: `B${idx + 1}`,
      minFret,
      maxFret,
    };
  });

  const twoStart = boxes[0].minFret;
  const twoEnd = Math.min(15, Math.max(boxes[1].maxFret, twoStart + 5));

  return [
    {
      id: 'all',
      label: 'Full Neck (0–15)',
      shortLabel: 'All',
      minFret: 0,
      maxFret: 15,
    },
    {
      id: 'two-box',
      label: `Pareto 2-Box (${twoStart}–${twoEnd})`,
      shortLabel: '80/20',
      minFret: twoStart,
      maxFret: twoEnd,
    },
    ...boxes,
  ];
}

export interface RoleVisualStyle {
  label: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  fillHex: string;
  strokeHex: string;
  glowHex: string;
}

export function getRoleVisualStyle(role: ChordToneRole): RoleVisualStyle {
  switch (role) {
    case 'R':
      return {
        label: 'Root',
        bgClass: 'bg-amber-500/25',
        borderClass: 'border-amber-400',
        textClass: 'text-amber-200',
        fillHex: '#f59e0b',
        strokeHex: '#fde68a',
        glowHex: 'rgba(245, 158, 11, 0.55)',
      };
    case '3':
      return {
        label: 'Maj 3rd',
        bgClass: 'bg-emerald-500/25',
        borderClass: 'border-emerald-400',
        textClass: 'text-emerald-200',
        fillHex: '#10b981',
        strokeHex: '#a7f3d0',
        glowHex: 'rgba(16, 185, 129, 0.55)',
      };
    case 'b3':
      return {
        label: 'Min 3rd',
        bgClass: 'bg-teal-500/25',
        borderClass: 'border-teal-400',
        textClass: 'text-teal-200',
        fillHex: '#14b8a6',
        strokeHex: '#99f6e4',
        glowHex: 'rgba(20, 184, 166, 0.55)',
      };
    case '5':
      return {
        label: '5th',
        bgClass: 'bg-sky-500/25',
        borderClass: 'border-sky-400',
        textClass: 'text-sky-200',
        fillHex: '#38bdf8',
        strokeHex: '#bae6fd',
        glowHex: 'rgba(56, 189, 248, 0.5)',
      };
    case 'b7':
      return {
        label: 'b7th',
        bgClass: 'bg-violet-500/25',
        borderClass: 'border-violet-400',
        textClass: 'text-violet-200',
        fillHex: '#a78bfa',
        strokeHex: '#ddd6fe',
        glowHex: 'rgba(167, 139, 250, 0.55)',
      };
    case '7':
      return {
        label: 'Maj 7th',
        bgClass: 'bg-fuchsia-500/20',
        borderClass: 'border-fuchsia-400/80',
        textClass: 'text-fuchsia-200',
        fillHex: '#e879f9',
        strokeHex: '#f5d0fe',
        glowHex: 'rgba(232, 121, 249, 0.45)',
      };
    case '6':
      return {
        label: '6th',
        bgClass: 'bg-indigo-500/20',
        borderClass: 'border-indigo-400/70',
        textClass: 'text-indigo-200',
        fillHex: '#818cf8',
        strokeHex: '#c7d2fe',
        glowHex: 'rgba(129, 140, 248, 0.4)',
      };
    case 'b5':
      return {
        label: 'Blue b5',
        bgClass: 'bg-rose-500/20',
        borderClass: 'border-rose-400/80',
        textClass: 'text-rose-200',
        fillHex: '#fb7185',
        strokeHex: '#fecdd3',
        glowHex: 'rgba(251, 113, 133, 0.45)',
      };
    default:
      return {
        label: role === 'other' ? '' : role,
        bgClass: 'bg-slate-700/40',
        borderClass: 'border-slate-500/60',
        textClass: 'text-slate-200',
        fillHex: '#475569',
        strokeHex: '#94a3b8',
        glowHex: 'rgba(148, 163, 184, 0.25)',
      };
  }
}

export interface IntervalEarGuideItem {
  role: ChordToneRole;
  name: string;
  semitones: number;
  stability: 'Home' | 'Target' | 'Color' | 'Tension';
  feel: string;
  listenFor: string;
}

export const INTERVAL_EAR_GUIDE: IntervalEarGuideItem[] = [
  {
    role: 'R',
    name: 'Root (1)',
    semitones: 0,
    stability: 'Home',
    feel: 'Complete gravity & zero tension',
    listenFor:
      'Hear the pitch lock invisibly into the drone with zero wobble — that is "home." Great for ending phrases, but overusing it on beat 1 sounds predictable.',
  },
  {
    role: '3',
    name: 'Major 3rd',
    semitones: 4,
    stability: 'Target',
    feel: 'Warm, sunlit, gospel-sweet lift',
    listenFor:
      'The highest-ROI note in major lead guitar. Listen for the bright, singing warmth blooming right inside the drone — instantly tells the listener the chord is major.',
  },
  {
    role: 'b3',
    name: 'Minor 3rd',
    semitones: 3,
    stability: 'Target',
    feel: 'Soulful, vocal, bluesy grit',
    listenFor:
      'Against a minor chord it feels like velvet sadness; against a major/dominant drone it creates that electric "rub" — try curling it slightly sharp toward the major 3rd.',
  },
  {
    role: '5',
    name: 'Perfect 5th',
    semitones: 7,
    stability: 'Target',
    feel: 'Hollow, wide, resonant open strength',
    listenFor:
      'Blends almost like an overtone of the root. Use it as your sturdy bridge note when pivoting between the I, IV, and V chords.',
  },
  {
    role: 'b7',
    name: 'Flat 7th',
    semitones: 10,
    stability: 'Target',
    feel: 'Smoky blues pull & forward motion',
    listenFor:
      'Notice the gentle leaning pull down toward the 6th or up toward the Root. On dominant 7th chords this and the 3rd are the exact notes that announce every chord change.',
  },
  {
    role: '6',
    name: 'Major 6th',
    semitones: 9,
    stability: 'Color',
    feel: 'Nostalgic, country-rock & Allman lift',
    listenFor:
      'Sounds sparkling and joyful over a major drone, longing to float up through the b7 or settle down to the 5th.',
  },
  {
    role: '2',
    name: 'Major 2nd',
    semitones: 2,
    stability: 'Color',
    feel: 'Open suspension wanting to rise to 3rd',
    listenFor:
      'Listen for the forward lean just a whole step above Root — sliding or bending it into the 3rd is the #1 instant "melodic guitarist" move.',
  },
  {
    role: '4',
    name: 'Perfect 4th',
    semitones: 5,
    stability: 'Tension',
    feel: 'Unsettled pull right between b3 and 5',
    listenFor:
      'Feels suspended in mid-air over major chords. Bending it a whole step up to the 5th creates a massive tension-and-release cry.',
  },
  {
    role: 'b5',
    name: 'Blue Note (b5)',
    semitones: 6,
    stability: 'Tension',
    feel: 'Sharp crunch that snaps into the 5th or 4th',
    listenFor:
      'Treat it as a fleeting spice, not a chair to sit on. Listen to the buzzing dissonance snap into instant relief when you slide up to the 5th.',
  },
];

export const SCALE_FLAVOR_LABELS: Record<ScaleFlavor, string> = {
  major: 'Major Pentatonic',
  minor: 'Minor Pentatonic',
  hybrid: 'Major/Minor Hybrid',
};
