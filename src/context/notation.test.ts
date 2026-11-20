import { noteToMidi, midiToNote, noteForPitch } from "./notation";

test("returns middle C", () => {
  const middleC = midiToNote(60);
  expect(middleC.name).toBe("C");
  expect(middleC.octave).toBe(4);
});

test("returns middle C with flats", () => {
  const { name, octave } = midiToNote(60, { flats: true });
  expect(name).toBe("C");
  expect(octave).toBe(4);
});

test("returns F♯3", () => {
  const { name, octave } = midiToNote(54);
  expect(name).toBe("F♯");
  expect(octave).toBe(3);
});

test("returns G♭3", () => {
  const { name, octave } = midiToNote(54, { flats: true });
  expect(name).toBe("G♭");
  expect(octave).toBe(3);
});

test("returns E♭4 with flats", () => {
  const { name, octave } = midiToNote(63, { flats: true });
  expect(name).toBe("E♭");
  expect(octave).toBe(4);
});

test("returns E4 with flats", () => {
  const { name, octave } = midiToNote(64, { flats: true });
  expect(name).toBe("E");
  expect(octave).toBe(4);
});

test("returns lower bound", () => {
  const { name, octave } = midiToNote(21);
  expect(name).toBe("A");
  expect(octave).toBe(0);
});

test("returns upper bound", () => {
  const { name, octave } = midiToNote(108);
  expect(name).toBe("C");
  expect(octave).toBe(8);
});

test("throws on low values", () => {
  expect(() => {
    midiToNote(20);
  }).toThrow();
});

test("throws on high values", () => {
  expect(() => {
    midiToNote(109);
  }).toThrow();
});

test("Returns 60 for middle C", () => {
  const noteID = noteToMidi({ name: "C", octave: 4 });
  expect(noteID).toBe(60);
});

test("Returns 108 for C8", () => {
  const noteID = noteToMidi({ name: "C", octave: 8 });
  expect(noteID).toBe(108);
});

test("Returns 21 for A0", () => {
  const noteID = noteToMidi({ name: "A", octave: 0 });
  expect(noteID).toBe(21);
});

test("Returns 32 for G♯", () => {
  const noteID = noteToMidi({ name: "G♯", octave: 1 });
  expect(noteID).toBe(32);
});

test("Returns 32 for A♭", () => {
  const noteID = noteToMidi({ name: "A♭", octave: 1 });
  expect(noteID).toBe(32);
});

test("Returns 27 for E♭1", () => {
  const noteID = noteToMidi({ name: "E♭", octave: 1 });
  expect(noteID).toBe(27);
});

test("Returns 65 for E♯4", () => {
  const noteID = noteToMidi({ name: "E♯", octave: 4 });
  expect(noteID).toBe(65);
});

test("Returns 72 for B♯4, which sounds like C5", () => {
  // B♯ is a real spelling even though a piano has no B♯ key. Its octave
  // number follows the written letter, so B♯4 is one semitone above B4.
  const noteID = noteToMidi({ name: "B♯", octave: 4 });
  expect(noteID).toBe(72);
});

test("Returns 59 for C♭4, which sounds like B3", () => {
  const noteID = noteToMidi({ name: "C♭", octave: 4 });
  expect(noteID).toBe(59);
});

test("Returns 62 for C𝄪4", () => {
  const noteID = noteToMidi({ name: "C𝄪", octave: 4 });
  expect(noteID).toBe(62);
});

test("throws on non-existent notes", () => {
  // Values normally caught by type-checking can leak through
  // serialized state, so guard against them at runtime too.
  expect(() => {
    // @ts-expect-error - intentionally not a valid Notes
    noteToMidi({ name: "H", octave: 1 });
  }).toThrow();
});

test("throws on super low notes", () => {
  // Wrap invocation in an arrow function so thrown error
  // doesn't exit the test
  expect(() => {
    noteToMidi({ name: "C", octave: 0 });
  }).toThrow();
});

test("throws on super high notes", () => {
  expect(() => {
    noteToMidi({ name: "A", octave: 8 });
  }).toThrow();
});

test("throws on low octaves", () => {
  expect(() => {
    noteToMidi({ name: "A", octave: -1 });
  }).toThrow();
});

test("throws on high octaves", () => {
  expect(() => {
    noteToMidi({ name: "A", octave: 10 });
  }).toThrow();
});

test("noteForPitch keeps the spelling it is given", () => {
  expect(noteForPitch("B♭", 70)).toEqual({ name: "B♭", octave: 4 });
  expect(noteForPitch("A♯", 70)).toEqual({ name: "A♯", octave: 4 });
});

test("noteForPitch names the octave after the written letter", () => {
  // C5 and B♯4 are the same piano key, but notation puts them in different
  // octaves because octave numbers count letter names, not pitch.
  expect(noteForPitch("C", 72)).toEqual({ name: "C", octave: 5 });
  expect(noteForPitch("B♯", 72)).toEqual({ name: "B♯", octave: 4 });
  expect(noteForPitch("C♭", 59)).toEqual({ name: "C♭", octave: 4 });
});
