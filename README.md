# PentatonicTarget

High-signal **Pareto (80/20) lead guitar practice studio** for targeting chord tones using **Major Pentatonic**, **Minor Pentatonic**, and **Hybrid** scales across the 5 essential guitar keys: **E, A, C, G, D**.

## Features

- **24 Progressive 10-Minute Routines (96 Playable Guitar Pro Lines)** across 6 pillars:
  - **Chord-Tone Anchors** (`CT-01` – `CT-04`) — locking onto `R`, `3`/`b3`, and `5` on beat 1
  - **Approaches & Bends** (`AP-01` – `AP-04`) — bends, slides, hammer-ons, pull-offs, and blue-note approaches into chord tones
  - **Follow the Changes** (`CH-01` – `CH-04`) — guide-tone tracking and relative major/minor gravity shifts
  - **Major/Minor Hybrid** (`HY-01` – `HY-04`) — blending sweet major 3rds with gritty minor 3rds and 6ths
  - **Horizontal Neck** (`HN-01` – `HN-04`) — the 80/20 Two-Box Unlock and diagonal neck connectors
  - **Phrasing & Space** (`PH-01` – `PH-04`) — motifs, barline anticipations, triplets, and the mastery gauntlet
- **Playable Guitar Pro–Style Tablature**: Supports 8th (`2/beat`), triplet (`3/beat`), and 16th (`4/beat`) grids with SVG rhythm beams, triplet brackets, curved tie/slur arcs, bend arrows, pick directions, color-coded chord-tone badges, click-to-loop bar selection, and live playhead highlighting.
- **Synced Interactive Fretboard (Frets 0–15)**: Shows scale shapes, CAGED Box / Pareto 2-Box filtering, live chord-tone highlighting for the active bar, animated playhead dot, and click-to-audition audio.
- **150° Sweeping Visual Pendulum Metronome**: Smooth 60fps mechanical arc (`-75°` to `+75°`) synced to a lookahead Web Audio engine with live beat counter, `1/4`, `1/8`, `Triplet`, and `1/16` subdivisions, straight/swing feel, Tap Tempo, 4-beat count-in, and Auto-Ramp (`+2/+4 BPM` every `4/8` bars).
- **Multi-Timbre Continuous Drone Player**: Warm Web Audio drone (`Power 5th`, `Tanpura Shimmer`, `Major Triad`, `Minor Triad`, `Dom 7th`, and `Follow Tab Chords`) across `E, A, C, G, D` plus optional chromatic keys, with register and warmth tone controls.
- **Ear-Training ("What to Listen For") Coach**: Every routine and stage explains the exact harmonic tension and resolution to listen for, paired with one-click interval auditioning over the drone.
- **Local-First Progress & Pareto Daily Picker**: Tracks streaks, personal best BPMs, 5-key × 6-pillar mastery, favorites, and JSON export/import.

## How to Run

```bash
npm install
npm run dev
```

- **Local URL:** `http://localhost:5177`
- **Live App (GitHub Pages):** https://jamesrichardson493.github.io/PentatonicTarget/
- **Repository:** https://github.com/jamesrichardson493/PentatonicTarget
- **Tests:** `npm test`
- **Production Build:** `npm run build`
