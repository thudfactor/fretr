import styles from "./inlay.module.css";

interface InlayProps {
  fret: number;
  numStrings: number;
}

export function Inlay({ fret, numStrings }: InlayProps) {
  return (
    <div
      className={`relative row-start-1 col-start-${fret + 1} col-end-${
        fret + 2
      } row-end-${numStrings + 1}`}
    >
      <div className={styles.inlay}>{fret === 12 ? "❖" : "♦︎"}</div>
    </div>
  );
}
