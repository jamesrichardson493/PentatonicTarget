import type { LeadRoutine } from '../../types/guitar';
import { buildLeadMeasure } from '../tabBuilder';

/**
 * Pillar 2: Approaches & Bends (AP-01 .. AP-04)
 * Focus: Bends, slides, hammer-ons, pull-offs, and blue-note approaches into chord tones.
 */
export const PILLAR2_APPROACHES: LeadRoutine[] = [
  {
    id: 'ap-01',
    code: 'AP-01',
    title: 'Whole-Step Bend Into Target Tones',
    pillar: 'approaches-bends',
    key: 'A',
    scaleFlavor: 'minor',
    progressionSummary: 'Am7 → D7 → Am7 → E7',
    cagedBoxes: 'Box 1 (5–8)',
    difficulty: 2,
    paretoWhy:
      'Most blues and rock emotion comes from just two Box-1 bends: bending the 4th up to the 5th (G-string fret 7 → 9) and bending the b7th up to the Root (B-string fret 8 → 10).',
    listenForSummary:
      'Lock the top of every bend onto the exact pitch of the chord tone — listen for the "buzzing beats" to disappear when you hit pitch.',
    stages: [
      {
        stageNumber: 1,
        title: 'Target Pitch Reference',
        focusTag: 'Hear Before Bending',
        durationSec: 120,
        targetBpm: 68,
        listenFor:
          'Play the target note fretted first, memorize its ringing pitch, then bend smoothly right up into that identical pitch.',
        coachingTip:
          'Support every bend with 2 or 3 fingers behind the ring finger so your pitch control is rock solid.',
        measures: [
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's3:9* - - - s3:7b*~ - - -', { 0: 'Ref E (5)', 4: 'Bend→E (5)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's2:10* - - - s2:8b*~ - - -', { 0: 'Ref A (5)', 4: 'Bend→A (5)' }),
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's2:10* - - - s2:8b*~ - - -', { 0: 'Ref A (R)', 4: 'Bend→A (R)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's3:9* - - - s3:7b*~ - - -', { 0: 'Ref E (R)', 4: 'Bend→E (R)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Bend & Release Phrases',
        focusTag: 'Controlled Tension',
        durationSec: 150,
        targetBpm: 78,
        listenFor:
          'Notice the intense cry right before the pitch locks into E (5th of Am7) or A (5th of D7).',
        coachingTip:
          'Aim slightly low rather than sharp, then let your ear pull it dead-center into the drone.',
        measures: [
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's4:7* s3:5* s3:7b*~ - s3:7 s3:5* - .', { 2: '4→5 (E)', 5: 'b3 (C)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's3:7* s3:5 s2:8b*~ - s2:8 s3:7* - .', { 2: '→A (5)', 4: 'b7→' }),
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's3:5* s3:7b*~ - s2:5* s1:5*~ - - .', { 1: 'Bend→E', 3: '5 (E)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's2:7b*~ - s2:5* s3:7b*~ - s3:7 s4:7 -', { 0: '→G# (3)', 3: '→E (R)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'BB-Style Singing Bends',
        focusTag: 'Full Lead Line',
        durationSec: 180,
        targetBpm: 88,
        listenFor:
          'Hear the subtle quarter-step blues curl on the b3 (C, G-string fret 5) right next to the full-step bends hitting pure chord tones.',
        coachingTip:
          'Mute adjacent strings with your picking palm so only the singing bent string rings out.',
        measures: [
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's3:7b*~ - s2:5* s2:8b*~ - s1:5* s2:8 s2:5*', { 0: '→E (5)', 3: '→A (R)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's3:7* s2:7* s2:8b*~ - s2:8 s2:7* s3:7* -', { 1: '3 (F#)', 2: '→A (5)' }),
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's3:5qb* s3:7b*~ - s3:5* s4:7* - s3:5qb* s4:7*', { 0: 'Blues b3', 1: '→E (5)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's2:5* s2:7b* s1:7* - s2:5* s3:7b*~ - .', { 1: '→G# (3)', 2: '5 (B)', 5: '→E (R)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'High-E Climax Bend & Improv',
        focusTag: 'Peak Intensity',
        durationSec: 150,
        targetBpm: 98,
        listenFor:
          'Feel the dramatic soar when bending the high E string fret 8 (C → D, or up to the sweet b3 of D7).',
        coachingTip:
          'Save your highest bend for bar 3 or 4 so the solo builds an unforgettable arc.',
        improvPrompt:
          'Drone A Power 5th. Bend G-string fret 7 up to E (5th) and hold it 4 full beats — listen for the harmonic lock with the drone.',
        measures: [
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's3:7b* s2:5* s1:5*~ - s2:8b*~ - s1:5* -', { 0: '→E (5)', 4: '→A (R)' }),
          buildLeadMeasure('D7', 'Box 1 (5–8)', 2, 's1:8b* - s2:10* s1:8* - s2:7* s3:7* -', { 0: '→D (R)', 3: 'b7 (C)' }),
          buildLeadMeasure('Am7', 'Box 1 (5–8)', 2, 's2:8b*~ - s1:5* s2:8* s3:5qb* s4:7*~ - .', { 0: '→A (R)', 5: 'R (A)' }),
          buildLeadMeasure('E7', 'Box 1 (5–8)', 2, 's2:5* s3:7* s3:7b*~ - s4:7 s4:6* - -', { 2: '→E (R)', 5: '3 (G#)' }),
        ],
      },
    ],
  },
  {
    id: 'ap-02',
    code: 'AP-02',
    title: 'Gospel & Allman 2→3 Slides',
    pillar: 'approaches-bends',
    key: 'E',
    scaleFlavor: 'major',
    progressionSummary: 'E → A → B → E',
    cagedBoxes: 'Box 2 (4–7) / Open E',
    difficulty: 2,
    paretoWhy:
      'Sliding a whole step from the 2nd into the Major 3rd creates the warm, liquid vocal feel heard in Duane Allman, Derek Trucks, and classic soul guitar.',
    listenForSummary:
      'Listen for the bright "smile" that snaps open the instant your finger lands on G# (3 of E), C# (3 of A), and D# (3 of B).',
    stages: [
      {
        stageNumber: 1,
        title: 'Isolate the 2→3 Slide',
        focusTag: 'Vocal Intonation',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play the slide smoothly with zero gap between frets — imagine a human voice gliding up to the bright 3rd.',
        coachingTip:
          'Keep thumb pressure light on the back of the neck so slides glide effortlessly.',
        measures: [
          buildLeadMeasure('E', 'Mid Neck (4–7)', 2, 's4:4 s4:6/*~ - - s2:5* - - -', { 1: '2→3 (G#)', 4: 'R (E)' }),
          buildLeadMeasure('A', 'Mid Neck (4–7)', 2, 's3:4 s3:6/*~ - - s2:5* - - -', { 1: '2→3 (C#)', 4: '5 (E)' }),
          buildLeadMeasure('B', 'Mid Neck (4–7)', 2, 's3:6 s3:8/*~ - - s2:7* - - -', { 1: '2→3 (D#)', 4: '5 (F#)' }),
          buildLeadMeasure('E', 'Mid Neck (4–7)', 2, 's4:4 s4:6/*~ - - s4:2* - - -', { 1: '2→3 (G#)', 4: 'R (E)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Slide + Fifth Answer',
        focusTag: 'Call & Settle',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear the joyful lift of the slide followed by the calm, solid landing on the 5th or Root.',
        coachingTip:
          'Don’t slide fast like a hiccup — take a musical fraction of a beat to travel up into the 3rd.',
        measures: [
          buildLeadMeasure('E', 'Mid Neck (4–7)', 2, 's4:4 s4:6/* s3:4* - s2:5*~ - . .', { 1: '3 (G#)', 2: '5 (B)' }),
          buildLeadMeasure('A', 'Mid Neck (4–7)', 2, 's3:4 s3:6/* s2:5* - s3:6*~ - . .', { 1: '3 (C#)', 2: '5 (E)' }),
          buildLeadMeasure('B', 'Mid Neck (4–7)', 2, 's3:6 s3:8/* s2:7* - s4:9*~ - . .', { 1: '3 (D#)', 4: 'R (B)' }),
          buildLeadMeasure('E', 'Mid Neck (4–7)', 2, 's2:7 s2:9/* s1:7* - s2:5*~ - . .', { 1: '3 (G#)', 2: '5 (B)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Allman-Style Flowing Line',
        focusTag: 'Liquid Slides',
        durationSec: 180,
        targetBpm: 96,
        listenFor:
          'Listen to how the continuous slides weave E, A, and B into one seamless melody instead of 3 disconnected scales.',
        coachingTip:
          'Use your ring finger for slides up into major 3rds so your index finger naturally covers the Root and 5th behind it.',
        measures: [
          buildLeadMeasure('E', 'Box 2 (4–9)', 2, 's4:4 s4:6/* s3:4* s2:5* s2:7 s2:9/*~ - .', { 1: '3 (G#)', 5: '3 (G#)' }),
          buildLeadMeasure('A', 'Box 2 (4–9)', 2, 's2:5* s3:4 s3:6/* s2:5* s1:5*~ - s2:5* -', { 2: '3 (C#)', 4: 'R (A)' }),
          buildLeadMeasure('B', 'Box 2 (4–9)', 2, 's1:7* s2:7* s3:6 s3:8/* s2:7* s1:7*~ - .', { 3: '3 (D#)', 5: '5 (F#)' }),
          buildLeadMeasure('E', 'Box 2 (4–9)', 2, 's2:9*~ s2:7 s2:5* s3:4* s4:6* s4:2*~ - .', { 0: '3 (G#)', 5: 'R (E)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Grace-Note Slide & Improv',
        focusTag: 'Expressive Drive',
        durationSec: 150,
        targetBpm: 108,
        listenFor:
          'Feel the gospel swing when the slide kicks right on the upbeat and rings brightly through the downbeat.',
        coachingTip:
          'Add subtle wrist vibrato immediately upon arriving at the 3rd.',
        improvPrompt:
          'Set Drone to E Major Triad. Practice sliding into G# (3rd) on three different strings (D:4→6, B:7→9, e:2→4) and pause 2 full beats after each slide.',
        measures: [
          buildLeadMeasure('E', 'Open + Mid', 2, 's3:1* s3:4* s2:5* s2:7 s2:9/*~ - s1:7* -', { 0: '3 (G#)', 4: '3 (G#)' }),
          buildLeadMeasure('A', 'Open + Mid', 2, 's3:4 s3:6/* s2:5* s1:5* s1:7 s1:9/*~ - .', { 1: '3 (C#)', 5: '3 (C#)' }),
          buildLeadMeasure('B', 'Open + Mid', 2, 's1:7* s2:7* s3:8* s4:9* s3:8* s2:7* - -', { 2: '3 (D#)', 3: 'R (B)' }),
          buildLeadMeasure('E', 'Open + Mid', 2, 's2:9/* s2:7 s2:5* s3:4* s4:2*~ - - .', { 0: '3 (G#)', 4: 'R (E)' }),
        ],
      },
    ],
  },
  {
    id: 'ap-03',
    code: 'AP-03',
    title: 'Hammer-On Ornaments in C',
    pillar: 'approaches-bends',
    key: 'C',
    scaleFlavor: 'major',
    progressionSummary: 'C → F → G → C',
    cagedBoxes: 'Open + Box 2 (5–8)',
    difficulty: 2,
    paretoWhy:
      'Hammer-ons and pull-offs into chord tones give your phrasing crisp rhythmic sparkle (think Curtis Mayfield, John Mayer, and Jerry Garcia) without needing blistering picking speed.',
    listenForSummary:
      'Hear the sparkling snap of each hammer-on settling straight onto E (3 of C), A (3 of F), and B (3 of G).',
    stages: [
      {
        stageNumber: 1,
        title: 'Clean Hammer Targets',
        focusTag: 'Slur → Sustain',
        durationSec: 120,
        targetBpm: 76,
        listenFor:
          'Make sure the hammered target note rings just as loudly and clearly as the picked note before it.',
        coachingTip:
          'Snap your hammering finger down onto the fret right behind the metal fret wire.',
        measures: [
          buildLeadMeasure('C', 'Box 2 (5–8)', 2, 's2:3H s2:5* - - s3:5*~ - - -', { 1: '3 (E)', 4: 'R (C)' }),
          buildLeadMeasure('F', 'Box 2 (5–8)', 2, 's4:5H s4:7* - - s2:6*~ - - -', { 1: '3 (A)', 4: 'R (F)' }),
          buildLeadMeasure('G', 'Box 2 (5–8)', 2, 's4:5* s4:7H s4:9* - s2:8*~ - - -', { 2: '3 (B)', 4: 'R (G)' }),
          buildLeadMeasure('C', 'Box 2 (5–8)', 2, 's2:5* s2:8P s2:5* - s3:5*~ - - -', { 0: '3 (E)', 4: 'R (C)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Slur Pairs Across Changes',
        focusTag: '2→3 & 5→6 Flips',
        durationSec: 150,
        targetBpm: 88,
        listenFor:
          'Notice how a quick hammer-on from the 2nd into the 3rd makes even 4 notes sound lyrical and fluid.',
        coachingTip:
          'Avoid over-picking — let the fretting hand supply half the articulation.',
        measures: [
          buildLeadMeasure('C', 'Box 2 (5–8)', 2, 's3:5* s2:5* s2:8P s2:5* s3:5*~ - . .', { 0: 'R (C)', 1: '3 (E)' }),
          buildLeadMeasure('F', 'Box 2 (5–8)', 2, 's2:6* s3:5* s3:7H s4:7* - s3:5* - .', { 0: 'R (F)', 3: '3 (A)' }),
          buildLeadMeasure('G', 'Box 2 (5–8)', 2, 's3:7* s2:8* s2:6 s3:7* s4:9*~ - . .', { 0: '5 (D)', 4: '3 (B)' }),
          buildLeadMeasure('C', 'Box 2 (5–8)', 2, 's4:5* s3:5* s2:5* s2:8P s2:5* s3:5*~ - .', { 2: '3 (E)', 5: 'R (C)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Soulful C Major Line',
        focusTag: '16th Sparkle',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Listen for the buoyant vocal bounce created by quick hammer/pull pickups landing on steady 8th-note chord tones.',
        coachingTip:
          'Keep your pick hand relaxed and float right above the strings during legato runs.',
        measures: [
          buildLeadMeasure('C', 'Box 2 (5–8)', 4, 's4:5* - s3:5* - s2:5* - s2:8P s2:5* s3:5*~ - - - . . . .', { 0: 'G', 4: '3 (E)' }),
          buildLeadMeasure('F', 'Box 2 (5–8)', 4, 's3:5* - s4:7* - s3:5* - s2:6* - s1:5* - - - . . . .', { 0: 'R (F)', 8: '3 (A)' }),
          buildLeadMeasure('G', 'Box 2 (5–8)', 4, 's1:7* - s2:8* - s3:7* - s4:9* - s3:7* - - - . . . .', { 0: '3 (B)', 6: '3 (B)' }),
          buildLeadMeasure('C', 'Box 2 (5–8)', 4, 's2:5* - s2:8P s2:5* s3:5* - s4:5* - s3:5*~ - - - . . . .', { 0: '3 (E)', 8: 'R (C)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Bright Cadenza & Improv',
        focusTag: 'Velocity Control',
        durationSec: 150,
        targetBpm: 106,
        listenFor:
          'Compare your pure fretted attacks vs. hammered/pulled notes — aim for an effortless, even dynamic contour.',
        coachingTip:
          'Slow the tricky pull-off measure to 70% BPM until every fret speaks crystal clear.',
        improvPrompt:
          'Drone C Major Triad. Build phrases using ONLY hammer-on pairs followed by a sustained 3rd (E), 5th (G), or Root (C).',
        measures: [
          buildLeadMeasure('C', 'Box 2 (5–8)', 2, 's3:5* s2:5* s1:8* s1:5 s2:5* s3:5* - .', { 2: 'R (C)', 4: '3 (E)' }),
          buildLeadMeasure('F', 'Box 2 (5–8)', 2, 's1:5* s2:6* s3:5* s4:7* s3:5* s2:6* - .', { 0: '3 (A)', 1: 'R (F)' }),
          buildLeadMeasure('G', 'Box 2 (5–8)', 2, 's1:7* s2:8* s3:7* s4:5* s4:9* s3:7* - .', { 0: '3 (B)', 4: '3 (B)' }),
          buildLeadMeasure('C', 'Box 2 (5–8)', 2, 's2:5* s1:8* s1:5 s2:8 s2:5* s3:5*~ - -', { 0: '3 (E)', 5: 'R (C)' }),
        ],
      },
    ],
  },
  {
    id: 'ap-04',
    code: 'AP-04',
    title: 'Blue-Note (b5) Snaps Into the 5th',
    pillar: 'approaches-bends',
    key: 'G',
    scaleFlavor: 'minor',
    progressionSummary: 'G7 → C7 → G7 → D7',
    cagedBoxes: 'Box 1 (3–6)',
    difficulty: 2,
    paretoWhy:
      'Adding just ONE note — the flat 5th (b5) — transforms the 5-note minor pentatonic into the legendary Blues Scale. The trick is never stopping on it: always snap it into the 5th or 4th!',
    listenForSummary:
      'Hear the electric crunch of Db (b5 of G) instantly dissolving into velvet relief when it slides into D (5th of G).',
    stages: [
      {
        stageNumber: 1,
        title: 'Crunch → Release Test',
        focusTag: 'b5 Tension Ear',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play Db against the G7 drone and feel the sting; slide one fret up to D and feel your shoulders drop in relief.',
        coachingTip:
          'Use a quick half-step slide or hammer-on so the b5 acts as delicious seasoning, never the main dish.',
        measures: [
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's4:5* s3:6 s3:7/*~ - - - . .', { 1: 'b5 crunch', 2: '5 (D) relief' }),
          buildLeadMeasure('C7', 'Box 1 (3–6)', 2, 's3:5* s2:6 s2:8/*~ - - - . .', { 0: 'R (C)', 2: '5 (G)' }),
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's3:6 s3:5 s4:5*~ - - - . .', { 0: 'b5 fall', 2: 'R (G)' }),
          buildLeadMeasure('D7', 'Box 1 (3–6)', 2, 's3:7* s3:6 s4:7*~ - - - . .', { 0: 'R (D)', 2: '5 (A)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Classic Blues Scale Turn',
        focusTag: 'b5 Passing Move',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Notice how landing on beat 1 with a chord tone makes the spicy b5 inside the bar sound intentional and pro.',
        coachingTip:
          'Use your pinky on fret 6 of the G string (Db) for effortless sliding into fret 7 (D).',
        measures: [
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's4:5* s3:3 s3:5 s3:6 s3:7/*~ - . .', { 1: 'b3 curl', 4: '5 (D)' }),
          buildLeadMeasure('C7', 'Box 1 (3–6)', 2, 's3:5* s2:4 s2:5* s3:5* s4:5* - . .', { 0: 'R (C)', 2: '3 (E)' }),
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's2:6* s3:6 s3:5 s4:5*~ - . s3:3 -', { 0: 'b7 (F)', 3: 'R (G)' }),
          buildLeadMeasure('D7', 'Box 1 (3–6)', 2, 's3:7* s4:4* s4:7* s3:7* s2:7*~ - . .', { 1: '3 (F#)', 4: '3 (F#)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Gritty G7 Blues Lead',
        focusTag: 'Full Blues Line',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Track how every spicy chromatic note resolves immediately into a rock-solid R, b3, 3, 5, or b7.',
        coachingTip:
          'Try adding a slight palm-mute on the passing notes and opening up into a bright pick attack on the target notes.',
        measures: [
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's3:3qb s3:5 s3:6 s3:7/* s2:6* s3:5 s4:5* -', { 0: 'b3 curl', 3: '5 (D)', 6: 'R (G)' }),
          buildLeadMeasure('C7', 'Box 1 (3–6)', 2, 's3:5* s2:4 s2:5* s1:6* s2:6 s3:5* - .', { 0: 'R (C)', 2: '3 (E)', 3: 'b7 (Bb)' }),
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's1:3* s2:6* s3:6 s3:5 s3:3 s4:5*~ - .', { 0: 'R (G)', 4: 'b3 pass' }),
          buildLeadMeasure('D7', 'Box 1 (3–6)', 2, 's3:7* s2:7* s1:5* s2:7* s3:5* s4:7* - .', { 1: '3 (F#)', 4: 'b7 (C)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Swung Blues Gauntlet',
        focusTag: 'Shuffle Feel',
        durationSec: 150,
        targetBpm: 102,
        listenFor:
          'Notice how the shuffle bounce makes the b5 feel greasy and confident rather than harsh.',
        coachingTip:
          'Let your right hand swing gently with the pendulum arc.',
        improvPrompt:
          'Drone G Dom 7th. Use the b5 (Db) ONLY as a slide-up into D (5th) or slide-down into C → Bb → G. Keep half the bar silent!',
        measures: [
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's3:6 s3:7/* s2:6* s1:3* s2:6* s3:6 s3:5 s4:5*', { 1: '5 (D)', 3: 'R (G)' }),
          buildLeadMeasure('C7', 'Box 1 (3–6)', 2, 's3:5* s2:5* s1:6* s2:5* s3:5* s4:5* - .', { 1: '3 (E)', 2: 'b7 (Bb)' }),
          buildLeadMeasure('G7', 'Box 1 (3–6)', 2, 's3:3qb s4:5* s4:3* s5:5* s4:5*~ - . .', { 0: 'b3', 2: 'b7 (F)' }),
          buildLeadMeasure('D7', 'Box 1 (3–6)', 2, 's4:7* s3:5* s3:7* s2:7* s3:5* s4:7*~ - .', { 1: 'b7 (C)', 3: '3 (F#)' }),
        ],
      },
    ],
  },
];
