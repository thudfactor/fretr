import {
  findScale,
  makeScale,
  midiToNote,
  noteForPitch,
  pitchClassOf,
  usesFlats,
  getInstrument,
  getTuning,
  type Notes,
  type Instrument,
  type Tuning,
  type ScaleSlug,
} from "@/context";
import { ScaleSelector, InstrumentSelector } from "@/controls";
import { useEffect, useState } from "react";
import { Note, type NoteHighlight } from "../Note";
import { Inlay } from "../Inlay";
import { String } from "../String";
import { hydrateLoadedState, stashState } from "@/persistence";

interface FretBoardProps {
  className: string;
}

export type FretBoardStateType = {
  instrument: Instrument;
  tuning: Tuning;
  root: Notes;
  scale: ScaleSlug;
};

export function FretBoard({ className = "" }: FretBoardProps) {
  const [fretBoardState, setFretBoardState] = useState<FretBoardStateType>(() =>
    hydrateLoadedState({
      instrument: getInstrument("ukulele"),
      tuning: getTuning("ukulele", "standard"),
      root: "C",
      scale: "ionian",
    }),
  );

  useEffect(() => {
    stashState(fretBoardState);
  }, [fretBoardState]);

  const { instrument, tuning, root, scale } = fretBoardState;
  const { inlays, frets } = instrument;
  const { stringWidth, strings } = tuning;

  // Build the selected scale once per render. A note's position in this list
  // is its scale degree, which we use to decide how to highlight it. We also
  // remember the scale's own spelling of each pitch class so the fretboard can
  // print it below.
  const scaleDefinition = findScale(scale);
  const scaleNotes = makeScale(root, scale);
  const scaleDegreeByPitchClass = new Map<number, number>();
  const scaleNameByPitchClass = new Map<number, Notes>();

  scaleNotes.forEach((note, degree) => {
    const notePitchClass = pitchClassOf(note);
    if (!scaleDegreeByPitchClass.has(notePitchClass)) {
      scaleDegreeByPitchClass.set(notePitchClass, degree);
    }
    if (!scaleNameByPitchClass.has(notePitchClass)) {
      scaleNameByPitchClass.set(notePitchClass, note);
    }
  });

  const specialDegrees: readonly number[] = scaleDefinition?.highlight ?? [];

  // The fretboard shows every note, including those outside the scale. Spell
  // the out-of-scale notes to match the scale's own accidentals (flats for a
  // flat key, sharps otherwise).
  const preferFlats = usesFlats(scaleNotes);

  const noteAt = (instString: number, fret: number) => {
    const midiNumber = strings[instString] + fret;
    const notePitchClass = midiNumber % 12;

    // Notes in the scale use the scale's spelling, so F major shows B♭ where
    // an A♯ would sound at the same fret. Everything else follows the key.
    const scaleName = scaleNameByPitchClass.get(notePitchClass);
    const { name, octave } = scaleName
      ? noteForPitch(scaleName, midiNumber)
      : midiToNote(midiNumber, { flats: preferFlats });

    // Compare by pitch class rather than spelling so enharmonic notes still
    // match (for example, B♭ in the key of F is the same note as A♯).
    const degree = scaleDegreeByPitchClass.get(notePitchClass);
    const highlight: NoteHighlight =
      degree === undefined
        ? "none"
        : degree === 0
          ? "root"
          : specialDegrees.includes(degree)
            ? "special"
            : "scale";

    return (
      <Note
        key={`${instString}-${fret}`}
        name={name}
        octave={octave}
        highlight={highlight}
        fret={fret}
        instString={instString}
        // Strings are numbered from the one closest to the floor, which is
        // the opposite of the order in which the strings are listed.
        stringNumber={strings.length - instString}
      />
    );
  };

  const notes = [];

  for (let fret = 0; fret <= frets; fret++) {
    // Fretted instruments count from fret 0, which is the open string.
    for (let string = 0; string < strings.length; string++) {
      notes.push(noteAt(string, fret));
    }
  }

  const handleInstrumentChange = (
    newInstrument: Instrument,
    newTuning: Tuning,
  ) => {
    const updatedState = {
      instrument: newInstrument,
      tuning: newTuning,
      root,
      scale,
    };
    setFretBoardState(updatedState);
  };

  const handleScaleChange = (newRoot: Notes, newScale: ScaleSlug) => {
    const updatedState = {
      instrument,
      tuning,
      root: newRoot,
      scale: newScale,
    };
    setFretBoardState(updatedState);
  };

  return (
    <div className={className}>
      <div className="options mb-thud-xs flex flex-wrap gap-thud-xs">
        <InstrumentSelector
          className="flex flex-wrap gap-thud-xs"
          instrument={instrument}
          tuning={tuning}
          handleChange={handleInstrumentChange}
        />
        <ScaleSelector
          className="flex flex-wrap gap-thud-xs"
          root={root}
          scale={scale}
          handleChange={handleScaleChange}
        />
      </div>
      <div
        className={`bg-board text-board-ink grid gap-0 max-w-full overflow-x-scroll bx-2 strings-${tuning.strings.length}`}
      >
        {inlays.map((fret) => (
          <Inlay
            key={`inlay-${fret}`}
            fret={fret}
            numStrings={tuning.strings.length}
          />
        ))}
        {stringWidth.map((sw, i) => (
          <String
            key={`string-${i + 1}`}
            frets={frets}
            stringNumber={i + 1}
            stringWidth={sw}
          />
        ))}
        {notes}
      </div>
    </div>
  );
}
