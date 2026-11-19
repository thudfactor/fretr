interface NoteProps {
  name: string;
  octave: number;
  highlight: boolean;
  fret: number;
  instString: number;
  stringNumber: number;
}

export function Note({ name, octave, fret, stringNumber }: NoteProps) {
  const fretWire = fret === 0 ? "border-r-4" : "border-r";
  return (
    <div
      className={`note relative text-center p-2 border-gray-600 ${fretWire} octave-${octave} string-${stringNumber} fret-${fret}`}
    >
      <div
        className={`noteName mx-auto w-8 font-medium p-1 rounded-md relative text-xs note-${name}`}
      >
        {name}
      </div>
    </div>
  );
}
