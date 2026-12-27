# PentatonicTarget

High-signal **Pareto (80/20) lead guitar practice studio** for targeting chord tones using **Major Pentatonic**, **Minor Pentatonic**, and **Hybrid** scales across the 5 essential guitar keys: **E, A, C, G, D**.

## Features

- **96 Standalone Single-Topic Lessons** (one topic per screen, grouped into 24 series across 6 pillars × 16 lessons each):
  - **Chord-Tone Anchors** (`CT-01` – `CT-04`) — locking onto `R`, `3`/`b3`, and `5` on beat 1
  - **Approaches & Bends** (`AP-01` – `AP-04`) — bends, slides, hammer-ons, pull-offs, and blue-note approaches into chord tones
  - **Follow the Changes** (`CH-01` – `CH-04`) — guide-tone tracking and relative major/minor gravity shifts
  - **Major/Minor Hybrid** (`HY-01` – `HY-04`) — blending sweet major 3rds with gritty minor 3rds and 6ths
  - **Horizontal Neck** (`HN-01` – `HN-04`) — the 80/20 Two-Box Unlock and diagonal neck connectors
  - **Phrasing & Space** (`PH-01` – `PH-04`) — motifs, barline anticipations, triplets, and the mastery gauntlet
- **Individual Mastery Check-Off**: Check off each lesson independently (`Mark as Mastered` ↔ `✓ Mastered`, shortcut `C`) inside Practice Studio or via inline checkboxes in the grouped Lesson Library. No forced multi-stage countdown auto-jumps — practice with a calm elapsed focus timer and click `Next →` when ready.
- **Regular Guitar Pro–Style Tablature**: Horizontal 2-bar-per-row SVG staff systems fitting comfortably on a single desktop screen with `T/A/B` clef, `4/4` time signature, repeat barlines, fret digits directly on graduated string lines, upward bend arrows, hammer/pull slurs, diagonal slides, vibrato waves, rhythmic beams, triplet `3` brackets, pick symbols, bar looping, and toggleable annotations on important notes.
- **Synced Interactive Fretboard (Frets 0–15)**: Shows scale shapes, CAGED Box / Pareto 2-Box filtering, live chord-tone highlighting for the active bar, animated playhead dot, and click-to-audition audio.
- **150° Sweeping Visual Pendulum Metronome**: Smooth 60fps mechanical arc (`-75°` to `+75°`) synced to a lookahead Web Audio engine with live beat counter, `1/4`, `1/8`, `Trip`, and `1/16` subdivisions, straight/swing feel, Tap Tempo, 4-beat count-in, and Auto-Ramp (`+2/+4 BPM` every `4/8` bars).
- **Multi-Timbre Continuous Drone Player**: Warm Web Audio drone (`Power 5th`, `Tanpura`, `Major`, `Minor`, `Dom 7`, and `Follow Tab`) across `E, A, C, G, D` plus optional chromatic keys, with register and tone warmth controls.
- **Ear-Training ("What to Listen For") Coach**: Every lesson explains the exact harmonic tension and resolution to listen for, paired with one-click interval auditioning over the drone.
- **Local-First Progress & Migration**: Tracks `completedLessonIds`, daily streaks, personal best BPMs, 5-key × 6-pillar mastery bars, clickable recent practice log, JSON export/import, and backwards-compatible migration from legacy progress backups.

## Keyboard Shortcuts (Practice Studio)

| Key | Action |
|---|---|
| `Space` | Play / Pause |
| `C` | Toggle Mastered check-off |
| `←` / `→` | Previous / Next single lesson |
| `D` | Toggle Drone Player |
| `R` | Restart from Bar 1 |
| `↑` / `↓` | ±2 BPM |
| `G` | Toggle Lead Guitar Reference |
| `M` | Mute / Unmute Click |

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
