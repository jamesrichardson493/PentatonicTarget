import type { LeadRoutine } from '../../types/guitar';
import { buildLeadMeasure } from '../tabBuilder';

/**
 * Pillar 5: Horizontal Neck (HN-01 .. HN-04)
 * Focus: Escape single-box rut with the 80/20 Two-Box Unlock and diagonal slide highways.
 */
export const PILLAR5_HORIZONTAL: LeadRoutine[] = [
  {
    id: 'hn-01',
    code: 'HN-01',
    title: 'The 3-Octave A Minor Highway',
    pillar: 'horizontal-neck',
    key: 'A',
    scaleFlavor: 'minor',
    progressionSummary: 'Am → Dm → Am → Em',
    cagedBoxes: 'Pos 5 → 1 → 2 (3–10)',
    difficulty: 2,
    paretoWhy:
      'Learning one diagonal slide path across frets 3→10 unlocks 80% of the entire neck in a single evening — far faster than memorizing 5 isolated boxes!',
    listenForSummary:
      'Track the three glowing A roots (E:5 → D:7 → B:10) as your ear hears the melody soar upward through three octaves.',
    stages: [
      {
        stageNumber: 1,
        title: 'Find the 3 Root Landmarks',
        focusTag: 'Diagonal Anchors',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play the three A roots rising one octave at a time — hear how identical pitch height gives instant visual confidence.',
        coachingTip:
          'Slide smoothly with your ring finger between positions instead of picking up your whole hand.',
        measures: [
          buildLeadMeasure('Am', 'Frets 3–10', 2, 's6:5*~ - - - s4:7*~ - - -', { 0: 'Low A', 4: 'Mid A' }),
          buildLeadMeasure('Dm', 'Frets 3–10', 2, 's3:7*~ - - - s2:10* - - -', { 0: 'R (D)', 4: '5 (A)' }),
          buildLeadMeasure('Am', 'Frets 3–10', 2, 's2:10*~ - - - s1:8*~ - - -', { 0: 'High A', 4: 'b3 (C)' }),
          buildLeadMeasure('Em', 'Frets 3–10', 2, 's1:7*~ - - - s2:8*~ - - -', { 0: '5 (B)', 4: 'b3 (G)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'The 2-3 Slide Bridge',
        focusTag: 'Classic Highway',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear the unbroken singing glide as the slide carries you right into the next chord tone.',
        coachingTip:
          'Remember the classic pattern: 2 notes per string, slide up with ring finger on A, G, and B strings!',
        measures: [
          buildLeadMeasure('Am', 'Pos 5→1→2', 2, 's6:3 s6:5* s5:5 s5:7/* s4:5 s4:7* - .', { 1: 'R (A)', 3: '5 (E)', 5: 'R (A)' }),
          buildLeadMeasure('Dm', 'Pos 1→2', 2, 's4:7* s3:5 s3:7* s3:9/ s2:8 s2:10* - .', { 2: 'R (D)', 5: '5 (A)' }),
          buildLeadMeasure('Am', 'Pos 2→1', 2, 's2:10* s1:8* s1:10 s1:8* s2:10* s3:9 - .', { 0: 'R (A)', 1: 'b3 (C)' }),
          buildLeadMeasure('Em', 'Pos 2→1', 2, 's1:7*~ - s2:8* s3:9* s4:9*~ - . .', { 0: '5 (B)', 2: 'b3 (G)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Full Diagonal Solo Line',
        focusTag: 'Cross-Neck Flight',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Notice how gliding sideways sounds far more vocal and cinematic than marching straight up and down a box.',
        coachingTip:
          'Look ahead to your target fret one beat before your finger slides to it.',
        measures: [
          buildLeadMeasure('Am', 'Frets 3–10', 2, 's5:5 s5:7/* s4:5 s4:7* s3:7 s3:9/* s2:8 -', { 1: '5 (E)', 3: 'R (A)', 6: '5 (E)' }),
          buildLeadMeasure('Dm', 'Frets 5–10', 2, 's2:10* s2:6* s3:7* s4:7* - s3:7* s2:10* -', { 0: '5 (A)', 1: 'b3 (F)', 2: 'R (D)' }),
          buildLeadMeasure('Am', 'Frets 5–10', 2, 's1:8* s1:10 s2:10* s3:9* s4:7* s3:9* - .', { 0: 'b3 (C)', 2: 'R (A)' }),
          buildLeadMeasure('Em', 'Frets 5–10', 2, 's2:8* s1:7*~ - s2:8* s3:7 s4:9*~ - .', { 1: '5 (B)', 5: '5 (B)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'High-Speed Slide & Improv',
        focusTag: 'Fearless Neck',
        durationSec: 150,
        targetBpm: 108,
        listenFor:
          'Feel the effortless sweep from low E string fret 5 to high e string fret 12 — total neck freedom!',
        coachingTip:
          'Play gently with minimal finger pressure during every slide.',
        improvPrompt:
          'Drone A Minor Triad. Start at fret 5 (Box 1) and slide horizontally up into fret 8–10 (Box 2) landing on A (B:10) or C (e:8).',
        measures: [
          buildLeadMeasure('Am', 'Frets 5–12', 2, 's4:7* s3:5* s3:7 s3:9/* s2:8 s2:10* - .', { 0: 'R (A)', 3: '5 (E)', 5: 'R (A)' }),
          buildLeadMeasure('Dm', 'Frets 5–12', 2, 's1:10* s2:10* s3:10* s3:7* s4:7* - . .', { 0: 'R (D)', 2: 'b3 (F)' }),
          buildLeadMeasure('Am', 'Frets 5–12', 2, 's1:8* s1:12* s2:10* s3:9* s4:7*~ - . .', { 1: '5 (E)', 2: 'R (A)' }),
          buildLeadMeasure('Em', 'Frets 5–12', 2, 's1:12* s2:12* s1:10 s1:7* s2:8* s4:9*~ - .', { 0: 'R (E)', 1: '5 (B)' }),
        ],
      },
    ],
  },
  {
    id: 'hn-02',
    code: 'HN-02',
    title: 'Horizontal Triad Runs in E Minor',
    pillar: 'horizontal-neck',
    key: 'E',
    scaleFlavor: 'minor',
    progressionSummary: 'Em → D → C → Em',
    cagedBoxes: 'Boxes 1→3 (0–9)',
    difficulty: 2,
    paretoWhy:
      'Following a chord progression sideways along just the G and B strings builds instant melodic ears — no box dependency allowed!',
    listenForSummary:
      'Hear the descending bass gravity (Em → D → C) echoed right in the singing melody floating up and down the middle strings.',
    stages: [
      {
        stageNumber: 1,
        title: 'Two-String Anchor Track',
        focusTag: 'G & B String Only',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play every target chord tone on just the G and B strings — hear how clearly the progression emerges!',
        coachingTip:
          'Keep your eye glancing softly one fret position ahead.',
        measures: [
          buildLeadMeasure('Em', 'G & B Strings', 2, 's3:9*~ - - - s2:8*~ - - -', { 0: 'R (E)', 4: 'b3 (G)' }),
          buildLeadMeasure('D', 'G & B Strings', 2, 's3:7*~ - - - s2:7*~ - - -', { 0: 'R (D)', 4: '3 (F#)' }),
          buildLeadMeasure('C', 'G & B Strings', 2, 's3:5*~ - - - s2:5*~ - - -', { 0: 'R (C)', 4: '3 (E)' }),
          buildLeadMeasure('Em', 'G & B Strings', 2, 's3:4*~ - - - s2:5*~ - - -', { 0: '5 (B)', 4: 'R (E)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Descending Anthem Slides',
        focusTag: 'Single-Line Arc',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear the soaring melancholy of the parallel slide stepping down fret 9 → 7 → 5 → 4.',
        coachingTip:
          'Give each target note a gentle downward shimmer of vibrato.',
        measures: [
          buildLeadMeasure('Em', 'Frets 4–10', 2, 's3:9*~ - s2:8* s2:10 s2:8* s3:9* - .', { 0: 'R (E)', 2: 'b3 (G)' }),
          buildLeadMeasure('D', 'Frets 4–10', 2, 's3:7*~ - s2:7* s2:10* s2:7* s3:7* - .', { 0: 'R (D)', 2: '3 (F#)' }),
          buildLeadMeasure('C', 'Frets 4–10', 2, 's3:5*~ - s2:5* s2:8* s2:5* s3:5* - .', { 0: 'R (C)', 2: '3 (E)' }),
          buildLeadMeasure('Em', 'Frets 4–10', 2, 's3:4*~ - s2:5* s2:8* s3:9*~ - . .', { 0: '5 (B)', 4: 'R (E)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Gilmour Horizontal Climb',
        focusTag: 'Soaring Lead',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Feel how staying linear lets your phrasing breathe like a slide guitarist even without a glass slide.',
        coachingTip:
          'Lift your finger slightly on the rests so every phrase starts crisp and fresh.',
        measures: [
          buildLeadMeasure('Em', 'Frets 3–12', 2, 's3:4* s3:7 s3:9/* s2:8* s2:12* s2:8* - .', { 2: 'R (E)', 4: '5 (B)' }),
          buildLeadMeasure('D', 'Frets 3–12', 2, 's2:10* s2:7* s3:7* s4:7* s3:7* s2:7* - .', { 0: 'R (D)', 1: '3 (F#)' }),
          buildLeadMeasure('C', 'Frets 3–12', 2, 's2:8* s2:5* s3:5* s4:5* s3:5* s2:5* - .', { 0: '5 (G)', 1: '3 (E)' }),
          buildLeadMeasure('Em', 'Frets 3–12', 2, 's3:4* s2:5* s1:7* s1:12*~ - . . .', { 0: '5 (B)', 3: 'R (E)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Octave Leap & Drone Improv',
        focusTag: 'Wide Intervals',
        durationSec: 150,
        targetBpm: 104,
        listenFor:
          'Listen to how a single octave slide sounds ten times more dramatic than playing 12 fast scale notes.',
        coachingTip:
          'Land softly at fret 12 and bloom the vibrato slowly.',
        improvPrompt:
          'Drone E Minor Triad. Play an entire 4-bar solo ONLY on the G string — force your ear to track E (9), G (12), B (4), and D (7)!',
        measures: [
          buildLeadMeasure('Em', 'G & e Strings', 2, 's3:9* s2:8* s1:12*~ - s1:10 s1:7* - .', { 2: 'R (E)', 5: '5 (B)' }),
          buildLeadMeasure('D', 'G & e Strings', 2, 's1:10*~ - s2:10* s3:7* s4:7* s3:7* - .', { 0: 'R (D)', 3: 'R (D)' }),
          buildLeadMeasure('C', 'G & e Strings', 2, 's1:8*~ - s2:8* s3:5* s4:5* s3:5* - .', { 0: 'R (C)', 3: 'R (C)' }),
          buildLeadMeasure('Em', 'G & e Strings', 2, 's1:7* s2:8* s3:9*~ - - - . .', { 0: '5 (B)', 2: 'R (E)' }),
        ],
      },
    ],
  },
  {
    id: 'hn-03',
    code: 'HN-03',
    title: 'The 80/20 Two-Box Unlock in C',
    pillar: 'horizontal-neck',
    key: 'C',
    scaleFlavor: 'major',
    progressionSummary: 'C → F → G → C',
    cagedBoxes: 'Box 1 + Box 2 (5–10)',
    difficulty: 2,
    paretoWhy:
      '80% of legendary guitar solos live inside just TWO adjacent pentatonic boxes: Box 1 + Box 2 (the "House of Blues" extension). Master this bridge in C and every major key opens up.',
    listenForSummary:
      'Hear the crisp jump in register when sliding from Box 1 (frets 5–8) right into Box 2’s sweet E/G/C triad top (frets 8–10).',
    stages: [
      {
        stageNumber: 1,
        title: 'The Bridge Fret Landmark',
        focusTag: 'Box 1 ↔ Box 2',
        durationSec: 120,
        targetBpm: 74,
        listenFor:
          'Notice how sliding D→E (B:5) and G→A (G:9?) — or cleanly shifting 7→9 on the G string — bridges both boxes instantaneously.',
        coachingTip:
          'Slide with your ring finger on the G string (fret 7 → 9) and your index finger lands naturally on fret 8!',
        measures: [
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's3:5* s3:7 s3:9/* - s2:8*~ - . .', { 2: 'Bridge→E (3)', 4: '5 (G)' }),
          buildLeadMeasure('F', 'Box 1+2 (5–10)', 2, 's2:6* s2:8 s2:10/* - s1:8*~ - . .', { 2: 'Bridge→A (3)', 4: '5 (C)' }),
          buildLeadMeasure('G', 'Box 1+2 (5–10)', 2, 's2:8* s2:10 s2:12/* - s1:10*~ - . .', { 2: 'Bridge→B (3)', 4: '5 (D)' }),
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's1:8*~ - s2:8* s3:9* s4:10*~ - . .', { 0: 'R (C)', 2: '3 (E)', 3: 'R (C)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Two-Box Return Slides',
        focusTag: 'Up & Back Down',
        durationSec: 150,
        targetBpm: 86,
        listenFor:
          'Notice how effortless returning to Box 1 feels when you slide down G-string fret 9 → 7 → 5.',
        coachingTip:
          'Keep your shoulder relaxed while crossing the 5-fret span.',
        measures: [
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's3:5* s3:7 s3:9/* s2:8* s1:8* s2:8* s3:9* -', { 2: '3 (E)', 4: 'R (C)' }),
          buildLeadMeasure('F', 'Box 1+2 (5–10)', 2, 's1:8* s2:10* s3:10* s2:10* s1:8* s2:6* - .', { 0: '5 (C)', 1: '3 (A)', 2: 'R (F)' }),
          buildLeadMeasure('G', 'Box 1+2 (5–10)', 2, 's1:10* s2:12* s3:12* s2:12* s1:10* s2:8* - .', { 0: '5 (D)', 1: '3 (B)', 2: 'R (G)' }),
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's1:8* s2:8* s3:9* s3:7 s3:5*~ - . .', { 2: '3 (E)', 4: 'R (C)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Classic Soulful 2-Box Line',
        focusTag: 'Seamless Highway',
        durationSec: 180,
        targetBpm: 96,
        listenFor:
          'Hear the line effortlessly paint C, F, and G while spanning almost a full octave of sweet major pentatonic tone.',
        coachingTip:
          'Let the beat-1 downbeats pop slightly warmer than the passing slides.',
        measures: [
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's4:5* s3:5* s3:7 s3:9/* s2:8* s1:8*~ - .', { 3: '3 (E)', 5: 'R (C)' }),
          buildLeadMeasure('F', 'Box 1+2 (5–10)', 2, 's1:8* s2:10* s3:10* s2:10* s3:10* s4:10* - .', { 0: '5 (C)', 1: '3 (A)', 2: 'R (F)' }),
          buildLeadMeasure('G', 'Box 1+2 (5–10)', 2, 's4:9* s3:7* s2:8* s1:7* s1:10* s2:8* - .', { 0: '3 (B)', 3: '3 (B)' }),
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's1:8* s2:8* s3:9* s2:8* s3:5*~ - . .', { 2: '3 (E)', 4: 'R (C)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Effortless Flow & Improv',
        focusTag: '80/20 Mastery',
        durationSec: 150,
        targetBpm: 108,
        listenFor:
          'Notice that with only Box 1 + Box 2 you already sound like a seasoned touring guitarist.',
        coachingTip:
          'Practice smoothly switching back and forth between the two boxes with your eyes closed.',
        improvPrompt:
          'Drone C Major Triad. Turn on the Fretboard "80/20" filter and spend 2 minutes sliding freely across the G-string bridge (5↔7↔9) ending on E, G, or C.',
        measures: [
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's3:5* s3:7 s3:9/* s2:8* s1:8* s1:12* - .', { 2: '3 (E)', 5: '3 (E)' }),
          buildLeadMeasure('F', 'Box 1+2 (5–10)', 2, 's1:13* s1:8* s2:10* s3:10* s2:6*~ - . .', { 0: 'R (F)', 2: '3 (A)' }),
          buildLeadMeasure('G', 'Box 1+2 (5–10)', 2, 's1:10* s2:12* s3:12* s2:8* s1:7* - . .', { 1: '3 (B)', 4: '3 (B)' }),
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's1:8*~ - s2:8* s3:9* s4:10*~ - . .', { 0: 'R (C)', 4: 'R (C)' }),
        ],
      },
    ],
  },
  {
    id: 'hn-04',
    code: 'HN-04',
    title: 'Middle-String Double-Stop Connector',
    pillar: 'horizontal-neck',
    key: 'G',
    scaleFlavor: 'major',
    progressionSummary: 'G → Em → C → D',
    cagedBoxes: 'Boxes 2→4 (2–10)',
    difficulty: 3,
    paretoWhy:
      'Playing two-note dyads (3rds & 6ths) along the neck glues rhythm and lead together — you sound like a full horn section and chordal storyteller at once (think Jimi Hendrix & Curtis Mayfield).',
    listenForSummary:
      'Hear the lush harmony glow whenever two chord tones kiss simultaneously across the D, G, and B strings.',
    stages: [
      {
        stageNumber: 1,
        title: 'Clean Dyad Landmarks',
        focusTag: 'Two-Note Chords',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Hold each double-stop until both notes blend like a mini organ chord.',
        coachingTip:
          'Let your fingertips arch cleanly so neither string buzzes out.',
        measures: [
          buildLeadMeasure('G', 'Frets 3–9', 2, 's3:4*+s2:3* - - - s4:5*+s3:4* - - -', { 0: 'B+D', 4: 'G+B' }),
          buildLeadMeasure('Em', 'Frets 3–9', 2, 's3:4*+s2:5* - - - s4:5*+s3:4* - - -', { 0: 'B+E', 4: 'G+B' }),
          buildLeadMeasure('C', 'Frets 3–9', 2, 's3:5*+s2:5* - - - s4:5*+s3:5* - - -', { 0: 'C+E', 4: 'G+C' }),
          buildLeadMeasure('D', 'Frets 3–9', 2, 's3:7*+s2:7* - - - s4:7*+s3:7* - - -', { 0: 'D+F#', 4: 'A+D' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Hammer-Into-Dyad Moves',
        focusTag: 'Hendrix Spice',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Listen for that instant glossy warmth when hammering the lower string up into a double-stop.',
        coachingTip:
          'Use a soft pick brush or thumb+index pinch to make both notes sing equally.',
        measures: [
          buildLeadMeasure('G', 'Frets 3–9', 2, 's3:4*+s2:3* - s4:5* s3:4*+s2:3* - . . .', { 0: '3+5 (B+D)' }),
          buildLeadMeasure('Em', 'Frets 3–9', 2, 's3:4*+s2:5* - s4:2* s3:4*+s2:5* - . . .', { 0: '5+R (B+E)' }),
          buildLeadMeasure('C', 'Frets 3–9', 2, 's3:5*+s2:5* - s4:5* s3:5*+s2:5* - . . .', { 0: 'R+3 (C+E)' }),
          buildLeadMeasure('D', 'Frets 3–9', 2, 's3:7*+s2:7* - s4:7* s3:7*+s2:7* - . . .', { 0: 'R+3 (D+F#)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Mayfield Soul Progression',
        focusTag: 'Sliding Dyads',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Hear the silky horizontal glide climbing G → Em → C → D with pure studio-session grace.',
        coachingTip:
          'Keep your grip featherlight while sliding double-stops from fret 5 up to fret 7.',
        measures: [
          buildLeadMeasure('G', 'Frets 3–9', 2, 's3:4*+s2:3* - s3:7*+s2:8* - s3:4*+s2:3* - . .', { 2: 'D+G (5+R)' }),
          buildLeadMeasure('Em', 'Frets 3–9', 2, 's3:4*+s2:5* - s3:9*+s2:8* - s3:4*+s2:5* - . .', { 2: 'E+G (R+b3)' }),
          buildLeadMeasure('C', 'Frets 3–9', 2, 's3:5*+s2:5* - s3:9*+s2:8* - s3:5*+s2:5* - . .', { 2: 'E+G (3+5)' }),
          buildLeadMeasure('D', 'Frets 3–9', 2, 's3:7*+s2:7* - s3:11*+s2:10* - s3:7*+s2:7* - . .', { 2: 'F#+A (3+5)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Single-Note + Dyad Blend',
        focusTag: 'Lead + Rhythm Hybrid',
        durationSec: 150,
        targetBpm: 106,
        listenFor:
          'Notice how mixing nimble single-note pickups with lush double-stop landings sounds gigantic even with zero backing band.',
        coachingTip:
          'Follow every double-stop with a brief breath of silence.',
        improvPrompt:
          'Drone G Major Triad. Alternate 2 beats of single-note pentatonic lead with 1 lush double-stop landing (G:4+B:3 or G:7+B:8).',
        measures: [
          buildLeadMeasure('G', 'Frets 3–9', 2, 's4:5* s3:2 s3:4*+s2:3* - s2:5 s3:4*+s2:3* - .', { 2: '3+5 (B+D)' }),
          buildLeadMeasure('Em', 'Frets 3–9', 2, 's4:2* s3:4* s3:4*+s2:5* - s2:8* s3:4*+s2:5* - .', { 2: '5+R' }),
          buildLeadMeasure('C', 'Frets 3–9', 2, 's4:5* s3:5* s3:5*+s2:5* - s2:8* s3:5*+s2:5* - .', { 2: 'R+3 (C+E)' }),
          buildLeadMeasure('D', 'Frets 3–9', 2, 's4:7* s3:7* s3:7*+s2:7* - s3:11*+s2:10* - . .', { 2: 'R+3', 4: '3+5' }),
        ],
      },
    ],
  },
];
