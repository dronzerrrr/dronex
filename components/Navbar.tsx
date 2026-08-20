"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-2xl border border-white/10 bg-black/60 px-5 py-3 backdrop-blur-xl md:px-6">
        
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-black">
            <span className="text-sm font-black">D</span>
          </div>

          <span className="text-lg font-bold tracking-tight text-white">
            DRONEX
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#services" className="text-sm text-white/60 transition hover:text-white">
            Services
          </a>

          <a href="#work" className="text-sm text-white/60 transition hover:text-white">
            Work
          </a>

          <a href="#process" className="text-sm text-white/60 transition hover:text-white">
            Process
          </a>

          <a href="#about" className="text-sm text-white/60 transition hover:text-white">
            About
          </a>
        </nav>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition hover:bg-white/90 md:flex"
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/10 bg-black/95 p-5 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-5">
            <a href="#services" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              Services
            </a>

            <a href="#work" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              Work
            </a>

            <a href="#process" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              Process
            </a>

            <a href="#about" onClick={() => setOpen(false)} className="text-white/70 hover:text-white">
              About
            </a>

            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 font-semibold text-black"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}