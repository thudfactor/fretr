import {
  accidentalOffset,
  flatNotes,
  isNoteName,
  naturalPitchClass,
  sharpNotes,
  type Accidental,
  type LetterName,
  type Notes,
} from "./scales";

interface NoteInterface {
  name: Notes;
  octave: number;
}

/**
 * Given a note, return the midi code for that note.
 */
export function noteToMidi(note: NoteInterface): number {
  const { name, octave } = note;

  // Notes can also arrive as plain strings from serialized state, so check at
  // runtime as well as in the type system.
  if (!isNoteName(name)) {
    throw Error(`Not an actual note, ${name}`);
  }
  if (octave < 0 || octave > 8) throw Error(`Octave out of range, ${octave}`);

  // Work from the letter's natural pitch instead of a wrapped pitch class.
  // Spellings that cross an octave boundary need the unwrapped value: C♭4
  // sounds B3, and B♯4 sounds C5. Their octave number still follows the
  // written letter, which is how notation names them.
  const midiNumber =
    12 * (octave + 1) +
    naturalPitchClass[name[0] as LetterName] +
    accidentalOffset[name.slice(1) as Accidental];

  // Limit to piano notes, A0 to C8.
  if (midiNumber < 21 || midiNumber > 108) {
    throw Error(`Note out of range, ${name}${octave}`);
  }

  return midiNumber;
}

/**
 * Given a midi value, return the note. Since many midi notes can
 * be spelled differently ("G♯", "A♭"), accept an options argument
 * to choose a spelling.
 */
export function midiToNote(
  midiNumber: number,
  options = { flats: false },
): NoteInterface {
  const { flats } = options;

  if (midiNumber < 21 || midiNumber > 108)
    throw Error("Note number out of range " + midiNumber);

  const pitchClass = midiNumber % 12;
  const octave = Math.floor(midiNumber / 12) - 1;

  const name = flats ? flatNotes[pitchClass] : sharpNotes[pitchClass];

  return { name, octave };
}

/**
 * Give an existing spelling to a midi pitch. The fretboard uses this to show
 * the selected scale's own spelling (so F major shows B♭, not A♯).
 *
 * Unlike midiToNote, the octave is derived from the written letter: midi 72 is
 * C5, but if we are spelling it B♯ it belongs to octave 4. `name` must sound
 * at `midiNumber`.
 */
export function noteForPitch(name: Notes, midiNumber: number): NoteInterface {
  const letter = name[0] as LetterName;
  const accidental = name.slice(1) as Accidental;
  const octave =
    Math.floor(
      (midiNumber - naturalPitchClass[letter] - accidentalOffset[accidental]) /
        12,
    ) - 1;

  return { name, octave };
}
