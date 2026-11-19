import { type FretBoardStateType } from "@/components/Fretboard";
import storageAvailable from "storage-available";
import { getInstrument, getTuning } from "@/context";

const stashedKey = "fretrState";

export function hydrateLoadedState(fallback: FretBoardStateType) {
  if (storageAvailable("localStorage")) {
    const loadedState = localStorage.getItem(stashedKey);
    if (!loadedState) return fallback;
    try {
      const parsedState = JSON.parse(loadedState);
      const { instrument, tuning, root, scale } = parsedState;
      [instrument, tuning, root, scale].forEach((key) => {
        if (!key || typeof key !== "string")
          throw `Missing or invalid ${key} in local storage.`;
      });
      return {
        instrument: getInstrument(instrument),
        tuning: getTuning(instrument, tuning),
        root,
        scale,
      };
    } catch (e) {
      console.warn("local storage state validation failed, using default.", e);
    }
  }
  return fallback;
}

export function stashState({
  instrument,
  tuning,
  root,
  scale,
}: FretBoardStateType) {
  if (!storageAvailable("localStorage")) return;
  try {
    const encoded = JSON.stringify({
      instrument: instrument.slug,
      tuning: tuning.slug,
      root: root,
      scale: scale,
    });
    localStorage.setItem(stashedKey, encoded);
  } catch (e) {
    console.warn("Error storing state", e);
  }
}
