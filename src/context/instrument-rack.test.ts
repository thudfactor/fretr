import { getInstrument, getTuning } from "./instrument-rack.js";

test("Get a guitar off the rack", () => {
  const guitar = getInstrument("guitar");
  expect(guitar.slug).toBe("guitar");
});

test("fail to get an unknown instrument off the rack", () => {
  expect(() => getInstrument("flugelhorn")).toThrow(
    "Can't find instrument flugelhorn",
  );
});

test("Get the standard tuning for a ukulele", () => {
  const ukeStd = getTuning("ukulele", "standard");
  expect(ukeStd.slug).toBe("standard");
});

test("fail to get an unknown tuning for a ukulele", () => {
  // Wrap invocation in an arrow function so thrown error
  // doesn't exit the test
  expect(() => getTuning("ukulele", "Drop Q")).toThrow(
    "Can't find tuning Drop Q for ukulele",
  );
});

test("fail to get a tuning for an unknown instrument", () => {
  expect(() => getTuning("flugelhorn", "Drop Q")).toThrow(
    "Can't find instrument flugelhorn",
  );
});
