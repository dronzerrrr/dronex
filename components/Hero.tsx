"use client";

import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black px-6 pt-28 text-white">
      
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.04] blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Digital studio for ambitious businesses
          </div>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.04em] sm:text-6xl lg:text-7xl xl:text-8xl">
            We build
            <br />
            <span className="text-white/40">digital experiences</span>
            <br />
            that grow.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-7 text-white/50 sm:text-lg">
            High-performance websites, web applications and digital solutions
            designed to turn your online presence into a business asset.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:scale-[1.02]"
            >
              Start a Project
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white/80 transition hover:bg-white/[0.05]"
            >
              View Our Work
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/40">
            <span className="flex items-center gap-2">
              <Check size={14} />
              Fast performance
            </span>

            <span className="flex items-center gap-2">
              <Check size={14} />
              Mobile-first
            </span>

            <span className="flex items-center gap-2">
              <Check size={14} />
              SEO-ready
            </span>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative hidden lg:block"
        >
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-3 shadow-2xl">
            
            {/* Fake Browser */}
            <div className="h-full overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0b0b0b]">
              
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />

                <div className="ml-5 h-6 flex-1 rounded-md bg-white/[0.04]" />
              </div>

              <div className="p-7">
                <div className="text-[10px] uppercase tracking-[0.3em] text-white/30">
                  DRONEX / DIGITAL
                </div>

                <div className="mt-8 h-3 w-2/3 rounded bg-white/10" />
                <div className="mt-3 h-3 w-1/2 rounded bg-white/10" />

                <div className="mt-8 grid grid-cols-2 gap-3">
                  <div className="h-28 rounded-2xl border border-white/10 bg-white/[0.03]" />
                  <div className="h-28 rounded-2xl border border-white/10 bg-white/[0.03]" />
                </div>

                <div className="mt-3 h-36 rounded-2xl border border-white/10 bg-white/[0.03]" />

                <div className="mt-6 flex gap-3">
                  <div className="h-10 w-28 rounded-full bg-white" />
                  <div className="h-10 w-24 rounded-full border border-white/10" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -bottom-5 -left-8 rounded-2xl border border-white/10 bg-black/90 p-4 shadow-2xl backdrop-blur-xl"
          >
            <div className="text-[10px] uppercase tracking-widest text-white/30">
              Performance
            </div>

            <div className="mt-1 text-2xl font-semibold">
              98<span className="text-white/30">/100</span>
            </div>

            <div className="mt-1 text-xs text-emerald-400">
              Optimized for speed
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll */}
      <motion.a
        href="#services"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-white/30 md:flex"
      >
        Scroll to explore
        <ArrowDown size={14} />
      </motion.a>
    </section>
  );
}