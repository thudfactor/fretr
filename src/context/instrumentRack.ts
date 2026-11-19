export type Tuning = {
  /** Machine-readable name */
  slug: string;
  /** Human-readable name */
  name: string;
  /** The midi note the string plays when open */
  strings: number[];
  /** relative size of the string for display purposes */
  stringWidth: number[];
};

const ukeTunings: Tuning[] = [
  {
    slug: "standard",
    name: "C6 Reentrant",
    strings: [67, 60, 64, 69],
    stringWidth: [1, 6, 8, 2],
  },
  {
    slug: "lowg",
    name: "C6 Low G",
    strings: [55, 60, 64, 69],
    stringWidth: [1, 2, 4, 6],
  },
  {
    slug: "baritone",
    name: "Baritone",
    strings: [50, 55, 59, 64],
    stringWidth: [1, 2, 4, 6],
  },
  {
    slug: "halfstep",
    name: "B6",
    strings: [66, 59, 63, 68],
    stringWidth: [1, 6, 8, 2],
  },
];

const bassTunings: Tuning[] = [
  {
    slug: "standard",
    name: "Standard",
    strings: [28, 33, 38, 43],
    stringWidth: [6, 8, 10, 12],
  },
  {
    slug: "dropd",
    name: "Drop D",
    strings: [26, 33, 38, 43],
    stringWidth: [6, 8, 10, 12],
  },
];

const guitarTunings: Tuning[] = [
  {
    slug: "standard",
    name: "Standard",
    strings: [40, 45, 50, 55, 59, 64],
    stringWidth: [1, 2, 4, 6, 8, 10],
  },
  {
    slug: "dropd",
    name: "Drop D",
    strings: [38, 45, 50, 55, 59, 64],
    stringWidth: [1, 2, 4, 6, 8, 10],
  },
  {
    slug: "dadgad",
    name: "DADGAD",
    strings: [38, 45, 50, 55, 57, 62],
    stringWidth: [1, 2, 4, 6, 8, 10],
  },
  {
    slug: "halfstep",
    name: "Half-Step Down",
    strings: [39, 44, 49, 54, 58, 63],
    stringWidth: [1, 2, 4, 6, 8, 10],
  },
];

export type Instrument = {
  /** Machine-readable name */
  slug: string;
  /** Human-readable name */
  name: string;
  /** The number of frets on the fret board */
  frets: number;
  /** Where inlays are placed */
  inlays: number[];
  /** Tunings for this instrument  */
  tunings: Tuning[];
};

const instruments: Instrument[] = [
  {
    slug: "ukulele",
    name: "Ukulele",
    frets: 18,
    inlays: [5, 7, 10, 12],
    tunings: ukeTunings,
  },
  {
    slug: "guitar",
    name: "Guitar",
    inlays: [3, 5, 7, 9, 12, 15, 17, 19, 21],
    frets: 22,
    tunings: guitarTunings,
  },
  {
    slug: "bass",
    name: "Bass",
    inlays: [3, 5, 7, 9, 12, 15, 17],
    frets: 20,
    tunings: bassTunings,
  },
];

export function getAllInstruments() {
  return instruments;
}

/**
 * Given an instrument slug, return the entire data structure for that instrument
 */
export const getInstrument = (instrumentSlug: string) => {
  const found = instruments.find((inst) => {
    return inst.slug === instrumentSlug;
  });
  if (!found) {
    throw new Error(`Can't find instrument ${instrumentSlug}`);
  }
  return found;
};

/**
 * Return just name / slug pairs for each instrument.
 */
export const getInstrumentList = () => {
  return instruments.map(({ name, slug }) => {
    return { name, slug };
  });
};

/**
 * Load the tuning data structure for the supplied instrument and tuning slugs.
 */
export const getTuning = (instrumentSlug: string, tuningSlug: string) => {
  const { tunings } = getInstrument(instrumentSlug);
  const found = tunings.find((inst) => {
    return inst.slug === tuningSlug;
  });
  if (!found) {
    throw new Error(`Can't find tuning ${tuningSlug} for ${instrumentSlug}`);
  }
  return found;
};
