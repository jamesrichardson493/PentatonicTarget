import { describe, expect, it } from 'vitest';
import {
  fretToMidi,
  getChordToneRole,
  getPentatonicBoxWindows,
  getScalePitchClasses,
  isCoreChordToneForChord,
  midiToNoteName,
  parseChordSymbol,
  PRACTICE_KEYS,
} from '../theory';

describe('music theory engine', () => {
  it('converts standard guitar frets to accurate MIDI notes', () => {
    expect(fretToMidi(6, 0)).toBe(40); // Low E2
    expect(fretToMidi(5, 0)).toBe(45); // A2
    expect(fretToMidi(4, 0)).toBe(50); // D3
    expect(fretToMidi(3, 0)).toBe(55); // G3
    expect(fretToMidi(2, 0)).toBe(59); // B3
    expect(fretToMidi(1, 0)).toBe(64); // High E4
    expect(fretToMidi(3, 12)).toBe(67); // G4
  });

  it('formats MIDI note names sharply or flatly', () => {
    expect(midiToNoteName(61, false)).toBe('C#');
    expect(midiToNoteName(61, true)).toBe('Db');
    expect(midiToNoteName(63, true)).toBe('Eb');
    expect(midiToNoteName(68, false)).toBe('G#');
  });

  it('parses chord symbols and identifies core chord tones', () => {
    const g = parseChordSymbol('G');
    expect(g.rootPitchClass).toBe(7);
    expect(g.quality).toBe('maj');
    expect(isCoreChordToneForChord(getChordToneRole(fretToMidi(2, 0), 'G'), g.quality)).toBe(true); // B = 3
    expect(isCoreChordToneForChord(getChordToneRole(fretToMidi(3, 2), 'G'), g.quality)).toBe(false); // A = 2

    const a7 = parseChordSymbol('A7');
    expect(a7.quality).toBe('dom7');
    expect(getChordToneRole(fretToMidi(3, 6), 'A7')).toBe('3'); // C#
    expect(getChordToneRole(fretToMidi(4, 5), 'A7')).toBe('b7'); // G
    expect(isCoreChordToneForChord('b7', a7.quality)).toBe(true);
    expect(isCoreChordToneForChord('3', a7.quality)).toBe(true);

    const em = parseChordSymbol('Em');
    expect(em.quality).toBe('min');
    expect(getChordToneRole(fretToMidi(3, 0), 'Em')).toBe('b3');
    expect(isCoreChordToneForChord('b3', em.quality)).toBe(true);
    expect(isCoreChordToneForChord('3', em.quality)).toBe(false);
  });

  it('computes accurate pentatonic pitch classes for all 5 core keys', () => {
    // E minor pentatonic: E(4), G(7), A(9), B(11), D(2)
    expect(getScalePitchClasses('E', 'minor')).toEqual([4, 7, 9, 11, 2]);
    // G major pentatonic: G(7), A(9), B(11), D(2), E(4) — relative twin!
    expect(new Set(getScalePitchClasses('G', 'major'))).toEqual(
      new Set(getScalePitchClasses('E', 'minor'))
    );
    // C major pentatonic === A minor pentatonic
    expect(new Set(getScalePitchClasses('C', 'major'))).toEqual(
      new Set(getScalePitchClasses('A', 'minor'))
    );
    // Hybrid combines major + minor + blues 4th (8 notes)
    expect(getScalePitchClasses('A', 'hybrid')).toHaveLength(8);
  });

  it('produces valid box windows within frets 0..15 for E, A, C, G, D', () => {
    for (const key of PRACTICE_KEYS) {
      for (const flavor of ['major', 'minor', 'hybrid'] as const) {
        const windows = getPentatonicBoxWindows(key, flavor);
        expect(windows).toHaveLength(7); // all, two-box, box1..box5
        for (const w of windows) {
          expect(w.minFret).toBeGreaterThanOrEqual(0);
          expect(w.maxFret).toBeLessThanOrEqual(15);
          expect(w.minFret).toBeLessThanOrEqual(w.maxFret);
        }
      }
    }
  });
});
