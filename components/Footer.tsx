export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
        
        <div>
          <h3 className="text-2xl font-bold">DRONEX</h3>

          <p className="mt-2 max-w-md text-sm text-white/40">
            Digital experiences built for growth.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-white/50">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 pt-6 text-xs text-white/30">
        © 2026 DRONEX. All rights reserved.
      </div>
    </footer>
  );
}