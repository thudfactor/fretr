import { sharpNotes, flatNotes, type Notes } from "./scales";

interface NoteInterface {
  name: Notes;
  octave: number;
}

/**
 * given a note, return the midi code for that note.
 */
export function noteToMidi(note: NoteInterface): number {
  const { name, octave } = note;
  if (octave < 0 || octave > 8) throw Error(`Octave out of range, ${octave}`);

  let noteIndex = sharpNotes.indexOf(name);
  if (noteIndex < 0) noteIndex = flatNotes.indexOf(name);
  if (noteIndex < 0) {
    throw Error(`Not an actual note, ${name}, ${noteIndex}`);
  }

  // Limit to piano notes, A0 to C8
  if ((octave === 0 && noteIndex < 9) || (octave === 8 && noteIndex > 0)) {
    throw Error(`Note out of range, ${name}${octave}`);
  }

  return 12 + noteIndex + octave * 12;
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
