# Fretr app

Fretr is a web application that helps fretted-instrument musicians find and learn notes on their instrument's fretboard. It works for any fretted instrument with regularly spaced frets using 12-tone equal temperament — currently the guitar, bass, and ukulele.

## Getting started

This project uses **Node 24** (see `.nvmrc`). With the right Node version active:

```sh
npm install
npm run dev
```

Vite serves the app at `http://localhost:3000`.

Other commands:

- `npm test` — run the test suite once
- `npm run test:watch` — run tests in watch mode
- `npm run tsc` — type-check the project without building
- `npm run build` — type-check and build production assets into `dist/`
- `npm run preview` — serve the production build locally
- `npm run preview:worker` — build and run the app in the local Cloudflare Workers runtime
- `npm run deploy` — build and deploy to Cloudflare
- `npm run deploy:dry-run` — build and validate a deployment without publishing it

## Using the app

Choose an instrument, one of its tunings, a scale, and a root note. Fretr then labels every position on the fret board. Notes in the selected scale are highlighted, the root is green, and any special notes defined by the scale (such as a blues "blue note") are blue. Notes outside the scale remain visible but faded.

Notes are spelled to match the selected scale rather than always using sharps. For example, F major displays B♭ where an A♯ would sound at the same fret. Background colors behind the fret board indicate octaves, and those colors are consistent across instruments. Instrument, tuning, root, and scale selections are saved in the browser via `localStorage`, so the app reopens where you left off.

## Project structure

- `src/components/` — fret board UI (`Fretboard`, `String`, `Inlay`, `Note`) plus the header, footer, and in-app instructions
- `src/controls/` — instrument, tuning, root, and scale selectors
- `src/context/instrument-rack.ts` — instrument and tuning definitions
- `src/context/scales.ts` — scale definitions, note spelling, and pitch-class helpers
- `src/context/notation.ts` — conversions between MIDI numbers and spelled notes
- `src/persistence/` — `localStorage` hydration and storage
- `src/App.jsx` — application shell

## Styling

Colors, type, and spacing come from [Thudsystem](https://github.com/thudfactor/thudsystem). `tailwind.config.js` exposes them as utilities such as `p-thud-xs` and `text-thud-md`. Fretr's own tokens, such as the octave colors, start with `--fretr-` and are defined in `src/css/tailwind.css`.

## Instruments and tunings

Instrument data lives in `src/context/instrument-rack.ts`. Each instrument sets its number of frets, the positions of its inlays, and one or more tunings. Here is a four-string, 18-fret ukulele with standard ("Reentrant") and Low G tunings:

```ts
const ukulele: Instrument = {
  slug: "ukulele",
  name: "Ukulele",
  frets: 18,
  inlays: [5, 7, 10, 12],
  tunings: [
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
  ],
};
```

The array length of a tuning's `strings` property determines how many strings the instrument has. This must be consistent across all tunings for that instrument. A seven-string guitar or a five-string bass should therefore be defined as its own instrument, not as an alternate tuning on a six-string. The numbers are the MIDI notes played when each string is open; Middle C is `60`. List strings in chord-diagram order, from the highest-numbered string down to string 1.

`stringWidth` controls the relative display thickness of each string, so thicker strings can be drawn thicker. `inlays` lists the frets that receive a marker.

## Scales

Scales are defined independently of instruments in `src/context/scales.ts`. Here is the Ionian (major) scale:

```ts
{
  slug: "ionian",
  name: "Major (Ionian)",
  description: "",
  highlight: [],
  formula: "2 2 1 2 2 2 1",
  degrees: [1, 2, 3, 4, 5, 6, 7],
}
```

Scales are not defined by notes but by the relationships between them, starting at an arbitrary root. The difference between A major and F major is simply the starting position. The `formula` property describes the interval, in semitones, between each note. What music instructors call a "Whole Step" is `2` and a "Half Step" is `1`, so the major scale pattern `W W H W W W H` becomes `2 2 1 2 2 2 1`. Numbers are used instead of letters because some scales (such as pentatonic scales) have larger gaps between notes, and because the numbers make MIDI math convenient.

The `degrees` property names each note the way musicians do, and controls how the scale is spelled. Each scale degree selects a letter (degree 1 is the root's letter, degree 2 the next letter up, and so on), and the necessary ♭/♯ is calculated from the pitch. That is why F major is written `F G A B♭ C D E` rather than `F G A A♯ C D E`. `degrees` must have the same length as the number of notes in `formula`. The chromatic scale is the exception: it has twelve notes but only seven letters, so its `degrees` array is empty and Fretr falls back to standard sharp or flat spellings.

`highlight` holds zero-based indexes into the scale's notes for any notes that deserve a special color. For example, the minor blues scale marks its ♭5 "blue note":

```ts
{
  slug: "minor-blues",
  name: "Minor Blues",
  description: "",
  highlight: [3],
  formula: "3 2 1 1 3 2",
  degrees: [1, "♭3", 4, "♭5", 5, "♭7"],
}
```

`description` is reserved for future use by the interface. Note names support double accidentals (𝄫 and 𝄪) for theoretical keys, and the test suite checks that every spelled scale sounds the same as its formula and that seven-note scales use each letter exactly once.

## Deployment

The production build is deployed as a static Cloudflare Worker. `wrangler.jsonc` points Wrangler at `dist/` and serves `index.html` for unknown paths, so client-side routes work. The configured custom domain is `fretr.thudfactor.com`.

```sh
npm run deploy
```

Run `npm run deploy:dry-run` first if you want to validate the build and Worker configuration without publishing.

## License

[All rights reserved](LICENSE). This repository is public so that people can read it. It isn't open source, and using any part of the code needs written permission.
