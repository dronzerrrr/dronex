"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Check,
  Clock3,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const programs = [
  {
    number: "01",
    name: "Strength",
    description:
      "Build power, control and long-term performance through structured programming.",
  },
  {
    number: "02",
    name: "Conditioning",
    description:
      "Improve endurance, movement and athletic capacity with focused sessions.",
  },
  {
    number: "03",
    name: "Performance",
    description:
      "A structured path for people training toward serious goals.",
  },
];

const benefits = [
  "Coach-led programming",
  "Modern training environment",
  "Flexible membership plans",
  "Progress-focused experience",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
};

export default function ForgePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#101010] text-white">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#101010]/80 px-5 py-3 backdrop-blur-xl">
          <a
            href="/work/forge"
            className="text-xs font-black uppercase tracking-[0.3em]"
          >
            FORGE
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.16em] text-white/40 md:flex">
            <a href="#training" className="hover:text-white">
              Training
            </a>
            <a href="#programs" className="hover:text-white">
              Programs
            </a>
            <a href="#join" className="hover:text-white">
              Join
            </a>
          </nav>

          <a
            href="#join"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-black"
          >
            Join FORGE
            <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-6 pb-20 pt-36 sm:pt-40">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_28%,rgba(255,130,55,.13),transparent_22%)]" />
          <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,rgba(255,255,255,.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.25)_1px,transparent_1px)] [background-size:70px_70px]" />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-white/20" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-white/35">
                DRONEX concept
              </span>
            </div>

            <h1 className="mt-7 text-[4rem] font-black uppercase leading-[0.84] tracking-[-0.06em] sm:text-6xl lg:text-[6.6rem]">
              Train
              <br />
              harder.
              <br />
              <span className="text-white/25">Live stronger.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-white/45">
              FORGE is a modern fitness concept built around structured
              training, focused coaching and consistency.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#join"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
              >
                Start training
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#programs"
                className="rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/75"
              >
                View programs
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/35">
              <span className="inline-flex items-center gap-2">
                <Activity size={13} />
                Strength · Conditioning
              </span>

              <span className="inline-flex items-center gap-2">
                <Clock3 size={13} />
                6 AM–11 PM
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#191919] shadow-[0_35px_120px_rgba(0,0,0,0.35)]">
              <Image
                src="/projects/forge.png"
                alt="FORGE fitness concept"
                width={1536}
                height={3072}
                priority
                className="h-auto w-full"
              />

              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/15 bg-black/45 p-5 backdrop-blur-md sm:inset-x-7 sm:bottom-7">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">
                  FORGE / 01
                </p>

                <p className="mt-2 text-2xl font-black uppercase leading-none sm:text-3xl">
                  Show up.
                  <br />
                  Put in the work.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="training" className="border-y border-white/10 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.7fr_1.3fr]">
          <motion.div {...fadeUp}>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
              Training philosophy
            </p>

            <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] sm:text-6xl">
              No shortcuts.
              <br />
              <span className="text-white/25">Just work.</span>
            </h2>
          </motion.div>

          <motion.div {...fadeUp}>
            <p className="max-w-2xl text-lg leading-8 text-white/45">
              FORGE is designed around consistency. The experience helps
              members understand what to do, why it matters and what comes
              next.
            </p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <Check size={17} />

                  <p className="mt-8 text-sm text-white/65">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp}>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
              Programs
            </p>

            <h2 className="mt-4 text-5xl font-black uppercase tracking-[-0.055em] sm:text-6xl">
              Train with purpose.
            </h2>
          </motion.div>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {programs.map((program, index) => (
              <motion.div
                key={program.name}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="grid gap-5 py-9 md:grid-cols-[80px_0.8fr_1.2fr_auto] md:items-center"
              >
                <span className="text-xs text-white/20">
                  {program.number}
                </span>

                <h3 className="text-2xl font-black uppercase tracking-tight">
                  {program.name}
                </h3>

                <p className="max-w-xl text-sm leading-6 text-white/40">
                  {program.description}
                </p>

                <ArrowUpRight
                  size={18}
                  className="text-white/30"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="px-6 pb-28">
        <motion.div
          {...fadeUp}
          className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3"
        >
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
            <ShieldCheck size={19} />
            <p className="mt-8 text-xl font-semibold">Structured</p>
            <p className="mt-3 text-sm leading-6 text-white/40">
              A clear system designed to make consistency easier.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
            <Activity size={19} />
            <p className="mt-8 text-xl font-semibold">Performance</p>
            <p className="mt-3 text-sm leading-6 text-white/40">
              Training built around measurable progress.
            </p>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7">
            <Check size={19} />
            <p className="mt-8 text-xl font-semibold">Consistency</p>
            <p className="mt-3 text-sm leading-6 text-white/40">
              The environment is built to keep people coming back.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Join */}
      <section id="join" className="px-6 pb-28">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl rounded-[2rem] bg-white px-7 py-14 text-black sm:px-12 sm:py-20"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-black/35">
                Project concept
              </p>

              <h2 className="mt-5 max-w-3xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.055em] sm:text-6xl">
                Build the version
                <br />
                that lasts.
              </h2>
            </div>

            <a
              href="/#contact"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-black px-6 py-3.5 text-sm font-medium text-white"
            >
              Build something similar
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 text-xs text-white/30">
          <span>FORGE — DRONEX concept</span>

          <a href="/" className="inline-flex items-center gap-1 text-white/60">
            Back to DRONEX
            <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
    </main>
  );
}