import {
  findScale,
  makeScale,
  notes,
  pitchClassOf,
  scales,
  usesFlats,
} from "./scales";

test("unknown scales return undefined", () => {
  // @ts-expect-error
  expect(findScale("fish")).toBeUndefined();
});

test("locrian slug returns Locrian scale", () => {
  const scale = findScale("locrian");
  expect(scale?.name).toBe("Locrian");
});

test("Failing to find a scale name returns the chromatic scale at the root specified", () => {
  // @ts-expect-error
  const scale = makeScale("A", "stupidian").join(" ");
  expect(scale).toBe("A A♯ B C C♯ D D♯ E F F♯ G G♯");
});

test("Failing to find a scale root returns an empty scale", () => {
  // @ts-expect-error
  const scale = makeScale("Q", "stupidian").join(" ");
  expect(scale).toBe("");
});

test("Make a C Major scale", () => {
  const scale = makeScale("C", "ionian").join(" ");
  expect(scale).toBe("C D E F G A B");
});

test("Make an F Major scale using B♭ rather than A♯", () => {
  // F is usually thought of as a "sharp" root (F♯ is in the G major key
  // signature), but F major itself has a flat. The letter comes from the
  // fourth scale degree, which is B, so the spelling must be B♭.
  const scale = makeScale("F", "ionian").join(" ");
  expect(scale).toBe("F G A B♭ C D E");
});

test("Make a G♭ Major scale, which needs C♭", () => {
  // C♭ is the same key as B on a piano, but G♭ major is written with C♭
  // because its fourth degree is a C.
  const scale = makeScale("G♭", "ionian").join(" ");
  expect(scale).toBe("G♭ A♭ B♭ C♭ D♭ E♭ F");
});

test("Make an F♯ Major scale, which needs E♯", () => {
  const scale = makeScale("F♯", "ionian").join(" ");
  expect(scale).toBe("F♯ G♯ A♯ B C♯ D♯ E♯");
});

test("Make a C♯ Major scale, which needs E♯ and B♯", () => {
  const scale = makeScale("C♯", "ionian").join(" ");
  expect(scale).toBe("C♯ D♯ E♯ F♯ G♯ A♯ B♯");
});

test("Make a D♯ Major scale, which needs double sharps", () => {
  // D♯ major is a theoretical key that never appears in practice, but it is
  // reachable from the root picker and should still be spelled consistently
  // rather than mixing sharps and flats. F𝄪 is the same piano key as G, and
  // C𝄪 the same key as D.
  const scale = makeScale("D♯", "ionian").join(" ");
  expect(scale).toBe("D♯ E♯ F𝄪 G♯ A♯ B♯ C𝄪");
});

test("Make an A Minor scale", () => {
  const scale = makeScale("A", "aeolian").join(" ");
  expect(scale).toBe("A B C D E F G");
});

test("Make a D Minor scale using B♭ rather than A♯", () => {
  const scale = makeScale("D", "aeolian").join(" ");
  expect(scale).toBe("D E F G A B♭ C");
});

test("Make an A♭ Minor scale, which needs C♭ and F♭", () => {
  const scale = makeScale("A♭", "aeolian").join(" ");
  expect(scale).toBe("A♭ B♭ C♭ D♭ E♭ F♭ G♭");
});

test("Make a D♭ Minor scale, which needs a double flat", () => {
  // The sixth degree of D♭ minor is B𝄫, the same piano key as A. It has to be
  // spelled as a B because it is the sixth letter above D.
  const scale = makeScale("D♭", "aeolian").join(" ");
  expect(scale).toBe("D♭ E♭ F♭ G♭ A♭ B𝄫 C♭");
});

test("Make a D Dorian scale with no accidentals", () => {
  // D dorian shares C major's key signature. Even though D major is a sharp
  // key, dorian's seventh degree is C♮, and its third is F♮.
  const scale = makeScale("D", "dorian").join(" ");
  expect(scale).toBe("D E F G A B C");
});

test("Make a G Dorian scale, which belongs to F major's key signature", () => {
  // The mode, not the root, decides: G major is a sharp key, but G dorian
  // needs B♭ and F♮.
  const scale = makeScale("G", "dorian").join(" ");
  expect(scale).toBe("G A B♭ C D E F");
});

test("Make a B♭ Major scale", () => {
  const scale = makeScale("B♭", "ionian").join(" ");
  expect(scale).toBe("B♭ C D E♭ F G A");
});

test("Make an A harmonic-minor scale", () => {
  const scale = makeScale("A", "harmonic-minor").join(" ");
  expect(scale).toBe("A B C D E F G♯");
});

test("Make a C major pentatonic scale", () => {
  const scale = makeScale("C", "major-pentatonic").join(" ");
  expect(scale).toBe("C D E G A");
});

test("Make a C minor pentatonic scale", () => {
  const scale = makeScale("C", "minor-pentatonic").join(" ");
  expect(scale).toBe("C E♭ F G B♭");
});

test("Make an E major blues scale", () => {
  const scale = makeScale("E", "major-blues").join(" ");
  expect(scale).toBe("E F♯ G G♯ B C♯");
});

test("Make an E minor blues scale", () => {
  // The blue note is B♭, not A♯: it is a flattened fifth degree, so it keeps
  // the fifth's letter.
  const scale = makeScale("E", "minor-blues").join(" ");
  expect(scale).toBe("E G A B♭ B D");
});

test("usesFlats follows the scale's own accidentals", () => {
  expect(usesFlats(makeScale("F", "ionian"))).toBe(true);
  expect(usesFlats(makeScale("A♭", "ionian"))).toBe(true);
  expect(usesFlats(makeScale("G", "harmonic-minor"))).toBe(true);
  expect(usesFlats(makeScale("D", "ionian"))).toBe(false);
  expect(usesFlats(makeScale("C", "ionian"))).toBe(false);
});

test("double accidentals count as two semitones", () => {
  expect(pitchClassOf("C𝄪")).toBe(2);
  expect(pitchClassOf("D𝄫")).toBe(0);
});

test("every spelled scale sounds the same as its formula", () => {
  // Spelling only changes the names. The pitches must still match the
  // semitone formula, or a spelling bug has changed how a scale sounds.
  for (const root of notes) {
    for (const definition of scales) {
      const scale = makeScale(root, definition.slug);
      const expectedPitches: number[] = [];
      let current = pitchClassOf(root);
      for (const step of definition.formula.split(" ")) {
        expectedPitches.push(current);
        current = (current + Number(step)) % 12;
      }

      expect(scale.map(pitchClassOf)).toEqual(expectedPitches);
    }
  }
});

test("heptatonic scales use each letter exactly once", () => {
  // This is the rule that forces the accidentals: seven notes, seven letters.
  for (const root of notes) {
    for (const definition of scales) {
      if (definition.degrees.length !== 7) continue;
      const letters = makeScale(root, definition.slug).map((note) => note[0]);
      expect(new Set(letters).size).toBe(7);
    }
  }
});
