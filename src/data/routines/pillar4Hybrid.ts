import type { LeadRoutine } from '../../types/guitar';
import { buildLeadMeasure } from '../tabBuilder';

/**
 * Pillar 4: Major/Minor Hybrid (HY-01 .. HY-04)
 * Focus: Blending Major 3rd/6th brightness with Minor 3rd/b7 grit.
 */
export const PILLAR4_HYBRID: LeadRoutine[] = [
  {
    id: 'hy-01',
    code: 'HY-01',
    title: 'The Minor-to-Major 3rd Blues Curl',
    pillar: 'major-minor-hybrid',
    key: 'E',
    scaleFlavor: 'hybrid',
    progressionSummary: 'E7 → A7 → E7 → B7',
    cagedBoxes: 'Open + Box 1 (0–3 / 12–15)',
    difficulty: 2,
    paretoWhy:
      'Hammering or curling from b3 (G) to 3 (G#) is the single highest-impact phrase in electric blues, country-rock, and soul guitar. It gives you the grit of minor AND the sweetness of major in two frets.',
    listenForSummary:
      'Hear the salty minor 3rd rub against the E7 chord for a split second before blossoming into the glowing major 3rd (G#).',
    swingDefault: 0.2,
    stages: [
      {
        stageNumber: 1,
        title: 'Isolate the G → G# Bloom',
        focusTag: 'b3 → 3 Resolution',
        durationSec: 120,
        targetBpm: 70,
        listenFor:
          'Play G (open or fret 12) and immediately hammer/slide up 1 fret to G#. Feel the emotional clouds part instantly.',
        coachingTip:
          'On the A7 bar, do the exact same move with C → C# (G-string fret 5 → 6)!',
        measures: [
          buildLeadMeasure('E7', 'Open E (0–3)', 2, 's3:0H s3:1*~ - - s4:2*~ - - -', { 1: 'b3→3 (G#)', 4: 'R (E)' }),
          buildLeadMeasure('A7', 'Open A (0–3)', 2, 's2:1H s2:2*~ - - s3:2*~ - - -', { 1: 'b3→3 (C#)', 4: 'R (A)' }),
          buildLeadMeasure('E7', 'Open E (0–3)', 2, 's3:0H s3:1*~ - - s2:3*~ - - -', { 1: 'b3→3 (G#)', 4: 'b7 (D)' }),
          buildLeadMeasure('B7', 'Open B (0–3)', 2, 's4:1*~ - - - s2:0*~ - - -', { 0: '3 (D#)', 4: 'R (B)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Add the b7 & 5th Answer',
        focusTag: 'Hybrid Triads',
        durationSec: 150,
        targetBpm: 82,
        listenFor:
          'Notice how mixing sweet 3rds with the gritty b7 makes the progression sound unmistakably like classic blues-rock.',
        coachingTip:
          'Keep your open strings crisp — lightly mute unused bass strings with your picking palm.',
        measures: [
          buildLeadMeasure('E7', 'Open E (0–3)', 2, 's3:0H s3:1* s2:0* s2:3* - s4:2*~ - .', { 1: '3 (G#)', 3: 'b7 (D)' }),
          buildLeadMeasure('A7', 'Open A (0–3)', 2, 's2:1H s2:2* s1:0* s2:2* s3:2* s4:2* - .', { 1: '3 (C#)', 4: 'R (A)' }),
          buildLeadMeasure('E7', 'Open E (0–3)', 2, 's1:0* s2:3* s3:0H s3:1* s4:2*~ - . .', { 3: '3 (G#)', 4: 'R (E)' }),
          buildLeadMeasure('B7', 'Open B (0–3)', 2, 's4:1* s3:2* s2:0* s1:2*~ - s2:0* - .', { 0: '3 (D#)', 3: '5 (F#)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'High-Neck Hybrid Statement',
        focusTag: 'Fret 12 Singing Line',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Compare the sizzling edge of fret 12→13 on the G string (G→G#) with the mellow open position below.',
        coachingTip:
          'Anchor your index finger across fret 12; reach comfortably to fret 13 with your middle finger.',
        measures: [
          buildLeadMeasure('E7', 'Box 1 (12–15)', 2, 's4:14* s3:12H s3:13* s2:12* s2:15* s3:13* - .', { 2: '3 (G#)', 4: 'b7 (D)' }),
          buildLeadMeasure('A7', 'Box 1 (12–15)', 2, 's3:14* s2:13H s2:14* s1:12* s2:14* s3:14* - .', { 2: '3 (C#)', 3: '5 (E)' }),
          buildLeadMeasure('E7', 'Box 1 (12–15)', 2, 's1:12* s2:15* s2:12* s3:12H s3:13* s4:14*~ - .', { 4: '3 (G#)', 5: 'R (E)' }),
          buildLeadMeasure('B7', 'Box 1 (12–15)', 2, 's2:12* s1:14* s3:14* s4:13* s4:16* s3:14* - .', { 1: '5 (F#)', 3: '3 (D#)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'SRV-Style Curl & Improv',
        focusTag: 'Sweet & Salty',
        durationSec: 150,
        targetBpm: 102,
        listenFor:
          'Hear the raw swagger of leaving G slightly curled upward before dropping hard onto the E root.',
        coachingTip:
          'Dig in slightly harder on the b3→3 hammer for authentic Texas blues bite.',
        improvPrompt:
          'Drone E Dom 7th. Play ONLY E, G, G#, B, and D. Use G→G# on beat 1 of bar 1, then curl G lightly on beat 3 of bar 2.',
        measures: [
          buildLeadMeasure('E7', 'Box 1 (12–15)', 2, 's3:12H s3:13* s2:12* s1:12*~ - s2:15* s3:13* -', { 1: '3 (G#)', 5: 'b7 (D)' }),
          buildLeadMeasure('A7', 'Box 1 (12–15)', 2, 's2:13H s2:14* s1:12* s2:15 s2:14* s3:14* - .', { 1: '3 (C#)', 3: '4 pass' }),
          buildLeadMeasure('E7', 'Box 1 (12–15)', 2, 's3:12qb s4:14* s3:12H s3:13* s2:12*~ - . .', { 0: 'b3 curl', 3: '3 (G#)' }),
          buildLeadMeasure('B7', 'Box 1 (12–15)', 2, 's4:13* s3:14* s2:12* s1:14* s2:12* s4:13*~ - .', { 0: '3 (D#)', 2: 'R (B)' }),
        ],
      },
    ],
  },
  {
    id: 'hy-02',
    code: 'HY-02',
    title: 'Major on I, Minor Grit on IV in A',
    pillar: 'major-minor-hybrid',
    key: 'A',
    scaleFlavor: 'hybrid',
    progressionSummary: 'A → D → E → A',
    cagedBoxes: 'Box 1/2 (5–8)',
    difficulty: 2,
    paretoWhy:
      'One of the greatest blues/rock secrets (Eric Clapton, John Mayer, BB King): play Major Pentatonic over the I chord for sweet sunshine, then flip to Minor Pentatonic over the IV chord for instant grit!',
    listenForSummary:
      'Notice how shifting down one switch from C# (3 of A) to C (b7 of D) instantly transforms the mood from bright to bluesy.',
    stages: [
      {
        stageNumber: 1,
        title: 'Flip the Major/Minor Switch',
        focusTag: 'C# ↔ C Contrast',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play bright A Major (C# & F#) on bar 1, then snap down 1 fret to raw C on bar 2. Your ear immediately perks up!',
        coachingTip:
          'Think "bright sunshine" on A, "smoky grit" on D.',
        measures: [
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's3:6*~ - - - s4:7*~ - - -', { 0: 'Maj 3 (C#)', 4: 'R (A)' }),
          buildLeadMeasure('D', 'Box 1/2 (5–8)', 2, 's3:7*~ - - - s2:7*~ - - -', { 0: 'R (D)', 4: '3 (F#)' }),
          buildLeadMeasure('E', 'Box 1/2 (5–8)', 2, 's4:6*~ - - - s2:5*~ - - -', { 0: '3 (G#)', 4: 'R (E)' }),
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's3:6*~ - - - s1:5*~ - - -', { 0: '3 (C#)', 4: 'R (A)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Sweet I → Crunchy IV Line',
        focusTag: 'Dynamic Contrast',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Listen to how the IV chord feels heavier and grittier when we color it from A minor pentatonic.',
        coachingTip:
          'Add soft vibrato on C# and slightly wider rock vibrato on the IV-chord targets.',
        measures: [
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's4:7* s3:6* s2:5* s1:5*~ - . s2:5* s3:6*', { 1: '3 (C#)', 3: 'R (A)' }),
          buildLeadMeasure('D', 'Box 1/2 (5–8)', 2, 's3:5 s3:7* s2:7* s2:8 s3:7* - . .', { 1: 'R (D)', 2: '3 (F#)' }),
          buildLeadMeasure('E', 'Box 1/2 (5–8)', 2, 's2:5*~ - s3:7 s4:6* s4:9*~ - . .', { 0: 'R (E)', 3: '3 (G#)' }),
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's3:6*~ - s2:5* s1:5* s2:5* s4:7*~ - .', { 0: '3 (C#)', 5: 'R (A)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Mayer-Style Hybrid Solo',
        focusTag: 'Effortless Switch',
        durationSec: 180,
        targetBpm: 96,
        listenFor:
          'Hear both pentatonics coexisting inside the exact same 4 frets (5–8) with zero awkward jumps.',
        coachingTip:
          'Memorize the landmark pair: fret 6 G-string (A’s Major 3rd) sits right next to fret 5 G-string (the gritty blues b3).',
        measures: [
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's4:7* s3:6* s2:5* s1:5* s1:9* s1:5* s2:5* -', { 1: '3 (C#)', 4: '3 (C#)' }),
          buildLeadMeasure('D', 'Box 1/2 (5–8)', 2, 's3:5 s3:7* s2:7* s1:5* s2:7* s3:7* s4:7* -', { 1: 'R (D)', 2: '3 (F#)' }),
          buildLeadMeasure('E', 'Box 1/2 (5–8)', 2, 's2:5* s1:7* s1:4* s2:5* s3:7 s4:6* - .', { 2: '3 (G#)', 5: '3 (G#)' }),
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's3:5H s3:6* s2:5* s3:4 s4:7*~ - - .', { 1: '3 (C#)', 4: 'R (A)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Hybrid Flow & Drone Improv',
        focusTag: 'Two Colors, One Box',
        durationSec: 150,
        targetBpm: 108,
        listenFor:
          'Feel how effortlessly your phrases tell a richer story when you trade sweet major warmth for blues grit every bar.',
        coachingTip:
          'Breathe out on the barline switch so the mood change feels natural.',
        improvPrompt:
          'Drone A Power 5th. Play 1 bar of sunlit A Major Pentatonic (featuring C# & F#), then 1 bar of gritty A Minor Pentatonic (featuring C & G).',
        measures: [
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's3:6* s2:5* s1:9* s1:5* s2:5* s3:6* - .', { 0: 'Maj 3', 2: 'Maj 3' }),
          buildLeadMeasure('D', 'Box 1/2 (5–8)', 2, 's3:7* s2:7* s2:8 s3:7* s4:7* s3:7* - .', { 1: '3 (F#)', 4: '5 (A)' }),
          buildLeadMeasure('E', 'Box 1/2 (5–8)', 2, 's4:6* s3:7 s2:5* s1:4* s2:5* s4:6* - .', { 0: '3 (G#)', 3: '3 (G#)' }),
          buildLeadMeasure('A', 'Box 1/2 (5–8)', 2, 's3:5H s3:6* s2:5* s4:7*~ - - . .', { 1: 'b3→3', 3: 'R (A)' }),
        ],
      },
    ],
  },
  {
    id: 'hy-03',
    code: 'HY-03',
    title: 'Country-Rock 6th + 3rd Hybrid in G',
    pillar: 'major-minor-hybrid',
    key: 'G',
    scaleFlavor: 'hybrid',
    progressionSummary: 'G → C → D → G',
    cagedBoxes: 'Box 2 (2–5) / Open',
    difficulty: 2,
    paretoWhy:
      'Pairing the sparkling Major 6th (E on G) with the Major 3rd (B on G) unlocks instant southern-rock, outlaw-country, and Dead-style melodic joy.',
    listenForSummary:
      'Listen to the bright bell-like shimmer of E (6th) floating playfully above G before snapping warmly down to D (5th) or B (3rd).',
    stages: [
      {
        stageNumber: 1,
        title: 'Spot the Sparkling 6th',
        focusTag: '6th → 5th → 3rd',
        durationSec: 120,
        targetBpm: 76,
        listenFor:
          'Play E (6th) against the G drone — notice its carefree, sunny lift before settling comfortably onto B (3rd) and G (Root).',
        coachingTip:
          'Use hybrid picking or crisp alternate picking so the bright top strings chime cleanly.',
        measures: [
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's2:5 s2:3* s3:4*~ - s4:5*~ - - -', { 0: '6th (E)', 2: '3 (B)', 4: 'R (G)' }),
          buildLeadMeasure('C', 'Box 2 (2–5)', 2, 's2:5*~ - s3:5* s4:5* - s3:2 s4:5* -', { 0: '3 (E)', 2: 'R (C)' }),
          buildLeadMeasure('D', 'Box 2 (2–5)', 2, 's2:7*~ - s3:7* s4:4* - s4:7* - .', { 0: '3 (F#)', 3: '3 (F#)' }),
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's2:5 s3:4* s4:5*~ - - - . .', { 0: '6th (E)', 1: '3 (B)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Bouncy Double-Stop Lifts',
        focusTag: 'Southern Rock Glow',
        durationSec: 150,
        targetBpm: 88,
        listenFor:
          'Two chord tones ringing together on the G and B strings sound twice as full as a single note.',
        coachingTip:
          'Flatten your fingertip slightly or use two fingers to balance both strings evenly.',
        measures: [
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:4*+s2:3* - s3:2+s2:1 s3:4*+s2:3* - . s3:4*+s2:3* -', { 0: '3+5 (B+D)' }),
          buildLeadMeasure('C', 'Box 2 (2–5)', 2, 's3:5*+s2:5* - s4:5*+s3:5* - . s3:5*+s2:5* - .', { 0: 'R+3 (C+E)' }),
          buildLeadMeasure('D', 'Box 2 (2–5)', 2, 's3:7*+s2:7* - s4:7*+s3:7* - . s3:7*+s2:7* - .', { 0: 'R+3 (D+F#)' }),
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:4*+s2:3* - s3:2 s4:5*~ - - . .', { 0: '3+5', 3: 'R (G)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Sweet Georgia-Style Lead',
        focusTag: 'Hybrid Melody',
        durationSec: 180,
        targetBpm: 100,
        listenFor:
          'Notice how mixing a single gritty Bb curl on bar 1 makes the sparkling B (3rd) shine even brighter!',
        coachingTip:
          'Keep your slides silky smooth and stay right on the center of the beat.',
        measures: [
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:3H s3:4* s2:3* s2:5 s1:3* s2:3* s3:4* -', { 1: 'b3→3 (B)', 4: 'R (G)' }),
          buildLeadMeasure('C', 'Box 2 (2–5)', 2, 's2:5* s1:3* s2:5* s3:5* s4:5* s3:5* - .', { 0: '3 (E)', 1: '5 (G)' }),
          buildLeadMeasure('D', 'Box 2 (2–5)', 2, 's3:7* s2:7* s1:5* s2:7* s3:7* s4:7* - .', { 1: '3 (F#)', 2: '5 (A)' }),
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:3H s3:4* s2:3* s4:5*~ - - . .', { 1: 'b3→3 (B)', 3: 'R (G)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Barn-Burner Bounce & Improv',
        focusTag: 'Joyful Groove',
        durationSec: 150,
        targetBpm: 114,
        listenFor:
          'Feel the bright snap of the 6th + 3rd combination ringing like a pedal steel guitar.',
        coachingTip:
          'Lightly staccato the upbeat notes so the beat-1 chord tones ring like bells.',
        improvPrompt:
          'Drone G Major Triad. Build phrases using the sparkling E (6th) sliding down to D (5th) and resolving to B (3rd) with vibrato.',
        measures: [
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's2:5 s2:3* s3:4* s2:3* s1:3* s2:3* s3:4* -', { 0: '6→5', 4: 'R (G)' }),
          buildLeadMeasure('C', 'Box 2 (2–5)', 2, 's1:3* s2:5* s3:5* s4:2* s4:5* s3:5* - .', { 1: '3 (E)', 3: '3 (E)' }),
          buildLeadMeasure('D', 'Box 2 (2–5)', 2, 's1:5* s2:7* s3:7* s4:4* s4:7* s3:7* - .', { 1: '3 (F#)', 3: '3 (F#)' }),
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:3H s3:4* s2:3* s4:5*~ - - . .', { 1: '3 (B)', 3: 'R (G)' }),
        ],
      },
    ],
  },
  {
    id: 'hy-04',
    code: 'HY-04',
    title: 'D7 Dominant Hybrid Connectors',
    pillar: 'major-minor-hybrid',
    key: 'D',
    scaleFlavor: 'hybrid',
    progressionSummary: 'D7 → G7 → A7 → D7',
    cagedBoxes: 'Box 1 (7–10 / 10–13)',
    difficulty: 3,
    paretoWhy:
      'In D7 blues, Major 3rd (F#) and b7 (C) create that classic ringing tritone sparkle — learning to blend them with Minor 3rd (F) lets you solo like Hendrix, Page, and T-Bone Walker.',
    listenForSummary:
      'Hear the crisp sparkle of F# (3rd) and C (b7) over D7 melting smoothly into B/F over G7 and C#/G over A7.',
    swingDefault: 0.18,
    stages: [
      {
        stageNumber: 1,
        title: 'Tritone Guide Targets',
        focusTag: '3rd & b7 Colors',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play the 3rd and b7th of each dominant 7th chord — that pair holds the entire magnetic tension of the blues.',
        coachingTip:
          'Listen closely to the 1-fret drops between chords!',
        measures: [
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's2:7*~ - - - s1:8*~ - - -', { 0: '3 (F#)', 4: 'b7 (C)' }),
          buildLeadMeasure('G7', 'Mid Neck (7–10)', 2, 's2:8* s4:9*~ - - s3:10*~ - - -', { 1: '3 (B)', 4: 'b7 (F)' }),
          buildLeadMeasure('A7', 'Mid Neck (7–10)', 2, 's3:6*~ - - - s2:8*~ - - -', { 0: '3 (C#)', 4: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's2:7*~ - - - s3:7*~ - - -', { 0: '3 (F#)', 4: 'R (D)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'b3 → 3 Slide Into Guide Tones',
        focusTag: 'Hybrid Voice-Leading',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Feel how every bar opens with a bluesy curl and lands on a razor-sharp dominant chord tone.',
        coachingTip:
          'Keep your wrist loose on the fret 6→7 and 9→10 shifts.',
        measures: [
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's2:6H s2:7* s1:8* s2:10* - s3:7*~ - .', { 1: 'b3→3 (F#)', 2: 'b7 (C)' }),
          buildLeadMeasure('G7', 'Mid Neck (7–10)', 2, 's3:10* s2:8* s2:6* s3:7* s4:9*~ - . .', { 0: 'b7 (F)', 2: 'b7 (F)' }),
          buildLeadMeasure('A7', 'Mid Neck (7–10)', 2, 's3:5H s3:6* s2:8* s1:9* - s2:8* s3:6* -', { 1: '3 (C#)', 2: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's2:6H s2:7* s3:7* s4:10* - s3:7*~ - .', { 1: '3 (F#)', 3: 'b7 (C)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'D7 Shuffle Feature Line',
        focusTag: 'Full Hybrid Solo',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Hear the interplay of F# (sweet), F (gritty), C (smoky), and A (open resonance) dancing over the changes.',
        coachingTip:
          'Accent beats 1 and 3 slightly to highlight the target chord tones.',
        measures: [
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's3:7* s2:6H s2:7* s1:8* s1:10* s1:8* s2:7* -', { 2: '3 (F#)', 3: 'b7 (C)' }),
          buildLeadMeasure('G7', 'Mid Neck (7–10)', 2, 's2:8* s3:10* s4:9* s3:7* s2:8* s1:7* - .', { 1: 'b7 (F)', 2: '3 (B)' }),
          buildLeadMeasure('A7', 'Mid Neck (7–10)', 2, 's1:9* s2:8* s3:6* s4:7* s3:6* s2:8* - .', { 0: '3 (C#)', 1: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's1:10* s1:8* s2:7* s3:7* s4:7*~ - - .', { 1: 'b7 (C)', 2: '3 (F#)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'High-Heat Turnaround & Improv',
        focusTag: 'Dominant Mastery',
        durationSec: 150,
        targetBpm: 104,
        listenFor:
          'Notice how C# → D (the last bar’s upbeat lift) pulls the ear powerfully back into the top of the loop.',
        coachingTip:
          'Use the pendulum metronome to nail the swung upbeat without rushing.',
        improvPrompt:
          'Drone D Dom 7th. Hammer F → F# (B:6→7), jump to C (e:8), then resolve calmly to D (e:10 or G:7).',
        measures: [
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's2:6H s2:7* s1:8* s1:10*~ - s2:10* s2:7* -', { 1: '3 (F#)', 3: 'R (D)' }),
          buildLeadMeasure('G7', 'Mid Neck (7–10)', 2, 's1:7* s2:8* s3:10* s4:9* s3:7* s2:8* - .', { 0: '3 (B)', 2: 'b7 (F)' }),
          buildLeadMeasure('A7', 'Mid Neck (7–10)', 2, 's1:9* s2:10* s2:8* s3:6* s4:7* s3:9* - .', { 0: '3 (C#)', 2: 'b7 (G)' }),
          buildLeadMeasure('D7', 'Mid Neck (7–10)', 2, 's2:6H s2:7* s3:7* s4:7*~ - - . .', { 1: '3 (F#)', 2: 'R (D)' }),
        ],
      },
    ],
  },
];
