export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-10 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xl font-bold tracking-[0.06em]">DRONEX</p>

          <p className="mt-2 max-w-sm text-sm text-white/30">
            Digital experiences for businesses ready to move forward.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/45">
          <a href="#services" className="transition hover:text-white">
            Services
          </a>

          <a href="#work" className="transition hover:text-white">
            Work
          </a>

          <a href="#process" className="transition hover:text-white">
            Process
          </a>

          <a href="#about" className="transition hover:text-white">
            About
          </a>

          <a href="#contact" className="transition hover:text-white">
            Contact
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/20 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 DRONEX. All rights reserved.</span>
        <span>Concept portfolio</span>
      </div>
    </footer>
  );
}