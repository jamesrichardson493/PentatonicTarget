import type { LeadRoutine } from '../../types/guitar';
import { buildLeadMeasure } from '../tabBuilder';

/**
 * Pillar 1: Chord-Tone Anchors (CT-01 .. CT-04)
 * Focus: Lock downbeats onto R, 3/b3, and 5 in E, G, A, D.
 */
export const PILLAR1_ANCHORS: LeadRoutine[] = [
  {
    id: 'ct-01',
    code: 'CT-01',
    title: 'Em Beat-1 Target Anchors',
    pillar: 'chord-tone-anchors',
    key: 'E',
    scaleFlavor: 'minor',
    progressionSummary: 'Em → C → G → D',
    cagedBoxes: 'Open + Box 1 (0–3 / 12–15)',
    difficulty: 1,
    paretoWhy:
      'One minor pentatonic shape contains core chord tones for all four chords of the #1 rock progression. Landing on beat 1 turns "noodling" into instant songcraft.',
    listenForSummary:
      'Hear G (b3 of Em) bloom into C (R) and E (3 of C), lock into G (R) and B (3 of G), then settle brightly on F# / A over D.',
    stages: [
      {
        stageNumber: 1,
        title: 'Ear Anchor Map',
        focusTag: 'Beat-1 Chord Tones',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Hold each starred note for two beats. Notice how G feels soulful on Em, warm and bright on C (it is the 5th), and pure home on G.',
        coachingTip:
          'Don’t rush to the next note. Let your ear absorb the chord color ringing underneath each anchor.',
        measures: [
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's3:12*~ - - - s4:14* - - -', { 0: 'b3 (G)', 4: 'R (E)' }),
          buildLeadMeasure('C', 'Box 1 (12–15)', 2, 's3:12* - - - s2:13*~ - - -', { 0: '5 (G)', 4: 'R (C)' }),
          buildLeadMeasure('G', 'Box 1 (12–15)', 2, 's2:12*~ - - - s3:12* - - -', { 0: '3 (B)', 4: 'R (G)' }),
          buildLeadMeasure('D', 'Box 1 (12–15)', 2, 's3:14* - - - s2:15*~ - - -', { 0: '5 (A)', 4: 'R (D)' }),
        ],
      },
      {
        stageNumber: 2,
        title: '2-Note Pentatonic Pickups',
        focusTag: 'Approach → Land',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Listen for the tension on beat 4 lifting gently into the sweet resolution of beat 1 of the next chord.',
        coachingTip:
          'Pick pickups lightly and give the starred chord tone extra warmth and finger vibrato.',
        measures: [
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's3:12*~ - - . s3:14 s2:12* - -', { 0: 'b3 (G)', 5: '5 (B)' }),
          buildLeadMeasure('C', 'Box 1 (12–15)', 2, 's2:13*~ - - . s2:15 s1:12* - -', { 0: 'R (C)', 5: '3 (E)' }),
          buildLeadMeasure('G', 'Box 1 (12–15)', 2, 's1:15*~ - - . s2:15 s2:12* - -', { 0: 'R (G)', 5: '3 (B)' }),
          buildLeadMeasure('D', 'Box 1 (12–15)', 2, 's2:15*~ - - . s3:14 s4:12* - -', { 0: 'R (D)', 5: 'R (D)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Full Targeted Phrase',
        focusTag: 'Guitar Pro Line',
        durationSec: 180,
        targetBpm: 96,
        listenFor:
          'Notice how the entire line stays in the E minor pentatonic neighborhood yet clearly calls out every chord change.',
        coachingTip:
          'Keep your index finger anchored at fret 12. Only shift lightly for the C (fret 13) and B (fret 12) targets.',
        measures: [
          buildLeadMeasure('Em', 'Box 1 (12–15)', 2, 's4:14* s3:12* s3:14 s2:12* - s2:15 s2:12* -', { 0: 'R', 1: 'b3', 3: '5' }),
          buildLeadMeasure('C', 'Box 1 (12–15)', 2, 's2:13*~ - s1:12* s2:13* s3:12* - . s3:14', { 0: 'R (C)', 2: '3 (E)' }),
          buildLeadMeasure('G', 'Box 1 (12–15)', 2, 's2:12*~ - s3:12* s4:12 s3:12* - s2:15 s1:15*', { 0: '3 (B)', 7: 'R (G)' }),
          buildLeadMeasure('D', 'Box 1 (12–15)', 2, 's1:14*~ - s2:15* s3:14* - - . .', { 0: '3 (F#)', 2: 'R (D)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Octave Drop & Drone Improv',
        focusTag: 'Open Position Transfer',
        durationSec: 150,
        targetBpm: 108,
        listenFor:
          'Compare the woody open-string resonance in frets 0–3 to the singing upper register at fret 12.',
        coachingTip:
          'Let open strings ring slightly against fretted target notes for classic stadium-rock sustain.',
        improvPrompt:
          'Switch the drone to E Power 5th (or Follow Tab Chords). Play ONLY 3 notes per bar, but force beat 1 of every bar to be a starred chord tone.',
        measures: [
          buildLeadMeasure('Em', 'Open Box 1 (0–3)', 2, 's4:2* s3:0* s3:2 s2:0* - s1:0* - -', { 0: 'R', 1: 'b3', 3: '5' }),
          buildLeadMeasure('C', 'Open Box 1 (0–3)', 2, 's2:1*~ - s1:0* s2:1* s3:0* - . .', { 0: 'R (C)', 2: '3 (E)' }),
          buildLeadMeasure('G', 'Open Box 1 (0–3)', 2, 's2:0* s3:0* s3:2 s2:0* s1:3*~ - - .', { 0: '3 (B)', 4: 'R (G)' }),
          buildLeadMeasure('D', 'Open Box 1 (0–3)', 2, 's1:2*~ - s2:3* s3:2* - s4:0* - -', { 0: '3 (F#)', 5: 'R (D)' }),
        ],
      },
    ],
  },
  {
    id: 'ct-02',
    code: 'CT-02',
    title: 'Sweet Major 3rds in G',
    pillar: 'chord-tone-anchors',
    key: 'G',
    scaleFlavor: 'major',
    progressionSummary: 'G → C → D → G',
    cagedBoxes: 'Open + Box 2 (0–5)',
    difficulty: 1,
    paretoWhy:
      'Targeting the Major 3rd (instead of just the Root) is the #1 80/20 hack separating melodic soloists from scale runners.',
    listenForSummary:
      'Listen for the bright, golden glow of B on G, E on C, and F# on D — each 3rd sits right under your fingertips.',
    stages: [
      {
        stageNumber: 1,
        title: 'Find Every Major 3rd',
        focusTag: '3rd Target Map',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Against the G drone, B (3rd) sounds sunlit and sweet. Watch how shifting a single fret reveals the 3rd of C and D.',
        coachingTip:
          'Use gentle vibrato on every 3rd and hum the pitch quietly while you play it.',
        measures: [
          buildLeadMeasure('G', 'Open/Pos 2', 2, 's2:0*~ - - - s3:4*~ - - -', { 0: '3 (B)', 4: '3 (B)' }),
          buildLeadMeasure('C', 'Open/Pos 2', 2, 's4:2*~ - - - s1:0*~ - - -', { 0: '3 (E)', 4: '3 (E)' }),
          buildLeadMeasure('D', 'Open/Pos 2', 2, 's4:4*~ - - - s1:2*~ - - -', { 0: '3 (F#)', 4: '3 (F#)' }),
          buildLeadMeasure('G', 'Open/Pos 2', 2, 's1:3*~ - - - s3:0*~ - - -', { 0: 'R (G)', 4: 'R (G)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Slide Into the 3rd',
        focusTag: '2 → 3 Lift',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'The whole-step slide from 2 up to 3 creates instant vocal expression — the signature sound of gospel, country, and jam bands.',
        coachingTip:
          'Hear the destination 3rd in your head before your finger leaves the starting fret.',
        measures: [
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:2 s3:4/*~ - - s2:3 s1:3* - -', { 1: '2→3 (B)', 5: 'R (G)' }),
          buildLeadMeasure('C', 'Box 2 (2–5)', 2, 's2:3 s2:5/*~ - - s1:3 s1:0* - -', { 1: '2→3 (E)', 5: '3 (E)' }),
          buildLeadMeasure('D', 'Box 2 (2–5)', 2, 's2:5 s2:7/*~ - - s3:7* - - -', { 1: '2→3 (F#)', 4: 'R (D)' }),
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:2 s3:4/*~ - - s4:5* - - -', { 1: '2→3 (B)', 4: 'R (G)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'G Major Singing Line',
        focusTag: 'Full Phrase',
        durationSec: 180,
        targetBpm: 96,
        listenFor:
          'Trace how every beat 1 glows with a warm 3rd or Root while 8th-note pentatonic connectors glue the bars together.',
        coachingTip:
          'Keep your picking hand relaxed — emphasize target notes by leaning into the string slightly.',
        measures: [
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:4*~ - s2:3 s1:3* - s2:5 s2:3 s3:4*', { 0: '3 (B)', 3: 'R (G)' }),
          buildLeadMeasure('C', 'Box 2 (2–5)', 2, 's2:5*~ - s3:5* s4:5* - s3:5 s2:5* -', { 0: '3 (E)', 2: 'R (C)' }),
          buildLeadMeasure('D', 'Box 2 (2–5)', 2, 's2:7*~ - s3:7* s4:4* - s4:7* s3:7* -', { 0: '3 (F#)', 3: '3 (F#)' }),
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's3:4*~ - s3:2 s4:5* - s4:2 s5:2 s6:3*', { 0: '3 (B)', 7: 'R (G)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Double-Up Tempo & Improv',
        focusTag: 'Flow State',
        durationSec: 150,
        targetBpm: 112,
        listenFor:
          'Even at faster tempos, the chord changes stay unmistakable because beats 1 and 3 keep hitting 3rds and Roots.',
        coachingTip:
          'If a phrase gets sloppy above 104 BPM, drop to 85% speed — clean targeting beats fast mush every time.',
        improvPrompt:
          'Set the Drone to G Major Triad. Play a 2-bar call ending on the 2nd (A), then answer by sliding A → B (the golden 3rd) and letting it ring.',
        measures: [
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's4:5* s3:2 s3:4/* s2:3 s1:3* s2:5 s2:3 s3:4*', { 2: '3 (B)' }),
          buildLeadMeasure('C', 'Box 2 (2–5)', 2, 's2:5* s3:5* s3:2 s4:5* - s3:5 s2:5* s2:3', { 0: '3 (E)' }),
          buildLeadMeasure('D', 'Box 2 (2–5)', 2, 's3:7* s2:7* s2:5 s3:7* - s2:7* s1:5* -', { 1: '3 (F#)', 6: '5 (A)' }),
          buildLeadMeasure('G', 'Box 2 (2–5)', 2, 's1:3* s2:3 s3:4* s3:2 s4:5*~ - - .', { 0: 'R (G)', 4: 'R (G)' }),
        ],
      },
    ],
  },
  {
    id: 'ct-03',
    code: 'CT-03',
    title: 'A Minor Box-1 Pivot Points',
    pillar: 'chord-tone-anchors',
    key: 'A',
    scaleFlavor: 'minor',
    progressionSummary: 'Am → Dm → Em → Am',
    cagedBoxes: 'Box 1 (5–8)',
    difficulty: 1,
    paretoWhy:
      'Every guitarist already knows Box 1 at fret 5. Mapping which fret inside Box 1 belongs to Am, Dm, and Em instantly multiplies your fluency with zero new shapes.',
    listenForSummary:
      'Hear the same 5th-fret box shift gravity: C (b3) anchors Am, F/D anchors Dm, and G/E anchors Em.',
    stages: [
      {
        stageNumber: 1,
        title: 'Box-1 Gravity Map',
        focusTag: 'Shared Fret Anchors',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Listen to how fret 5 on the G string (C) cries softly over Am, while fret 7 on the G string (D) snaps into total stability on Dm.',
        coachingTip:
          'Keep all four fingers hovering one-per-fret over frets 5–8.',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's3:5*~ - - - s4:7*~ - - -', { 0: 'b3 (C)', 4: 'R (A)' }),
          buildLeadMeasure('Dm', 'Box 1 (5–8)', 2, 's3:7*~ - - - s2:6*~ - - -', { 0: 'R (D)', 4: 'b3 (F)' }),
          buildLeadMeasure('Em', 'Box 1 (5–8)', 2, 's2:5*~ - - - s3:7~ s2:8* - -', { 0: 'R (E)', 5: 'b3 (G)' }),
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's1:5*~ - - - s4:7*~ - - -', { 0: 'R (A)', 4: 'R (A)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Pivot Across Beat 1',
        focusTag: 'Minimal Motion',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Notice how tiny one-string hops make your solo sound deliberate and deeply connected to the harmony.',
        coachingTip:
          'Use alternate picking (D/U) on pairs of 8th notes so timing stays effortless.',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's4:7* s3:5* s3:7 s2:5* - . s3:5 s3:7', { 0: 'R (A)', 1: 'b3 (C)', 3: '5 (E)' }),
          buildLeadMeasure('Dm', 'Box 1 (5–8)', 2, 's3:7*~ - s2:6* s2:8 s3:7* - . s2:5', { 0: 'R (D)', 2: 'b3 (F)' }),
          buildLeadMeasure('Em', 'Box 1 (5–8)', 2, 's2:5*~ - s2:8* s1:7* - . s2:8 s2:5', { 0: 'R (E)', 2: 'b3 (G)', 3: '5 (B)' }),
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's1:5*~ - s2:8 s2:5* s3:5* s4:7* - -', { 0: 'R (A)', 5: 'R (A)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Box-1 Targeted Solo',
        focusTag: 'Expressive Lead',
        durationSec: 180,
        targetBpm: 96,
        listenFor:
          'Listen for the emotional lift on Dm when we introduce the F (fret 6, B string) — that single color note defines the IV chord.',
        coachingTip:
          'Roll your ring finger cleanly between D and G strings at fret 7 without letting both notes bleed together.',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's4:7* s3:5*H s3:7 s2:5* - s2:8 s2:5* s3:5*', { 0: 'R', 1: 'b3', 3: '5' }),
          buildLeadMeasure('Dm', 'Box 1 (5–8)', 2, 's3:7*~ - s2:6* s1:5* - s2:6* s3:7* s2:5', { 0: 'R (D)', 2: 'b3 (F)' }),
          buildLeadMeasure('Em', 'Box 1 (5–8)', 2, 's2:5*~ - s1:7* s2:8* - s1:7* s2:5* s3:7', { 0: 'R (E)', 2: '5 (B)' }),
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's3:5* s3:7P s3:5* s4:7* - s3:5* s4:7*~ -', { 0: 'b3 (C)', 3: 'R (A)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Space & Vibrato Mastery',
        focusTag: 'Vocal Phrasing',
        durationSec: 150,
        targetBpm: 108,
        listenFor:
          'Compare the silent gaps on beat 4 with the previous dense bar. Space makes your target notes feel twice as huge.',
        coachingTip:
          'Play cleanly and leave silence at the end of every 2-bar statement like a singer taking a breath.',
        improvPrompt:
          'Drone A Minor Triad. Stay strictly in frets 5–8 and build a 4-bar solo where every single bar ends on a long, singing Root or b3.',
        measures: [
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's1:5*~ - s1:8* s2:5* - . . .', { 0: 'R (A)', 2: 'b3 (C)' }),
          buildLeadMeasure('Dm', 'Box 1 (5–8)', 2, 's2:6*~ - s3:7* s4:7* - . . .', { 0: 'b3 (F)', 2: 'R (D)' }),
          buildLeadMeasure('Em', 'Box 1 (5–8)', 2, 's2:8* s1:7* - s2:5*~ - . s2:8 s1:7', { 0: 'b3 (G)', 1: '5 (B)' }),
          buildLeadMeasure('Am', 'Box 1 (5–8)', 2, 's1:5*~ - - s2:8 s2:5* s3:5* s4:7*~ -', { 0: 'R (A)', 6: 'R (A)' }),
        ],
      },
    ],
  },
  {
    id: 'ct-04',
    code: 'CT-04',
    title: 'D Major Call & Response',
    pillar: 'chord-tone-anchors',
    key: 'D',
    scaleFlavor: 'major',
    progressionSummary: 'D → G → A → D',
    cagedBoxes: 'Open + Box 2 (2–5 / 7–10)',
    difficulty: 1,
    paretoWhy:
      'Open-position and 7th-fret D Major pentatonic give you shimmering country-rock and acoustic lead tones built straight around your D, G, and A open chord grips.',
    listenForSummary:
      'Hear the sparkling triangle of F# (3rd of D), B (3rd of G), and C# (3rd of A) singing above the open D drone.',
    stages: [
      {
        stageNumber: 1,
        title: 'Triad Skeletons',
        focusTag: 'Root & 3rd Pairs',
        durationSec: 120,
        targetBpm: 72,
        listenFor:
          'Notice how warm and vocal each two-note Root–3rd pair sounds before adding any passing notes.',
        coachingTip:
          'Visualize the little D/G/A chord shapes right beneath your lead fingers.',
        measures: [
          buildLeadMeasure('D', 'Mid Neck (7–10)', 2, 's4:7*~ - s3:7* - s2:7*~ - - -', { 0: '5 (A)', 2: 'R (D)', 4: '3 (F#)' }),
          buildLeadMeasure('G', 'Mid Neck (7–10)', 2, 's4:9*~ - s3:7* - s2:8*~ - - -', { 0: '3 (B)', 2: '5 (D)', 4: 'R (G)' }),
          buildLeadMeasure('A', 'Mid Neck (7–10)', 2, 's4:7*~ - s3:9* - s2:10*~ - - -', { 0: 'R (A)', 2: '5 (E)', 4: 'R (A)' }),
          buildLeadMeasure('D', 'Mid Neck (7–10)', 2, 's2:7*~ - s3:7* - s4:7*~ - - -', { 0: '3 (F#)', 2: 'R (D)', 4: '5 (A)' }),
        ],
      },
      {
        stageNumber: 2,
        title: 'Pentatonic Call Phrases',
        focusTag: 'Open D Box',
        durationSec: 150,
        targetBpm: 84,
        listenFor:
          'Hear the upbeat bounce when the 2nd (E) resolves up to F# (3rd of D), and A leads into B (3rd of G).',
        coachingTip:
          'Let your pick float cleanly across adjacent strings with zero tension in your forearm.',
        measures: [
          buildLeadMeasure('D', 'Box 1 (7–10)', 2, 's3:7* s3:9 s2:7*~ - . s2:10 s2:7* -', { 0: 'R (D)', 2: '3 (F#)' }),
          buildLeadMeasure('G', 'Box 1 (7–10)', 2, 's2:8*~ - s3:7* s4:9* - . s3:7 s2:8*', { 0: 'R (G)', 3: '3 (B)' }),
          buildLeadMeasure('A', 'Box 1 (7–10)', 2, 's2:10*~ - s3:9* s4:7* - . s3:6* s3:9*', { 0: 'R (A)', 6: '3 (C#)' }),
          buildLeadMeasure('D', 'Box 1 (7–10)', 2, 's3:7*~ - s2:7* s1:10* - s1:7 s2:10 s2:7*', { 0: 'R (D)', 2: '3 (F#)' }),
        ],
      },
      {
        stageNumber: 3,
        title: 'Bright Acoustic Lead Line',
        focusTag: 'Connected Line',
        durationSec: 180,
        targetBpm: 96,
        listenFor:
          'Listen to the question-and-answer rhythm: bar 1 lifts up to the bright 3rd, bar 2 answers downward to the Root.',
        coachingTip:
          'Accent every beat 1 slightly so the harmony feels effortless and grounded.',
        measures: [
          buildLeadMeasure('D', 'Box 1 (7–10)', 2, 's4:7* s3:7* s3:9 s2:7* - s1:7 s1:10* -', { 2: '2→', 3: '3 (F#)', 6: 'R (D)' }),
          buildLeadMeasure('G', 'Box 1 (7–10)', 2, 's2:8*~ - s1:7* s2:8* s3:7* s4:9* - .', { 0: 'R (G)', 2: '3 (B)' }),
          buildLeadMeasure('A', 'Box 1 (7–10)', 2, 's3:9* s2:10* s1:9* - s2:10* s3:9* s4:7* -', { 2: '3 (C#)', 6: 'R (A)' }),
          buildLeadMeasure('D', 'Box 1 (7–10)', 2, 's2:7*~ - s3:7* s3:9 s2:7* s3:7* - -', { 0: '3 (F#)', 5: 'R (D)' }),
        ],
      },
      {
        stageNumber: 4,
        title: 'Up-Tempo Turnaround & Improv',
        focusTag: 'Performance Feel',
        durationSec: 150,
        targetBpm: 112,
        listenFor:
          'Notice how C# (fret 6, G string) on bar 3 instantly makes the A chord sparkle before dropping home to D.',
        coachingTip:
          'Watch your timing on the upbeat answer notes — stay tucked inside the pendulum sweep.',
        improvPrompt:
          'Turn on the D Major Triad drone. Alternate a 4-note "question" ending on E (2nd) with a 3-note "answer" landing on F# (3rd) or D (Root).',
        measures: [
          buildLeadMeasure('D', 'Open D (0–4)', 2, 's4:0* s3:2 s2:3* s1:2*~ - s1:0 s2:3* -', { 3: '3 (F#)' }),
          buildLeadMeasure('G', 'Open D (0–4)', 2, 's2:0*~ - s1:3* s2:0* s3:0* s4:0* - .', { 0: '3 (B)', 2: 'R (G)' }),
          buildLeadMeasure('A', 'Open D (0–4)', 2, 's3:2* s2:2* s1:0* - s2:2* s3:2* s4:2* -', { 1: '3 (C#)', 2: '5 (E)' }),
          buildLeadMeasure('D', 'Open D (0–4)', 2, 's1:2*~ - s2:3* s3:2 s4:0*~ - - .', { 0: '3 (F#)', 4: 'R (D)' }),
        ],
      },
    ],
  },
];
