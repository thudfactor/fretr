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
  root: "bg-note-root text-note-ink",
  special: "bg-note-special text-note-ink",
  scale: "bg-note-scale text-note-ink",
  none: "bg-transparent opacity-25",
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
      className={`note relative text-center p-thud-2xs border-wire ${fretWire} octave-${octave} string-${stringNumber} fret-${fret}`}
      data-inst-string={instString}
    >
      <div
        className={`noteName mx-auto w-8 font-medium p-1 rounded-thud-sm relative text-thud-xs ${highlightClasses[highlight]} note-${name}`}
      >
        {name}
      </div>
    </div>
  );
}
