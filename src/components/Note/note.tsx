import type { Notes } from "@/context";

export type NoteHighlight = "root" | "special" | "scale" | "none";

interface NoteProps {
  name: Notes;
  octave: number;
  highlight: NoteHighlight;
  fret: number;
  instString: number;
  stringNumber: number;
}

const highlightClasses: Record<NoteHighlight, string> = {
  root: "bg-green-800 text-white",
  special: "bg-blue-700 text-white",
  scale: "bg-gray-700 text-white",
  none: "bg-transparent text-black opacity-25",
};

export function Note({
  name,
  octave,
  highlight,
  fret,
  instString,
  stringNumber,
}: NoteProps) {
  const fretWire = fret === 0 ? "border-r-4" : "border-r";
  return (
    <div
      className={`note relative text-center p-2 border-gray-600 ${fretWire} octave-${octave} string-${stringNumber} fret-${fret}`}
      data-inst-string={instString}
    >
      <div
        className={`noteName mx-auto w-8 font-medium p-1 rounded-md relative text-xs ${highlightClasses[highlight]} note-${name}`}
      >
        {name}
      </div>
    </div>
  );
}
