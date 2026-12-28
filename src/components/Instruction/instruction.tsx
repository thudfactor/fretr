export function Instruction() {
  return (
    <div className="editorial p-thud-xs leading-[var(--thud-lineheight-md)]">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-thud-xl font-semibold mb-thud-xs">
          Welcome to Fretr!
        </h1>
        <p className="mb-thud-xs">
          <i>Fretr</i> is a visualization tool for ukulele, guitar, and bass.
          You can change your instrument, select one of its tunings, choose a
          scale, and select a root note in the controls above. Fretr will then
          show you the notes on the fret board for that instrument, tuning, and
          scale.
        </p>
        <p>Notice the following:</p>
        <ul className="my-thud-sm mx-thud-xs list-disc">
          <li className="mb-thud-xs">
            All notes in the current scale are highlighted. The root note is
            highlighted in brown.
          </li>
          <li className="mb-thud-xs">
            Notes outside the current scale are still shown, but faded, so you
            can see the whole fret board at a glance.
          </li>
          <li className="mb-thud-xs">
            Some scales, like the Blues scales, have special notes as well.
            These notes are highlighted in blue. (For the blues scale, this is
            the "blue note.")
          </li>
          <li className="mb-thud-xs">
            Notes are spelled to match the selected scale. F major, for example,
            shows B♭ rather than A♯, even though both names describe the same
            note.
          </li>
          <li className="mb-thud-xs">
            The background colors behind the fret board display octave ranges.
            If two notes of the same name also have the same background color,
            these are exactly the same note. If they are on two different
            background colors, they are the same note name, but in a different
            octave.
          </li>
          <li className="mb-thud-xs">
            Octave colors are consistent across instruments.
          </li>
          <li className="mb-thud-xs">
            Your instrument, tuning, root, and scale are saved in your browser,
            so Fretr opens where you left off.
          </li>
          <li className="mb-thud-xs">
            On narrow screens, the fret board scrolls horizontally.
          </li>
        </ul>
        <p className="mb-thud-xl">
          For more technical information or to find out how to contribute
          tunings or instrument definitions,{" "}
          <a
            className="text-link underline hover:text-link-hover"
            href="https://github.com/thudfactor/fretr"
          >
            see the github repo
          </a>
          .
        </p>
      </div>
    </div>
  );
}
