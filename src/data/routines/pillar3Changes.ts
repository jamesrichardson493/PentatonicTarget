import type { LeadRoutine } from '../../types/guitar';
import { buildLeadMeasure } from '../tabBuilder';

/**
 * Pillar 3: Follow the Changes (CH-01 .. CH-04)
 * Focus: Smooth voice-leading, guide tones (3 & b7), and relative major/minor shifts.
 */
export const PILLAR3_CHANGES: LeadRoutine[] = [
  {
    id: 'ch-01',
    code: 'CH-01',
    title: '12-Bar Blues Guide-Tone Line',
    pillar: 'follow-changes',
    key: 'A',
    scaleFlavor: 'hybrid',
    progressionSummary: 'A7 → D7 → E7 → A7',
    cagedBoxes: 'Box 1 (5–8)',
    difficulty: 2,
    paretoWhy:
      'In a dominant 7th blues, just TWO notes — the 3rd and the b7th — move by half-steps across the entire progression! Hit those two notes and everyone hears the changes even with no band.',
    listenForSummary:
      'Listen to the hypnotic half-step glide: G (b7 of A7) drops one fret to F# (3 of D7), and C# (3 of A7) drops one fret to C (b7 of D7)!',
    swingDefault: 0.2,
    stages: [
      {
        stageNumber: 1,
        title: 'Half-Step Guide-Tone Magic',
        focusTag: '3rd & b7th Tracks',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play just these pairs of frets and listen how unmistakably the chord changes right beneath your hand — no backing chords needed!',
        coachingTip:
          'Notice your hand barely moves 1 fret between A7 and D7.',
        measures: [
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's3:6*~ - - - s4:5*~ - - -', { 0: '3 (C#)', 4: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's3:5*~ - - - s4:4*~ - - -', { 0: 'b7 (C)', 4: '3 (F#)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's3:7*~ - - - s4:6*~ - - -', { 0: 'b7 (D)', 4: '3 (G#)' }),
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's3:6*~ - - - s4:7*~ - - -', { 0: '3 (C#)', 4: 'R (A)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Guide-Tone Pickups',
        focusTag: 'Blues Box Connections',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear the silky blues tension when G resolves downward into F# on the D7 downbeat.',
        coachingTip:
          'Use your middle finger on fret 6 (C#) and index finger on fret 5 (C) so the drop is buttery smooth.',
        measures: [
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's4:7* s3:5H s3:6* - s4:5*~ - . .', { 2: '3 (C#)', 4: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's4:4*~ - s3:5* s2:7* - . s2:8 s2:7*', { 0: '3 (F#)', 2: 'b7 (C)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's4:6*~ - s3:7* s2:5* - . s3:7* s4:6*', { 0: '3 (G#)', 2: 'b7 (D)' }),
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's3:5H s3:6* s2:5* s4:5* s4:7*~ - . .', { 1: '3 (C#)', 3: 'b7 (G)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Robben-Ford Blues Line',
        focusTag: 'Hybrid Voice-Leading',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'That signature minor-to-major hammer-on (C → C# on A7) followed by the falling guide tone (C on D7) is pure blues genius.',
        coachingTip:
          'Play slightly behind the beat for that relaxed, expensive blues pocket.',
        measures: [
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's4:7* s3:5H s3:6* s2:5* s2:8* s3:6* s4:5* -', { 2: '3 (C#)', 4: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's4:4* s3:5* s2:7* s1:8* s2:7* s3:5* s4:4* -', { 0: '3 (F#)', 3: 'b7 (C)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's4:6* s3:7* s2:5* s1:7* s2:5* s3:7* s4:6* -', { 0: '3 (G#)', 3: '5 (B)' }),
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's3:5H s3:6* s2:5* s3:7 s4:5* s4:7*~ - .', { 1: '3 (C#)', 5: 'R (A)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Turnaround Drive & Improv',
        focusTag: 'Pocket Mastery',
        durationSec: 150,
        targetBpm: 104,
        listenFor:
          'Listen to how the b7 of E7 (D) pulls irresistibly back to A7’s sweet major 3rd (C#).',
        coachingTip:
          'Switch the metronome to Shuffle click and let your foot tap 2 and 4.',
        improvPrompt:
          'Drone A Dom 7th. Hammer C → C# (minor to major 3rd) on beat 1, then answer with G (b7) dropping to E (5th).',
        measures: [
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's3:5H s3:6* s2:5* s1:5* s2:8* s3:6* - .', { 1: '3 (C#)', 4: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's2:7* s1:5* s1:8* s2:7* s3:5* s4:4* - .', { 0: '3 (F#)', 2: 'b7 (C)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's2:5* s1:7* s2:9* s1:7* s2:5* s3:7* - .', { 2: '3 (G#)', 5: 'b7 (D)' }),
          buildLeadMeasure('A7', 'Box 1 (5–8)', 2, 's3:5H s3:6* s2:5* s4:5* s4:7*~ - - .', { 1: '3 (C#)', 4: 'R (A)' }),
        ],
      },
    ],
  },
  {
    id: 'ch-02',
    code: 'CH-02',
    title: 'Relative Major/Minor Gravity Shift',
    pillar: 'follow-changes',
    key: 'C',
    scaleFlavor: 'major',
    progressionSummary: 'C → Am → F → G',
    cagedBoxes: 'Box 1/2 (5–8)',
    difficulty: 2,
    paretoWhy:
      'C Major Pentatonic and A Minor Pentatonic are the EXACT SAME 5 NOTES (C-D-E-G-A)! Changing which note you rest on flips the emotion from sunlit joy to aching melancholy.',
    listenForSummary:
      'Hear the exact same fret 5–8 box feel joyful over C, bittersweet over Am, floating on F, and lifted on G.',
    stages: [
      {
        stageNumber: 1,
        title: 'Same 5 Notes, New Gravity',
        focusTag: 'Home-Note Swap',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play C (G:5) over C — pure daylight. Then play A (D:7) over Am — instant dusk. Same scale, completely different movie!',
        coachingTip:
          'Close your eyes and feel your chest soften on the Am chord.',
        measures: [
          buildLeadMeasure('C', 'Box 1/2 (5–8)', 2, 's3:5*~ - - - s2:5*~ - - -', { 0: 'R (C)', 4: '3 (E)' }),
          buildLeadMeasure('Am', 'Box 1/2 (5–8)', 2, 's4:7*~ - - - s3:5*~ - - -', { 0: 'R (A)', 4: 'b3 (C)' }),
          buildLeadMeasure('F', 'Box 1/2 (5–8)', 2, 's2:6*~ - - - s1:5*~ - - -', { 0: 'R (F)', 4: '3 (A)' }),
          buildLeadMeasure('G', 'Box 1/2 (5–8)', 2, 's2:8*~ - - - s1:7*~ - - -', { 0: 'R (G)', 4: '3 (B)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Pop Progression Voice-Leading',
        focusTag: 'I–vi–IV–V',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear E (3 of C) become the soulful 5th of Am — shared common tones tie the bars together effortlessly.',
        coachingTip:
          'Don’t jump away from shared tones! Let E ring across the C → Am barline.',
        measures: [
          buildLeadMeasure('C', 'Box 1/2 (5–8)', 2, 's3:5* s2:5*~ - . s2:8* s2:5* - .', { 1: '3 (E)', 4: '5 (G)' }),
          buildLeadMeasure('Am', 'Box 1/2 (5–8)', 2, 's2:5*~ - s3:5* s4:7* - . s3:5* s2:5*', { 0: '5 (E)', 2: 'b3 (C)' }),
          buildLeadMeasure('F', 'Box 1/2 (5–8)', 2, 's2:6*~ - s1:5* s2:6* s3:5* - . .', { 0: 'R (F)', 2: '3 (A)' }),
          buildLeadMeasure('G', 'Box 1/2 (5–8)', 2, 's2:8*~ - s1:7* s2:8* s3:7* - . .', { 0: 'R (G)', 2: '3 (B)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Emotional Arc Solo',
        focusTag: 'Bright → Dark → Lift',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Notice how F and B (just 1 fret above E and 1 fret below C) bring the IV and V chords into crisp HD focus.',
        coachingTip:
          'Play bar 1 slightly brighter (closer to the bridge) and bar 2 warmer (closer to the neck pickup).',
        measures: [
          buildLeadMeasure('C', 'Box 1/2 (5–8)', 2, 's4:5* s3:5* s2:5* s1:8* - s2:8* s2:5* -', { 0: '5 (G)', 2: '3 (E)', 3: 'R (C)' }),
          buildLeadMeasure('Am', 'Box 1/2 (5–8)', 2, 's2:5*~ - s3:5* s4:7* - s3:5* s4:7* -', { 0: '5 (E)', 3: 'R (A)' }),
          buildLeadMeasure('F', 'Box 1/2 (5–8)', 2, 's4:7* s3:5* s2:6* s1:5* - s2:6* s3:5* -', { 0: '3 (A)', 2: 'R (F)' }),
          buildLeadMeasure('G', 'Box 1/2 (5–8)', 2, 's3:7* s2:8* s1:7* s1:10* - s1:7* s2:8* -', { 2: '3 (B)', 3: '5 (D)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Resolution Home & Improv',
        focusTag: 'Storytelling Arc',
        durationSec: 150,
        targetBpm: 106,
        listenFor:
          'Hear the magnetic pull from B (fret 7, high e) up a half-step to C (fret 8, high e) when G cycles back to C.',
        coachingTip:
          'Finish bar 4 with a gentle vibrato on C so the whole 4-bar story lands warmly.',
        improvPrompt:
          'Drone C Major first, then switch Drone to A Minor WITHOUT changing your fret box! Feel the exact same 5 notes flip moods.',
        measures: [
          buildLeadMeasure('C', 'Box 1/2 (5–8)', 2, 's1:8*~ - s2:8* s2:5* s3:5* s4:5* - .', { 0: 'R (C)', 3: '3 (E)' }),
          buildLeadMeasure('Am', 'Box 1/2 (5–8)', 2, 's4:7*~ - s3:5* s2:5* s1:5* s2:5* - .', { 0: 'R (A)', 2: '5 (E)' }),
          buildLeadMeasure('F', 'Box 1/2 (5–8)', 2, 's1:5* s2:6* s3:5* s2:6* s1:5*~ - . .', { 0: '3 (A)', 1: 'R (F)' }),
          buildLeadMeasure('G', 'Box 1/2 (5–8)', 2, 's1:7*~ - s2:8* s3:7* s4:9* s3:7* - .', { 0: '3 (B)', 4: '3 (B)' }),
        ],
      },
    ],
  },
  {
    id: 'ch-03',
    code: 'CH-03',
    title: 'Classic Rock Change-Tracking in Dm',
    pillar: 'follow-changes',
    key: 'D',
    scaleFlavor: 'minor',
    progressionSummary: 'Dm → C → G → Dm',
    cagedBoxes: 'Box 1 (10–13) / Open',
    difficulty: 2,
    paretoWhy:
      'Think Pink Floyd, Fleetwood Mac, and Santana: this Dorian/minor rock progression shines when you spotlight the b3 (F) on Dm, 3 (E) on C, and 3 (B) on G.',
    listenForSummary:
      'Listen to the hypnotic downward slide from F (b3 of Dm) to E (3 of C) and open up into bright B (3 of G).',
    stages: [
      {
        stageNumber: 1,
        title: 'Spotlight the Moving 3rd',
        focusTag: 'One Note Moves',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play F → E → B across the first three bars. Those three notes paint the entire mood of classic rock.',
        coachingTip:
          'Notice how C and Dm share almost everything — shifting F down 1 fret to E is all it takes!',
        measures: [
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's3:10*~ - - - s4:12*~ - - -', { 0: 'b3 (F)', 4: 'R (D)' }),
          buildLeadMeasure('C', 'Box 1 (10–13)', 2, 's3:9*~ - - - s2:8*~ - - -', { 0: '3 (E)', 4: '5 (G)' }),
          buildLeadMeasure('G', 'Box 1 (10–13)', 2, 's2:8*~ - - - s3:12*~ - - -', { 0: 'R (G)', 4: 'R (G)' }),
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's2:10*~ - - - s3:10*~ - - -', { 0: '5 (A)', 4: 'b3 (F)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'D Minor Singing Connectors',
        focusTag: 'Pentatonic Bridges',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Feel the bittersweet pull on G when B lifts up like a ray of sun breaking through dark clouds.',
        coachingTip:
          'Add generous finger vibrato on the long beat-1 notes.',
        measures: [
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's4:12* s3:10* s3:12 s2:10* - . s2:13 s2:10*', { 1: 'b3 (F)', 3: '5 (A)' }),
          buildLeadMeasure('C', 'Box 1 (10–13)', 2, 's3:9*~ - s2:8* s1:8* - . s2:10 s2:8*', { 0: '3 (E)', 3: 'R (C)' }),
          buildLeadMeasure('G', 'Box 1 (10–13)', 2, 's2:8*~ - s3:12* s2:12* - . s2:10 s2:8*', { 0: 'R (G)', 3: '3 (B)' }),
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's2:10*~ - s3:10* s4:12* - . . .', { 0: '5 (A)', 3: 'R (D)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Santana-Style Lead Statement',
        focusTag: 'Sustained Melodies',
        durationSec: 180,
        targetBpm: 92,
        listenFor:
          'Hear the singing vocal arch as the line climbs to fret 13 (C) and lands gracefully on A, G, and B.',
        coachingTip:
          'Roll smoothly into the fret 12 position for the bright B note on the G chord.',
        measures: [
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's4:12* s3:10* s2:10* s2:13 - s2:10* s3:10* -', { 1: 'b3 (F)', 2: '5 (A)' }),
          buildLeadMeasure('C', 'Box 1 (10–13)', 2, 's3:9*~ - s2:8* s1:8* s2:10 s2:8* s3:9* -', { 0: '3 (E)', 3: 'R (C)' }),
          buildLeadMeasure('G', 'Box 1 (10–13)', 2, 's2:12*~ - s1:10* s2:12* s2:8* s3:12* - .', { 0: '3 (B)', 2: '5 (D)' }),
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's3:10*~ - s2:10* s3:10* s4:12*~ - . .', { 0: 'b3 (F)', 4: 'R (D)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'High-Register Climb & Improv',
        focusTag: 'Upper Octave Cry',
        durationSec: 150,
        targetBpm: 102,
        listenFor:
          'Notice how bending G-string fret 12 up to A creates a towering classic-rock climax right on Dm.',
        coachingTip:
          'Control your release gently instead of letting the string snap flat.',
        improvPrompt:
          'Drone D Minor Triad. Alternate between F (b3, G:10) and D (R, D:12), then slip in E (G:9) for an instant bittersweet Dorian flavor.',
        measures: [
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's3:12b*~ - s2:10* s1:10* - s2:13 s2:10* -', { 0: 'Bend→A (5)', 3: 'R (D)' }),
          buildLeadMeasure('C', 'Box 1 (10–13)', 2, 's1:8*~ - s2:8* s3:9* - s2:8* s3:9* -', { 0: 'R (C)', 3: '3 (E)' }),
          buildLeadMeasure('G', 'Box 1 (10–13)', 2, 's2:12*~ - s1:10* s2:12* - s2:8* - .', { 0: '3 (B)', 2: '5 (D)' }),
          buildLeadMeasure('Dm', 'Box 1 (10–13)', 2, 's1:10*~ - s2:10* s3:10* s4:12*~ - . .', { 0: 'R (D)', 4: 'R (D)' }),
        ],
      },
    ],
  },
  {
    id: 'ch-04',
    code: 'CH-04',
    title: 'Pop/Rock CAGED Tracking in E',
    pillar: 'follow-changes',
    key: 'E',
    scaleFlavor: 'major',
    progressionSummary: 'E → C#m → A → B',
    cagedBoxes: 'Box 2/3 (4–9)',
    difficulty: 2,
    paretoWhy:
      'The I–vi–IV–V progression powers thousands of songs. Because E and C#m share the exact same major pentatonic scale, tracking changes only takes knowing 3 target anchor frets!',
    listenForSummary:
      'Listen to G# (3 of E) turn into the mournful 5th of C#m, then melt up to A/C# and sparkle on D# over B.',
    stages: [
      {
        stageNumber: 1,
        title: 'Four-Chord Target Anchors',
        focusTag: 'CAGED Sightlines',
        durationSec: 120,
        targetBpm: 74,
        listenFor:
          'Play each bar’s single chord-tone duo slowly and watch how clearly you hear E, C#m, A, and B morph.',
        coachingTip:
          'Visualize the barre chord grips at frets 4–7 underneath your fingers.',
        measures: [
          buildLeadMeasure('E', 'Mid Neck (4–9)', 2, 's4:6*~ - - - s2:5*~ - - -', { 0: '3 (G#)', 4: 'R (E)' }),
          buildLeadMeasure('C#m', 'Mid Neck (4–9)', 2, 's3:6*~ - - - s2:5*~ - - -', { 0: 'R (C#)', 4: 'b3 (E)' }),
          buildLeadMeasure('A', 'Mid Neck (4–9)', 2, 's4:7*~ - - - s3:6*~ - - -', { 0: 'R (A)', 4: '3 (C#)' }),
          buildLeadMeasure('B', 'Mid Neck (4–9)', 2, 's4:9*~ - - - s3:8*~ - - -', { 0: 'R (B)', 4: '3 (D#)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Common-Tone Weaving',
        focusTag: 'Smooth Bridges',
        durationSec: 150,
        targetBpm: 86,
        listenFor:
          'Notice how C# and E act as seamless stepping stones across C#m and A.',
        coachingTip:
          'Slide gently between D:6 (G#) → D:7 (A) → D:9 (B) to feel the harmony climb upward.',
        measures: [
          buildLeadMeasure('E', 'Mid Neck (4–9)', 2, 's2:5* s3:4* s4:6*~ - . s3:4* s2:5* -', { 0: 'R (E)', 2: '3 (G#)' }),
          buildLeadMeasure('C#m', 'Mid Neck (4–9)', 2, 's2:5*~ - s3:6* s4:6* - . s3:6* s2:5*', { 0: 'b3 (E)', 2: 'R (C#)' }),
          buildLeadMeasure('A', 'Mid Neck (4–9)', 2, 's3:6*~ - s2:5* s4:7* - . s3:6* s2:5*', { 0: '3 (C#)', 2: '5 (E)' }),
          buildLeadMeasure('B', 'Mid Neck (4–9)', 2, 's3:8*~ - s2:7* s4:9* - . s3:8* s2:7*', { 0: '3 (D#)', 2: '5 (F#)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Stadium Anthem Solo',
        focusTag: 'Full Melodic Line',
        durationSec: 180,
        targetBpm: 98,
        listenFor:
          'Feel the chest-lifting climb across B (fret 7→9) that begs to fall back home to E.',
        coachingTip:
          'Play cleanly and let every target note breathe before the next barline.',
        measures: [
          buildLeadMeasure('E', 'Mid Neck (4–9)', 2, 's4:6* s3:4* s2:5* s1:4* - s2:5* s3:4* -', { 0: '3 (G#)', 3: '3 (G#)' }),
          buildLeadMeasure('C#m', 'Mid Neck (4–9)', 2, 's3:6*~ - s2:5* s1:4* - s2:5* s3:6* -', { 0: 'R (C#)', 3: '5 (G#)' }),
          buildLeadMeasure('A', 'Mid Neck (4–9)', 2, 's2:5* s1:5* s2:5* s3:6* - s2:5* s4:7* -', { 1: 'R (A)', 3: '3 (C#)' }),
          buildLeadMeasure('B', 'Mid Neck (4–9)', 2, 's3:8* s2:7* s1:7* s1:11* - s1:7* s2:7* -', { 0: '3 (D#)', 3: '3 (D#)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'High-Finish & Drone Improv',
        focusTag: 'Confident Tracking',
        durationSec: 150,
        targetBpm: 112,
        listenFor:
          'Even at bright pop-rock tempo, the four chord changes jump off the fretboard because of those D- and G-string 3rds.',
        coachingTip:
          'Practice singing the four target roots (E → C# → A → B) once before running this final stage.',
        improvPrompt:
          'Drone E Major Triad. Practice switching your resting note every 4 beats between G# (joyful E) and C# (bittersweet C#m).',
        measures: [
          buildLeadMeasure('E', 'Mid Neck (4–9)', 2, 's1:4*~ - s2:5* s3:4* s4:6* s3:4* - .', { 0: '3 (G#)', 2: 'R (E)' }),
          buildLeadMeasure('C#m', 'Mid Neck (4–9)', 2, 's3:6*~ - s2:5* s3:6* s4:6* - . .', { 0: 'R (C#)', 2: 'b3 (E)' }),
          buildLeadMeasure('A', 'Mid Neck (4–9)', 2, 's4:7* s3:6* s2:5* s1:5*~ - s2:5* - .', { 1: '3 (C#)', 3: 'R (A)' }),
          buildLeadMeasure('B', 'Mid Neck (4–9)', 2, 's1:7* s2:7* s3:8* s4:9*~ - - . .', { 2: '3 (D#)', 3: 'R (B)' }),
        ],
      },
    ],
  },
];
