import {
  findScale,
  makeScale,
  midiToNote,
  getInstrument,
  getTuning,
  type Notes,
  type Instrument,
  type Tuning,
  type ScaleSlug,
} from "@/context";
import InstrumentSelector from "../../controls/InstrumentSelector";
import { useEffect, useState } from "react";
import ScaleSelector from "../../controls/ScaleSelector";
import Note from "../Note";
import { Inlay } from "../Inlay";
import String from "../String";
import { hydrateLoadedState, stashState } from "@/persistence";

const showFlats = (root: string) => {
  return ["G♭", "D♭", "A♭", "E♭", "B♭", "F"].includes(root);
};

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

  /*
  for (let fret = 0; fret <= frets; fret++) {
    // interestingly, fretted instruments count from 0 as well
    for (let string = 0; string < strings.length; string++) {
      // Strings are always numbered starting at string closest to the floor,
      // which is the opposite way we have them ordered.
      const stringReport = strings.length - string;
      notes.push(note(string, fret, stringReport));
    }
  }
  */

  // stash to localStorage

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
      <div className="options mb-5 flex">
        <InstrumentSelector
          className="mr-2"
          instrument={instrument}
          tuning={tuning}
          handleChange={handleInstrumentChange}
        />
        <ScaleSelector
          root={root}
          scale={scale}
          handleChange={handleScaleChange}
        />
      </div>
      <div
        className={`bg-white grid gap-0 max-w-full overflow-x-scroll bx-2 strings-${tuning.strings.length}`}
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
            stringNumber={i}
            stringWidth={sw}
          />
        ))}
      </div>
    </div>
  );
}
