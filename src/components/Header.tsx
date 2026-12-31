interface HeaderProps {
  onLaunchFireworks: () => void;
}

export function Header({ onLaunchFireworks }: HeaderProps) {
  return (
    <header className="glass-nav sticky top-0 z-40 w-full">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:gap-8 sm:px-8">
        <a
          href="#countdown"
          className="font-display text-xl font-semibold tracking-wide text-[#F7F3EE] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-85 sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C170]"
        >
          For Nidhi
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 text-sm font-medium text-[#D6CEC3] md:flex"
        >
          <a
            href="#countdown"
            className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F7F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C170]"
          >
            Countdown
          </a>
          <a
            href="#gallery"
            className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F7F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C170]"
          >
            Gallery
          </a>
          <a
            href="#letter"
            className="whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#F7F3EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C170]"
          >
            Letter
          </a>
        </nav>

        <button
          type="button"
          onClick={onLaunchFireworks}
          className="shrink-0 whitespace-nowrap rounded-full border border-[#E8C170]/50 bg-[#E8C170]/16 px-4 py-2 text-xs font-medium tracking-wide text-[#FFF4DA] backdrop-blur-md transition-all duration-200 hover:border-[#E8C170]/80 hover:bg-[#E8C170]/28 active:scale-[0.98] sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
        >
          Launch Fireworks
        </button>
      </div>
    </header>
  );
}
