// The fretboard is generally a very large grid, so let's create a lot more
// grid classes than tailwind generally gives us.

// Handy range generator function to give us arrays of values
// between certain numbers.
function* range(start, end) {
  for (let i = start; i <= end; i++) {
    yield i;
  }
}

// Tailwind configuration elements are all objects
// where the key is used as part of the class name
// and the value is the corresponding CSS property.
//
// Spreading across the range function will let us
// create these quite rapidly, as opposed to hand-writing
// the object litereals.
const spacingExpansion = Object.fromEntries(
  [...range(1, 12)].map((i) => [`${i}px`, `${i}px`])
);

// We can start this at 7 because tailwind provides 1-6
const gridRowExpansion = Object.fromEntries(
  [...range(7, 26)].map((i) => [i, `${i}`])
);

// similar
const gridColExpansion = Object.fromEntries(
  [...range(13, 26)].map((i) => [i, `${i}`])
);

// similar
const gridColSpanExpansion = Object.fromEntries(
  [...range(13, 30)].map((i) => [`span-${i}`, `span ${i} / span ${i}`])
);

const borderWidthsExpansion = Object.fromEntries(
  [...range(1, 12)].map((i) => [i, `${i}px`])
);

// The design system's scales, exposed as Tailwind utilities such as
// `p-thud-sm`, `text-thud-md` and `rounded-thud-sm`.
const thudSteps = (scale, steps) =>
  Object.fromEntries(
    steps.map((step) => [`thud-${step}`, `var(--thud-${scale}-${step})`])
  );

const thudSpacing = thudSteps("space", ["3xs", "2xs", "xs", "sm", "md", "lg", "xl"]);
const thudFontSize = thudSteps("fontsize", ["xs", "sm", "md", "lg", "xl", "2xl"]);
const thudRadius = thudSteps("radius", ["sm", "md", "lg", "full"]);

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/**/*.html",
  ],
  // Fretboard layout classes are composed programmatically, so tailwind
  // cannot see them in the source. These patterns keep them in the build.
  safelist: [
    { pattern: /(col|row)-(start|span|end)/ },
    ...[...range(1, 12)].flatMap((i) => [`h-${i}px`, `-my-${i}px`]),
  ],
  theme: {
    extend: {
      flex: {
        full: "1 1 100%",
      },
      inset: {
        "1/2": "50%",
      },
      spacing: { ...spacingExpansion, ...thudSpacing },
      fontSize: thudFontSize,
      borderRadius: thudRadius,
      colors: {
        page: "var(--thud-background)",
        ink: "var(--thud-foreground)",
        link: "var(--thud-link-normal)",
        "link-hover": "var(--thud-link-hover)",
        masthead: "var(--thud-surface-1)",
        "masthead-ink": "var(--thud-surface-1-contrast)",
        neck: "var(--thud-surface-4)",
        "neck-ink": "var(--thud-surface-4-contrast)",
        "neck-edge": "var(--thud-accent-4)",
        board: "var(--fretr-board)",
        "board-ink": "var(--fretr-board-ink)",
        wire: "var(--fretr-wire)",
        "note-root": "var(--fretr-note-root)",
        "note-special": "var(--fretr-note-special)",
        "note-scale": "var(--fretr-note-scale)",
        "note-ink": "var(--fretr-note-ink)",
      },
      borderColor: {
        control: "var(--thud-bordercolor-control)",
        divider: "var(--thud-bordercolor-divider)",
      },
      borderWidth: borderWidthsExpansion,
      gridColumn: gridColSpanExpansion,
      gridColumnStart: gridColExpansion,
      gridColumnEnd: gridColExpansion,
      gridRowStart: gridRowExpansion,
      gridRowEnd: gridRowExpansion,
    },
    fontFamily: {
      sans: ["var(--thud-font-text)"],
      display: ["Satisfy", "serif"],
    },
  },
  plugins: [],
};
