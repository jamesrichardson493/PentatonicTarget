export type PracticeKey = 'E' | 'A' | 'C' | 'G' | 'D';

export type AllKey =
  | 'C'
  | 'Db'
  | 'D'
  | 'Eb'
  | 'E'
  | 'F'
  | 'Gb'
  | 'G'
  | 'Ab'
  | 'A'
  | 'Bb'
  | 'B';

export type ScaleFlavor = 'major' | 'minor' | 'hybrid';

export type GuitarString = 1 | 2 | 3 | 4 | 5 | 6; // 1 = high e, 6 = low E

export type ChordQuality = 'maj' | 'min' | 'dom7' | 'min7' | 'maj7' | 'pow5';

export type ChordToneRole =
  | 'R'
  | '3'
  | 'b3'
  | '5'
  | 'b7'
  | '7'
  | '6'
  | '2'
  | '4'
  | 'b5'
  | 'other';

export type LeadTechnique =
  | 'hammer'
  | 'pull'
  | 'slide-up'
  | 'slide-down'
  | 'bend'
  | 'half-bend'
  | 'micro-bend'
  | 'vibrato'
  | 'ghost';

export interface TabNote {
  string: GuitarString;
  fret: number;
  midi: number;
  soundingMidi: number;
  bendSemitones?: 0.5 | 1 | 2;
  technique?: LeadTechnique;
  isTarget?: boolean;
  role: ChordToneRole;
  noteName: string;
  targetNoteName: string;
  isCoreChordTone: boolean;
}

export interface TabStep {
  kind: 'note' | 'rest' | 'hold';
  notes: TabNote[];
  durationSlots: number;
  pick?: 'D' | 'U';
  accent?: boolean;
  callout?: string;
}

export interface LeadMeasure {
  chord: string;
  positionLabel: string;
  stepsPerBeat: 2 | 3 | 4;
  steps: TabStep[];
}

export interface RoutineStage {
  stageNumber: 1 | 2 | 3 | 4;
  title: string;
  focusTag: string;
  durationSec: number;
  targetBpm: number;
  listenFor: string;
  coachingTip: string;
  improvPrompt?: string;
  measures: LeadMeasure[];
}

export type PillarId =
  | 'chord-tone-anchors'
  | 'approaches-bends'
  | 'follow-changes'
  | 'major-minor-hybrid'
  | 'horizontal-neck'
  | 'phrasing-space';

export interface PillarMeta {
  id: PillarId;
  shortLabel: string;
  title: string;
  description: string;
  accentHex: string;
  codePrefix: string;
}

export interface LeadRoutine {
  id: string;
  code: string;
  title: string;
  pillar: PillarId;
  key: PracticeKey;
  scaleFlavor: ScaleFlavor;
  progressionSummary: string;
  cagedBoxes: string;
  difficulty: 1 | 2 | 3;
  paretoWhy: string;
  listenForSummary: string;
  swingDefault?: number;
  stages: [RoutineStage, RoutineStage, RoutineStage, RoutineStage];
}

export type MetronomeSound =
  | 'woodblock'
  | 'studio-click'
  | 'rim-hat'
  | 'blues-shuffle'
  | 'muted';

export type SubdivisionMode = 'quarter' | 'eighth' | 'triplet' | 'sixteenth';

export interface AutoRampConfig {
  enabled: boolean;
  bpmStep: 2 | 4;
  everyBars: 4 | 8;
}

export type DroneTimbre =
  | 'tanpura'
  | 'power5'
  | 'major'
  | 'minor'
  | 'dom7'
  | 'follow-chords';

export type DroneRegister = 'low' | 'mid' | 'full';

export interface DroneConfig {
  key: AllKey;
  timbre: DroneTimbre;
  register: DroneRegister;
  warmthHz: number; // 300..3200
  volume: number; // 0..1
}

export interface ParsedChord {
  symbol: string;
  rootName: string;
  rootPitchClass: number; // 0 = C .. 11 = B
  quality: ChordQuality;
  coreIntervals: number[];
}

export interface SingleLesson {
  id: string; // Stable stage ID, e.g. 'CT-01-S1'
  lessonNumber: number; // 1..96 sequential curriculum order
  moduleId: string; // Parent code, e.g. 'CT-01'
  moduleKeyId: string; // Parent routine.id, e.g. 'ct-01'
  moduleTitle: string;
  moduleSubtitle: string; // progressionSummary
  partNumber: 1 | 2 | 3 | 4;
  pillar: PillarId;
  key: PracticeKey;
  scaleFlavor: ScaleFlavor;
  progressionSummary: string;
  cagedBoxes: string;
  difficulty: 1 | 2 | 3;
  title: string;
  targetBpm: number;
  recommendedDurationSec: number;
  swingDefault?: number;
  focusTag: string;
  listenFor: string;
  coachingTip: string;
  improvPrompt?: string;
  paretoWhy: string;
  measures: LeadMeasure[];
}

export interface PracticeSessionRecord {
  id: string;
  lessonId: string;
  dateIso: string; // YYYY-MM-DD local
  timestamp: number;
  durationSec: number;
  maxBpm: number;
  completedFull: boolean;
}

export interface ProgressState {
  version: 1;
  personalBests: Record<string, number>; // Keyed by lesson.id
  completedLessonIds: string[]; // Check-off source of truth
  favoriteLessonIds: string[];
  totalPracticeSec: number;
  sessions: PracticeSessionRecord[];
  streakDays: number;
  lastPracticeDate: string | null; // YYYY-MM-DD local
}
