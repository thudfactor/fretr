export interface ScaleDefinition {
  slug: string;
  name: string;
  description: string;
  highlight: readonly number[];
  formula: string;
  degrees: readonly ScaleDegree[];
}

// ---------------------------------------------------------------------------
// Note names
// ---------------------------------------------------------------------------
//
// On a keyboard a note is just a key: there are twelve in an octave, and C♯
// and D♭ are two names for the same key. Written music is pickier. Notation
// needs one letter per scale degree, so an F major scale is written
// F G A B♭ C D E, not F G A A♯ C D E, even though a piano plays exactly the
// same keys.
//
// To spell scales the way written music does, we keep the *letter* (A–G) and
// the accidental as separate pieces of information instead of remembering only
// a pitch. The letter comes from the scale degree (see `degrees` below); the
// accidental is whatever makes that letter sound at the right pitch.

export const letterNames = ["C", "D", "E", "F", "G", "A", "B"] as const;

export type LetterName = (typeof letterNames)[number];

// Accidentals, in order of their semitone offset from the natural letter.
// Double accidentals look bizarre to a keyboard player (C𝄪 is just D), but
// strict spelling needs them in theoretical keys like D♯ major. 𝄪 and 𝄫 are
// the proper symbols; they live outside the basic multilingual plane, so they
// are single "characters" to a reader but two UTF-16 code units to JavaScript.
// That is fine because we always treat the accidental as the rest of the
// string after the first letter.
export const accidentals = ["𝄫", "♭", "", "♯", "𝄪"] as const;

export type Accidental = (typeof accidentals)[number];

// Every spelling the app can produce, e.g. "C", "B♭", "E♯", "F𝄪".
export type Notes = `${LetterName}${Accidental}`;

// Pitch class (0 = C) of each natural letter.
export const naturalPitchClass: Record<LetterName, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

// How many semitones each accidental moves its letter.
export const accidentalOffset: Record<Accidental, number> = {
  "𝄫": -2,
  "♭": -1,
  "": 0,
  "♯": 1,
  "𝄪": 2,
};

/**
 * Split a spelled note into its letter and accidental. Both pieces are needed
 * to spell other notes relative to it.
 */
function splitNote(note: Notes) {
  return {
    letter: note[0] as LetterName,
    accidental: note.slice(1) as Accidental,
  };
}

/**
 * The pitch class (0 = C) a spelled note sounds at. Note that pitch class
 * alone loses the spelling: pitchClassOf("C♯") === pitchClassOf("D♭").
 */
export function pitchClassOf(note: Notes): number {
  const { letter, accidental } = splitNote(note);
  return (naturalPitchClass[letter] + accidentalOffset[accidental] + 12) % 12;
}

/**
 * Runtime check for strings that skip TypeScript, such as values loaded from
 * localStorage or a URL.
 */
export function isNoteName(value: string): value is Notes {
  return (
    Object.hasOwn(naturalPitchClass, value[0] ?? "") &&
    Object.hasOwn(accidentalOffset, value.slice(1))
  );
}

/**
 * Find the accidental that makes `letter` sound at `pitchClass`. Because a
 * scale uses each letter once, the required accidental is almost always a
 * single ♭/♯; only extreme keys need doubles.
 */
function accidentalForPitch(
  letter: LetterName,
  pitchClass: number,
): Accidental {
  // Signed semitone distance from the natural letter, wrapped into -6..5.
  const distance =
    ((((pitchClass - naturalPitchClass[letter] + 6) % 12) + 12) % 12) - 6;
  // accidentals is ordered from -2 to +2, so shift the distance into an index.
  const index = distance + 2;
  if (index < 0 || index >= accidentals.length) {
    // Would require a triple accidental; no scale we ship does that.
    return "";
  }
  return accidentals[index];
}

// ---------------------------------------------------------------------------
// Scale definitions
// ---------------------------------------------------------------------------

// The roots offered in the picker. There are only twelve pitches, but both
// common spellings are listed for the black keys so players can pick the one
// they think in. This is not the full vocabulary: makeScale can also produce
// spellings such as E♯ and C♭ that the picker does not offer as roots.
export const notes = [
  "C",
  "C♯",
  "D♭",
  "D",
  "D♯",
  "E♭",
  "E",
  "F",
  "F♯",
  "G♭",
  "G",
  "G♯",
  "A♭",
  "A",
  "A♯",
  "B♭",
  "B",
] as const;

// Chromatic scales in pitch order: position == pitch class, so index 0 is C,
// 1 is C♯/D♭, ... 11 is B. Do not reorder these. They are used for spelling
// notes that have no scale degree (the chromatic scale itself, and the notes
// outside the selected scale on the fretboard).
export const sharpNotes: readonly Notes[] = [
  "C",
  "C♯",
  "D",
  "D♯",
  "E",
  "F",
  "F♯",
  "G",
  "G♯",
  "A",
  "A♯",
  "B",
];

export const flatNotes: readonly Notes[] = [
  "C",
  "D♭",
  "D",
  "E♭",
  "E",
  "F",
  "G♭",
  "G",
  "A♭",
  "A",
  "B♭",
  "B",
];

// Scale degrees, written the way musicians say them: "1" is the root's letter,
// "2" the next letter up, "3" two letters up, and so on. The ♭/♯ prefix
// describes the note musicians expect (a ♭3 above C is E♭).
//
// This notation is documentation as much as data. makeScale only needs the
// digit to choose a letter; the printed accidental is always calculated from
// the pitch. Keeping the full degree notation here makes the scale readable
// and lets the tests check that `degrees` and `formula` agree.
export type ScaleDegree =
  1 | 2 | 3 | 4 | 5 | 6 | 7 | "♭2" | "♭3" | "♭5" | "♭6" | "♭7" | "♯4";

export const scales = [
  {
    slug: "ionian",
    name: "Major (Ionian)",
    description: "",
    highlight: [],
    formula: "2 2 1 2 2 2 1",
    degrees: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    slug: "dorian",
    name: "Dorian",
    description: "",
    highlight: [],
    formula: "2 1 2 2 2 1 2",
    degrees: [1, 2, "♭3", 4, 5, 6, "♭7"],
  },
  {
    slug: "phrygian",
    name: "Phrygian",
    description: "",
    highlight: [],
    formula: "1 2 2 2 1 2 2",
    degrees: [1, "♭2", "♭3", 4, 5, "♭6", "♭7"],
  },
  {
    slug: "lydian",
    name: "Lydian",
    description: "",
    highlight: [],
    formula: "2 2 2 1 2 2 1",
    degrees: [1, 2, 3, "♯4", 5, 6, 7],
  },
  {
    slug: "mixolydian",
    name: "Mixolydian",
    description: "",
    highlight: [],
    formula: "2 2 1 2 2 1 2",
    degrees: [1, 2, 3, 4, 5, 6, "♭7"],
  },
  {
    slug: "aeolian",
    name: "Minor (Aeolian)",
    description: "",
    highlight: [],
    formula: "2 1 2 2 1 2 2",
    degrees: [1, 2, "♭3", 4, 5, "♭6", "♭7"],
  },
  {
    slug: "locrian",
    name: "Locrian",
    description: "",
    highlight: [],
    formula: "1 2 2 1 2 2 2",
    degrees: [1, "♭2", "♭3", 4, "♭5", "♭6", "♭7"],
  },
  {
    slug: "harmonic-minor",
    name: "Minor (Harmonic)",
    description: "",
    highlight: [],
    formula: "2 1 2 2 1 3 1",
    degrees: [1, 2, "♭3", 4, 5, "♭6", 7],
  },
  {
    slug: "major-pentatonic",
    name: "Major Pentatonic",
    description: "",
    highlight: [],
    formula: "2 2 3 2 2",
    degrees: [1, 2, 3, 5, 6],
  },
  {
    slug: "major-blues",
    name: "Major Blues",
    description: "",
    highlight: [2],
    formula: "2 1 1 3 2 2",
    degrees: [1, 2, "♭3", 3, 5, 6],
  },
  {
    slug: "minor-blues",
    name: "Minor Blues",
    description: "",
    highlight: [3],
    formula: "3 2 1 1 3 2",
    degrees: [1, "♭3", 4, "♭5", 5, "♭7"],
  },
  {
    slug: "minor-pentatonic",
    name: "Minor Pentatonic",
    description: "",
    highlight: [],
    formula: "3 2 2 3 2",
    degrees: [1, "♭3", 4, 5, "♭7"],
  },
  {
    slug: "chromatic",
    name: "Chromatic",
    description: "",
    highlight: [],
    formula: "1 1 1 1 1 1 1 1 1 1 1 1",
    // A chromatic scale has no diatonic degrees: there are twelve notes and
    // only seven letters, so no single correct spelling exists. makeScale
    // falls back to the chromatic spelling tables for it.
    degrees: [],
  },
] as const satisfies readonly ScaleDefinition[];

export type Scale = (typeof scales)[number];
export type ScaleSlug = Scale["slug"];

const CHROMATIC_FORMULA = "1 1 1 1 1 1 1 1 1 1 1 1";

export function findScale(slug: ScaleSlug) {
  return scales.find((el) => el.slug === slug);
}

export function getScaleList() {
  return scales.map(({ slug, name }) => {
    return { slug, name };
  });
}

/** Pull the number out of a degree such as "♭3" or 5. */
function degreeNumber(degree: ScaleDegree): number {
  return typeof degree === "number"
    ? degree
    : Number(degree.replace(/[^\d]/g, ""));
}

/**
 * How should notes *outside* the selected scale be spelled? There is no single
 * right answer (C major could show either F♯ or G♭), so follow the scale's own
 * accidentals: a scale written with flats gets flat spellings for the
 * remaining notes, and a scale with no accidentals falls back to sharps, which
 * is the usual convention when spelling chromatically.
 *
 * We compare the total accidental offset rather than counting symbols so that
 * scales like G harmonic minor (B♭, E♭, F♯) lean flat, matching its key
 * signature.
 */
export function usesFlats(scale: readonly Notes[]): boolean {
  return (
    scale.reduce(
      (total, note) => total + accidentalOffset[splitNote(note).accidental],
      0,
    ) < 0
  );
}

export function makeScale(root: Notes, slug: ScaleSlug): Notes[] {
  // Root may arrive as a plain string from serialized state.
  if (!isNoteName(root)) return [];

  const scaleType = findScale(slug);
  const formula = scaleType?.formula ?? CHROMATIC_FORMULA;
  const steps = formula.split(" ").map(Number);

  // First walk the scale by semitones. This is the keyboard view: it tells us
  // the pitch class of every note, which is what determines how it sounds.
  const pitchClasses: number[] = [];
  let current = pitchClassOf(root);
  for (const step of steps) {
    pitchClasses.push(current);
    current = (current + step) % 12;
  }

  // Now give every pitch a letter. Without diatonic degrees there is no
  // musically correct spelling, so use the table that matches the root's own
  // spelling (a flat root gets flat names).
  const degrees = scaleType?.degrees;
  if (!degrees || degrees.length !== pitchClasses.length) {
    const rootUsesFlats = accidentalOffset[splitNote(root).accidental] < 0;
    const chromatic = rootUsesFlats ? flatNotes : sharpNotes;
    return pitchClasses.map((pitchClass) => chromatic[pitchClass]);
  }

  // Each degree picks a letter: degree 1 is the root's letter, degree 2 the
  // next letter up (wrapping B back around to C), and so on. The accidental is
  // then whatever makes that letter sound at the pitch we calculated above.
  // This is why F major gets B♭ rather than A♯: degree 4 is the fourth letter
  // above F, which is B, and B♭ is the spelling that sounds like A♯. It also
  // means modes need no special cases: G dorian's seventh degree is the
  // seventh letter above G, F, so it comes out F♮ even though G major is a
  // sharp key.
  const rootIndex = letterNames.indexOf(splitNote(root).letter);

  return pitchClasses.map((pitchClass, i) => {
    const letter = letterNames[(rootIndex + degreeNumber(degrees[i]) - 1) % 7];
    return `${letter}${accidentalForPitch(letter, pitchClass)}` as Notes;
  });
}
