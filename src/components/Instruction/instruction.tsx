export function Instruction() {
  return (
    <div className="editorial p-5 text-xl leading-loose font-serif text-gray-100">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-lg font-semibold mb-5">Welcome to Fretr!</h1>
        <p className="mb-5">
          <i>Fretr</i> is a visualization tool for ukulele, guitar, and bass.
          You can change your instrument, select one of its tunings, choose a
          scale, and select a root note in the controls above. Fretr will then
          show you the notes on the fret board for that instrument, tuning, and
          scale.
        </p>
        <p>Notice the following:</p>
        <ul className="my-10 mx-5 list-disc">
          <li className="mb-5">
            All notes in the current scale are highlighted. The root note is
            highlighted in green.
          </li>
          <li className="mb-5">
            Notes outside the current scale are still shown, but faded, so you
            can see the whole fret board at a glance.
          </li>
          <li className="mb-5">
            Some scales, like the Blues scales, have special notes as well.
            These notes are highlighted in blue. (For the blues scale, this is
            the "blue note.")
          </li>
          <li className="mb-5">
            Notes are spelled to match the selected scale. F major, for example,
            shows B♭ rather than A♯, even though both names describe the same
            note.
          </li>
          <li className="mb-5">
            The background colors behind the fret board display octave ranges.
            If two notes of the same name also have the same background color,
            these are exactly the same note. If they are on two different
            background colors, they are the same note name, but in a different
            octave.
          </li>
          <li className="mb-5">
            Octave colors are consistent across instruments.
          </li>
          <li className="mb-5">
            Your instrument, tuning, root, and scale are saved in your browser,
            so Fretr opens where you left off.
          </li>
          <li className="mb-5">
            On narrow screens, the fret board scrolls horizontally.
          </li>
        </ul>
        <p className="mb-20">
          For more technical information or to find out how to contribute
          tunings or instrument definitions,{" "}
          <a href="https://github.com/thudfactor/fretr">see the github repo</a>.
        </p>
      </div>
    </div>
  );
}
