export function Header({ ...attr }: React.ComponentProps<"header">) {
  return (
    <header {...attr}>
      <div className="flex justify-between items-center">
        <div className="font-display text-thud-2xl">
          <a className="hover:text-link-hover" href="/">
            Fretr
          </a>
        </div>
        <div className="text-thud-md font-medium">
          <a
            className="inline-block mx-thud-xs hover:text-link-hover"
            href="https://github.com/thudfactor/fretr"
          >
            <i className="fab fa-github-alt mr-2"></i> Source
          </a>
          <a
            className="inline-block hover:text-link-hover"
            href="http://www.thudfactor.com/"
          >
            <i className="fas fa-user-astronaut mr-2"></i> Thudfactor
          </a>
        </div>
      </div>
    </header>
  );
}
