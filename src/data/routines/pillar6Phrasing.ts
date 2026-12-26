import type { LeadRoutine } from '../../types/guitar';
import { buildLeadMeasure } from '../tabBuilder';

/**
 * Pillar 6: Phrasing & Space (PH-01 .. PH-04)
 * Focus: Motifs, anticipations, triplets, and rhythmic storytelling over changes.
 */
export const PILLAR6_PHRASING: LeadRoutine[] = [
  {
    id: 'ph-01',
    code: 'PH-01',
    title: '3-Note Motif Storytelling in Em',
    pillar: 'phrasing-space',
    key: 'E',
    scaleFlavor: 'minor',
    progressionSummary: 'Em → Am → B7 → Em',
    cagedBoxes: 'Box 1 (12–15)',
    difficulty: 2,
    paretoWhy:
      'Great soloists rarely invent a new riff every bar — they play ONE simple 3-note rhythmic motif and shift its last note to target each new chord! Instant pro storytelling.',
    listenForSummary:
      'Follow the exact same "da-da-DA" rhythm across all 4 chords while only the ending chord tone morphs to paint Em, Am, B7, and home.',
    stages: [
      {
        stageNumber: 1,
        title: 'Plant the 3-Note Seed',
        focusTag: 'Motif Rhythm',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Repeat the rhythm "1 – & – 2" with generous silence after it. Notice how catchy and singable a 3-note idea becomes.',
        coachingTip:
          'Say the rhythm out loud: "Tell me NOW... tell me NOW..."',
        measures: [
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's3:12* s3:14 s2:12*~ - . . . .', { 2: '5 (B)' }),
          buildLeadMeasure('Am', 'Box 1 (12–15)', 2, 's3:12 s3:14 s2:13*~ - . . . .', { 2: 'b3 (C)' }),
          buildLeadMeasure('B7', 'Box 1 (12–15)', 2, 's3:12 s3:14 s2:12*~ - . . . .', { 2: 'R (B)' }),
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's3:12* s3:14 s4:14*~ - . . . .', { 2: 'R (E)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Call & Answer Echo',
        focusTag: 'Motif Variation',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear bar 1 pose a question on the 5th (B), bar 2 answer warmly on Am’s Root (A), and bar 3 tighten tension on B7’s 3rd (D#).',
        coachingTip:
          'Keep beat 4 silent — silence makes your motif sound composed, not rushed.',
        measures: [
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's3:12* s3:14 s2:12*~ - s3:12* s3:14 s4:14* .', { 2: '5 (B)', 6: 'R (E)' }),
          buildLeadMeasure('Am', 'Box 1 (12–15)', 2, 's3:12 s3:14 s2:13*~ - s2:13* s3:14* s3:12 .', { 2: 'b3 (C)', 5: 'R (A)' }),
          buildLeadMeasure('B7', 'Box 1 (12–15)', 2, 's3:14 s2:12* s1:14*~ - s2:12* s3:14* s4:13* .', { 2: '5 (F#)', 6: '3 (D#)' }),
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's3:12* s3:14 s2:12*~ - s4:14*~ - . .', { 2: '5 (B)', 4: 'R (E)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Develop It Up an Octave',
        focusTag: 'Emotional Lift',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Notice how moving the EXACT same rhythmic DNA up to the top two strings makes the solo feel like it is building to a chorus.',
        coachingTip:
          'Use steady vibrato on every long note that caps a 3-note cell.',
        measures: [
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's2:15 s1:12* s1:15*~ - . s2:15 s1:12* -', { 2: 'b3 (G)' }),
          buildLeadMeasure('Am', 'Box 1 (12–15)', 2, 's2:13* s1:12* s1:17*~ - . s2:13* s1:12* -', { 2: 'R (A)' }),
          buildLeadMeasure('B7', 'Box 1 (12–15)', 2, 's2:12* s1:14* s1:14*~ - . s2:12* s3:14* -', { 1: '5 (F#)', 6: 'b7 (A)' }),
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's1:15* s1:12* s2:12*~ - s3:12* s4:14*~ - .', { 2: '5 (B)', 5: 'R (E)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Master Motif Arc & Improv',
        focusTag: 'Vocal Silence',
        durationSec: 150,
        targetBpm: 104,
        listenFor:
          'Enjoy how memorable the solo feels with ZERO flashy shred — just razor-sharp rhythm and dead-center chord tones.',
        coachingTip:
          'If you ever run out of ideas in a jam, repeat your last 3 notes and change ONLY the last fret!',
        improvPrompt:
          'Drone E Minor Triad. Invent one 3-note rhythm. Repeat it 4 times in a row, shifting just the final note each bar.',
        measures: [
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's3:12* s3:14 s2:12*~ - . . . .', { 2: '5 (B)' }),
          buildLeadMeasure('Am', 'Box 1 (12–15)', 2, 's2:12 s2:13* s1:12*~ - . . . .', { 2: '5 (E)' }),
          buildLeadMeasure('B7', 'Box 1 (12–15)', 2, 's2:12* s1:14* s1:14*~ - . s2:12* s4:13* .', { 1: '5 (F#)', 6: '3 (D#)' }),
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's1:15* s1:12* s2:12* s3:12* s4:14*~ - - .', { 4: 'R (E)' }),
        ],
      },
    ],
  },
  {
    id: 'ph-02',
    code: 'PH-02',
    title: 'Beat-1 Anticipations in Am',
    pillar: 'phrasing-space',
    key: 'A',
    scaleFlavor: 'minor',
    progressionSummary: 'Am → F → C → G',
    cagedBoxes: 'Box 1/2 (5–8)',
    difficulty: 2,
    paretoWhy:
      'Hitting the new chord tone half a beat EARLY (on the "& of 4") creates irresistible forward propulsion — the secret sauce of funk, pop-rock, and jazz phrasing.',
    listenForSummary:
      'Feel the electric "push" when your target note arrives a hair before the chord actually drops on beat 1.',
    stages: [
      {
        stageNumber: 1,
        title: 'Feel the "& of 4" Push',
        focusTag: 'Anticipation Timing',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Play the target note right on the upbeat "&" and HOLD IT straight across the barline so it rings warmly as beat 1 hits.',
        coachingTip:
          'Tap your foot down on 4 and pluck on the upward bounce of your foot.',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's4:7*~ - - - . . . s2:6', { 0: 'R (A)', 7: 'Push F' }),
          buildLeadMeasure('F', 'Box 1 (5–8)', 2, '- - - . . . . s2:5', { 7: 'Push E' }),
          buildLeadMeasure('C', 'Box 1 (5–8)', 2, '- - - . . . . s1:7', { 7: 'Push B' }),
          buildLeadMeasure('G', 'Box 1 (5–8)', 2, '- - - . . . . s1:5', { 7: 'Push A' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Anticipation + Pentatonic Tail',
        focusTag: 'Syncopated Groove',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Notice how exciting the melody feels compared to square beat-1 landings!',
        coachingTip:
          'Hold the pushed note cleanly — don’t re-pick on beat 1!',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's3:5*~ - s3:7 s4:7* - . . s2:6', { 0: 'b3 (C)', 7: 'Push F' }),
          buildLeadMeasure('F', 'Box 1 (5–8)', 2, '- - s1:5* s2:6* s3:5* . . s2:5', { 2: '3 (A)', 7: 'Push E' }),
          buildLeadMeasure('C', 'Box 1 (5–8)', 2, '- - s2:8* s3:5* s4:5* . . s1:7', { 2: '5 (G)', 7: 'Push B' }),
          buildLeadMeasure('G', 'Box 1 (5–8)', 2, '- - s2:8* s3:7* s4:5* . . s1:5', { 2: 'R (G)', 7: 'Push A' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Syncopated Pop-Rock Lead',
        focusTag: 'Dynamic Push',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Lock your internal pulse to the metronome’s center crossing ("&") — feel the whole phrase glide effortlessly.',
        coachingTip:
          'Watch the sweeping pendulum pass vertical center (0°) — that is the exact push moment!',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's1:5*~ - s2:8 s2:5* s3:5* s4:7* . s2:6', { 0: 'R (A)', 7: 'Push F' }),
          buildLeadMeasure('F', 'Box 1 (5–8)', 2, '- s1:5* s2:6* s3:5* s4:7* - . s2:5', { 1: '3 (A)', 7: 'Push E' }),
          buildLeadMeasure('C', 'Box 1 (5–8)', 2, '- s2:8* s1:8* s2:5* s3:5* - . s1:7', { 2: 'R (C)', 7: 'Push B' }),
          buildLeadMeasure('G', 'Box 1 (5–8)', 2, '- s1:10* s2:8* s3:7* s4:9* - . s1:5', { 1: '5 (D)', 7: 'Push A' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Pocket Mastery & Improv',
        focusTag: 'Forward Momentum',
        durationSec: 150,
        targetBpm: 106,
        listenFor:
          'Compare straight beat-1 phrasing against pushed upbeats — your solos immediately sound twice as alive.',
        coachingTip:
          'Keep your picking hand moving gently in constant down-up 8ths.',
        improvPrompt:
          'Drone A Minor Triad. Play short phrases that START on the "& of 2" or "& of 4" and leave beat 1 completely open to ring!',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, '. s3:5* s2:5* s1:5*~ - s2:8 s2:5* .', { 3: 'R (A)' }),
          buildLeadMeasure('F', 'Box 1 (5–8)', 2, '. s2:6* s1:5* s2:6* s3:5* - . .', { 1: 'R (F)', 2: '3 (A)' }),
          buildLeadMeasure('C', 'Box 1 (5–8)', 2, '. s2:5* s2:8* s1:8*~ - s2:8* s2:5* .', { 1: '3 (E)', 3: 'R (C)' }),
          buildLeadMeasure('G', 'Box 1 (5–8)', 2, '. s1:7* s2:8* s3:7* s4:9*~ - . .', { 1: '3 (B)', 4: '3 (B)' }),
        ],
      },
    ],
  },
  {
    id: 'ph-03',
    code: 'PH-03',
    title: 'Triplet Question & Answer in D',
    pillar: 'phrasing-space',
    key: 'D',
    scaleFlavor: 'major',
    progressionSummary: 'D → Bm → G → A',
    cagedBoxes: 'Box 1/2 (7–10)',
    difficulty: 3,
    paretoWhy:
      'Switching from straight 8ths into rolling 12-slot triplets unlocks silky soul, slow-blues, and soaring rock phrasing — while still landing cleanly on every beat-1 chord tone.',
    listenForSummary:
      'Hear the rolling "1-trip-let, 2-trip-let" sway settle into long, ringing 3rds and Roots on beats 1 and 3.',
    stages: [
      {
        stageNumber: 1,
        title: 'Feel the Triplet Sway',
        focusTag: '3 Notes / Beat',
        durationSec: 120,
        targetBpm: 66,
        listenFor:
          'Switch your metronome to Triplet click. Hear each triplet roll right into the target chord tone on the downbeat.',
        coachingTip:
          'Count out loud: "ONE-trip-let TWO-hold THREE-trip-let FOUR-hold."',
        measures: [
          buildLeadMeasure('D', 'Box 1 (7–10)', 3, 's4:7* s3:7* s3:9 s2:7*~ - - - - - . . .', { 3: '3 (F#)' }),
          buildLeadMeasure('Bm', 'Box 1 (7–10)', 3, 's4:9* s3:7* s3:9 s2:7*~ - - - - - . . .', { 3: '5 (F#)' }),
          buildLeadMeasure('G', 'Box 1 (7–10)', 3, 's4:9* s3:7* s2:7 s2:8*~ - - - - - . . .', { 3: 'R (G)' }),
          buildLeadMeasure('A', 'Box 1 (7–10)', 3, 's4:7* s3:6* s3:9 s2:10*~ - - - - - . . .', { 3: 'R (A)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Rolling Hammer Triplets',
        focusTag: 'Liquid Flow',
        durationSec: 150,
        targetBpm: 76,
        listenFor:
          'Hear the silky gospel roll when each beat starts with a crisp target note and cascades gently through pentatonic notes.',
        coachingTip:
          'Use gentle legato hammers so triplets sound smooth and round, never stiff.',
        measures: [
          buildLeadMeasure('D', 'Box 1 (7–10)', 3, 's2:7* s2:10 s2:7* s3:7* - - s4:7*~ - - . . .', { 0: '3 (F#)', 3: 'R (D)' }),
          buildLeadMeasure('Bm', 'Box 1 (7–10)', 3, 's2:7* s2:10 s2:7* s3:7* - - s4:9*~ - - . . .', { 0: '5 (F#)', 6: 'R (B)' }),
          buildLeadMeasure('G', 'Box 1 (7–10)', 3, 's2:8* s1:7* s2:8* s3:7* - - s4:9*~ - - . . .', { 0: 'R (G)', 6: '3 (B)' }),
          buildLeadMeasure('A', 'Box 1 (7–10)', 3, 's2:10* s1:9* s2:10* s3:9* - - s4:7*~ - - . . .', { 0: 'R (A)', 1: '3 (C#)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Slow-Soul Triplet Solo',
        focusTag: 'Expressive 12/8',
        durationSec: 180,
        targetBpm: 84,
        listenFor:
          'Notice how warm and vocal the entire progression sounds when every triplet wave peaks on a sweet 3rd.',
        coachingTip:
          'Keep your pick depth shallow so your wrist glides smoothly across all three triplets.',
        measures: [
          buildLeadMeasure('D', 'Box 1 (7–10)', 3, 's3:7* s3:9 s2:7* s1:10* s1:7 s2:10 s2:7*~ - - . . .', { 2: '3 (F#)', 3: 'R (D)' }),
          buildLeadMeasure('Bm', 'Box 1 (7–10)', 3, 's2:7* s1:7* s1:10* s2:10 s2:7* s3:7* - - - . . .', { 1: 'R (B)', 4: '5 (F#)' }),
          buildLeadMeasure('G', 'Box 1 (7–10)', 3, 's3:7* s2:8* s1:7* s1:10* s2:8* s3:7* - - - . . .', { 2: '3 (B)', 3: '5 (D)' }),
          buildLeadMeasure('A', 'Box 1 (7–10)', 3, 's2:10* s1:9* s1:12* s2:10* s3:9* s4:7*~ - - - . . .', { 1: '3 (C#)', 5: 'R (A)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'High-Finish Triplet Improv',
        focusTag: '12/8 Freedom',
        durationSec: 150,
        targetBpm: 94,
        listenFor:
          'Let the triplet pulse rock gently like a slow boat on water — calm, deep, and confident.',
        coachingTip:
          'Breathe out on every beat 3 rest and prepare your next target chord tone mentally.',
        improvPrompt:
          'Set Metronome to Triplet + Drone D Major. Play one rolling 3-note triplet pickup leading into a 3-beat sustained F# (3rd) or A (5th).',
        measures: [
          buildLeadMeasure('D', 'Box 1 (7–10)', 3, 's1:10* s1:7 s2:10 s2:7*~ - - s3:7* s3:9 s2:7* - - -', { 0: 'R (D)', 3: '3 (F#)' }),
          buildLeadMeasure('Bm', 'Box 1 (7–10)', 3, 's1:7* s2:10 s2:7* s3:7* - - s4:9*~ - - . . .', { 0: 'R (B)', 6: 'R (B)' }),
          buildLeadMeasure('G', 'Box 1 (7–10)', 3, 's1:7* s2:8* s3:7* s4:9* - - s3:7* s2:8*~ - - - .', { 0: '3 (B)', 7: 'R (G)' }),
          buildLeadMeasure('A', 'Box 1 (7–10)', 3, 's1:9* s2:10* s3:9* s4:7*~ - - - - - . . .', { 0: '3 (C#)', 3: 'R (A)' }),
        ],
      },
    ],
  },
  {
    id: 'ph-04',
    code: 'PH-04',
    title: 'The 10-Minute Mastery Gauntlet',
    pillar: 'phrasing-space',
    key: 'C',
    scaleFlavor: 'hybrid',
    progressionSummary: 'Am → Dm → G7 → C',
    cagedBoxes: 'Box 1 + Box 2 (5–10)',
    difficulty: 3,
    paretoWhy:
      'Combines EVERY high-ROI skill at once: beat-1 chord-tone anchors, bends, slides, hammer-ons, hybrid colors, 2-box shifting, and rhythmic space over the classic ii–V–I progression.',
    listenForSummary:
      'Hear the full story unfold: dark Am anchors → aching F/D lift on Dm → spicy B/F tritone pull on G7 → golden release home to C!',
    stages: [
      {
        stageNumber: 1,
        title: 'Four-Chord Compass Check',
        focusTag: 'Pure Guide Tones',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Before unleashing bends or fast notes, lock your ear onto the pure harmonic magnet pulling Am → Dm → G7 → C.',
        coachingTip:
          'Listen especially closely to G7’s B + F resolving smoothly into C’s E + C.',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's3:5*~ - - - s4:7*~ - - -', { 0: 'b3 (C)', 4: 'R (A)' }),
          buildLeadMeasure('Dm', 'Box 1 (5–8)', 2, 's2:6*~ - - - s3:7*~ - - -', { 0: 'b3 (F)', 4: 'R (D)' }),
          buildLeadMeasure('G7', 'Box 1 (5–8)', 2, 's1:7*~ - - - s2:6*~ - - -', { 0: '3 (B)', 4: 'b7 (F)' }),
          buildLeadMeasure('C', 'Box 1 (5–8)', 2, 's1:8*~ - - - s2:5*~ - - -', { 0: 'R (C)', 4: '3 (E)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Approaches + Silence',
        focusTag: 'Expressive Control',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear every bend, slide, and pull-off speak directly toward the next chord tone.',
        coachingTip:
          'Guard beat 4 with deliberate silence — make the listener lean forward.',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's4:7* s3:5*H s3:7 s2:5*~ - . . .', { 1: 'b3 (C)', 3: '5 (E)' }),
          buildLeadMeasure('Dm', 'Box 1 (5–8)', 2, 's3:7* s2:6* s1:5* - s2:6*~ - . .', { 1: 'b3 (F)', 4: 'b3 (F)' }),
          buildLeadMeasure('G7', 'Box 1 (5–8)', 2, 's2:6* s1:7* s1:10* - s1:7*~ - . .', { 0: 'b7 (F)', 1: '3 (B)' }),
          buildLeadMeasure('C', 'Box 1 (5–8)', 2, 's1:8*~ - s2:8* s2:5* s3:5*~ - . .', { 0: 'R (C)', 4: 'R (C)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Full Studio Gauntlet Line',
        focusTag: 'All Skills Combined',
        durationSec: 180,
        targetBpm: 94,
        listenFor:
          'Feel the seamless blend of Box 1 → Box 2 slides, bending tension, tritone magnetism, and singing resolution.',
        coachingTip:
          'Don’t tense up as tempo rises — lighten your grip and trust your ear.',
        measures: [
          buildLeadMeasure('Am', 'Box 1+2 (5–10)', 2, 's4:7* s3:5* s3:7b* s2:5* s2:8 s3:5* - .', { 2: 'Bend→E (5)', 4: 'b7 color' }),
          buildLeadMeasure('Dm', 'Box 1+2 (5–10)', 2, 's3:7* s2:6* s2:8 s2:10/* s1:10* s2:10* - .', { 1: 'b3 (F)', 3: '5 (A)', 4: 'R (D)' }),
          buildLeadMeasure('G7', 'Box 1+2 (5–10)', 2, 's1:10* s1:7* s2:8* s2:6* s3:7* s4:9*~ - .', { 1: '3 (B)', 3: 'b7 (F)', 5: '3 (B)' }),
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's3:5* s3:7 s3:9/* s2:8* s1:8*~ - - .', { 2: '3 (E)', 4: 'R (C)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Performance Speed & Free Solo',
        focusTag: 'Final Graduation',
        durationSec: 150,
        targetBpm: 106,
        listenFor:
          'Play this as a true performance — listen to the whole band in your head and let every target note shine like a beacon.',
        coachingTip:
          'Once you nail this cleanly at 100%, switch the drone to Follow Tab Chords and improvise 4 free bars!',
        improvPrompt:
          'Final Challenge: Drone "Follow Tab Chords" or C Major. Improvise 8 bars combining 1 bend, 1 slide into a 3rd, 1 motif repeat, and 2 full beats of silence.',
        measures: [
          buildLeadMeasure('Am', 'Box 1+2 (5–10)', 2, 's3:7b* s2:5* s1:5*~ - s2:8 s2:5* s3:5* -', { 0: '→E (5)', 2: 'R (A)' }),
          buildLeadMeasure('Dm', 'Box 1+2 (5–10)', 2, 's2:6* s1:5* s1:10*~ - s2:10* s2:6* s3:7* -', { 0: 'b3 (F)', 2: 'R (D)' }),
          buildLeadMeasure('G7', 'Box 1+2 (5–10)', 2, 's1:7* s2:6* s3:7* s4:9* s3:7* s1:7*~ - .', { 0: '3 (B)', 1: 'b7 (F)', 5: '3 (B)' }),
          buildLeadMeasure('C', 'Box 1+2 (5–10)', 2, 's1:8*~ - s2:8* s3:9* s4:10*~ - - .', { 0: 'R (C)', 3: '3 (E)', 4: 'R (C)' }),
        ],
      },
    ],
  },
];
