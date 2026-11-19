export interface ScaleDefinition {
  slug: string;
  name: string;
  description: string;
  highlight: readonly number[];
  formula: string;
}

// Every note spelling the app understands. Order is for display only; the
// chromatic scales below are declared explicitly because their positions
// carry meaning.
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

export type Notes = (typeof notes)[number];

// Chromatic scales in pitch order: position == pitch class, so index 0 is C,
// 1 is C♯/D♭, ... 11 is B. Do not reorder these.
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

export const scales = [
  {
    slug: "ionian",
    name: "Major (Ionian)",
    description: "",
    highlight: [],
    formula: "2 2 1 2 2 2 1",
  },
  {
    slug: "dorian",
    name: "Dorian",
    description: "",
    highlight: [],
    formula: "2 1 2 2 2 1 2",
  },
  {
    slug: "phrygian",
    name: "Phrygian",
    description: "",
    highlight: [],
    formula: "1 2 2 2 1 2 2",
  },
  {
    slug: "lydian",
    name: "Lydian",
    description: "",
    highlight: [],
    formula: "2 2 2 1 2 2 1",
  },
  {
    slug: "mixolydian",
    name: "Mixolydian",
    description: "",
    highlight: [],
    formula: "2 2 1 2 2 1 2",
  },
  {
    slug: "aeolian",
    name: "Minor (Aeolian)",
    description: "",
    highlight: [],
    formula: "2 1 2 2 1 2 2",
  },
  {
    slug: "locrian",
    name: "Locrian",
    description: "",
    highlight: [],
    formula: "1 2 2 1 2 2 2",
  },
  {
    slug: "harmonic-minor",
    name: "Minor (Harmonic)",
    description: "",
    highlight: [],
    formula: "2 1 2 2 1 3 1",
  },
  {
    slug: "major-pentatonic",
    name: "Major Pentatonic",
    description: "",
    highlight: [],
    formula: "2 2 3 2 2",
  },
  {
    slug: "major-blues",
    name: "Major Blues",
    description: "",
    highlight: [2],
    formula: "2 1 1 3 2 2",
  },
  {
    slug: "minor-blues",
    name: "Minor Blues",
    description: "",
    highlight: [3],
    formula: "3 2 1 1 3 2",
  },
  {
    slug: "minor-pentatonic",
    name: "Minor Pentatonic",
    description: "",
    highlight: [],
    formula: "3 2 2 3 2",
  },
  {
    slug: "chromatic",
    name: "Chromatic",
    description: "",
    highlight: [],
    formula: "1 1 1 1 1 1 1 1 1 1 1 1",
  },
] as const satisfies readonly ScaleDefinition[];

export type Scale = (typeof scales)[number];
export type ScaleSlug = Scale["slug"];

export function findScale(slug: ScaleSlug) {
  return scales.find((el) => el.slug === slug);
}

export function getScaleList() {
  return scales.map(({ slug, name }) => {
    return { slug, name };
  });
}

export function makeScale(root: Notes, slug: ScaleSlug) {
  let flats = false;
  let noteSource: readonly Notes[] = [];
  let rootIndex = sharpNotes.indexOf(root);
  if (rootIndex < 0) {
    rootIndex = flatNotes.indexOf(root);
    flats = true;
  }
  // now we can set our note source array
  if (rootIndex >= 0) {
    noteSource = flats ? flatNotes : sharpNotes;
  } else {
    return []; // if our root index is still less than 0, we couldn't find the note and must bail
  }
  let scaleType = findScale(slug);
  const formula = scaleType?.formula || "1 1 1 1 1 1 1 1 1 1 1 1";

  let notesAtRoot: readonly Notes[] = [
    ...noteSource.slice(rootIndex),
    ...noteSource,
  ];

  const scale = formula.split(" ").map((v, i) => {
    const note = notesAtRoot[0];
    notesAtRoot = notesAtRoot.slice(parseInt(v));
    return note;
  });

  return scale;
}
