interface StringProps {
  frets: number;
  stringNumber: number;
  stringWidth: number;
}

export function String({ frets, stringNumber, stringWidth }: StringProps) {
  return (
    <div
      className={`relative string-${stringNumber} col-start-1 col-span-${
        frets + 1
      }`}
    >
      <div
        className="absolute top-1/2 left-0 right-0 -translate-y-1/2 bg-gray-500 opacity-25"
        style={{ height: `${stringWidth}px` }}
      ></div>
    </div>
  );
}
