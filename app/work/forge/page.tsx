"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Check,
  Clock,
  MapPin,
  Phone,
} from "lucide-react";

const programs = [
  {
    name: "Strength",
    detail: "Build power, control and long-term performance.",
  },
  {
    name: "Conditioning",
    detail: "Improve endurance, movement and athletic capacity.",
  },
  {
    name: "Performance",
    detail: "Structured training for serious goals and serious progress.",
  },
];

const benefits = [
  "Coach-led programming",
  "Personal training options",
  "Modern training environment",
  "Flexible membership plans",
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export default function ForgePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#111111] text-white">
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#111111]/80 px-5 py-3 backdrop-blur-xl">
          <a
            href="/work/forge"
            className="text-sm font-black tracking-[0.22em]"
          >
            FORGE
          </a>

          <nav className="hidden items-center gap-8 text-sm text-white/45 md:flex">
            <a href="#training" className="hover:text-white">
              Training
            </a>
            <a href="#programs" className="hover:text-white">
              Programs
            </a>
            <a href="#visit" className="hover:text-white">
              Visit
            </a>
          </nav>

          <a
            href="#join"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#111111]"
          >
            Join FORGE
            <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center px-6 pb-20 pt-32">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(255,255,255,.16),transparent_30%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:72px_72px]" />
        </div>

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-white/35">
              A DRONEX concept
            </p>

            <h1 className="mt-7 max-w-3xl text-6xl font-black uppercase leading-[0.84] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              Train
              <br />
              harder.
              <br />
              <span className="text-white/30">Live stronger.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-7 text-white/45 sm:text-lg">
              FORGE is a modern fitness concept built around structured
              training, focused coaching and a community that keeps you moving.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#join"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#111111] transition hover:-translate-y-0.5"
              >
                Start training
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#programs"
                className="rounded-full border border-white/15 px-6 py-3.5 text-sm text-white/80"
              >
                Explore programs
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-xs text-white/35">
              <span className="inline-flex items-center gap-2">
                <Activity size={14} />
                Strength · Conditioning
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={14} />
                6 AM–11 PM
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative aspect-[0.88] overflow-hidden rounded-[2.5rem] border border-white/10 bg-[#2a2a2a]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_65%_25%,rgba(255,255,255,.23),transparent_22%),linear-gradient(145deg,#343434,#090909)]" />

              <div className="absolute left-8 top-8 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/65 backdrop-blur-md">
                FORGE / 01
              </div>

              <div className="absolute inset-x-8 bottom-8 rounded-3xl border border-white/10 bg-black/40 p-6 backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.25em] text-white/40">
                  Built for consistency
                </p>

                <p className="mt-3 text-3xl font-black uppercase leading-tight">
                  Show up.
                  <br />
                  Put in the work.
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/10 bg-[#1a1a1a] p-4 shadow-2xl sm:block">
              <p className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                Weekly focus
              </p>
              <p className="mt-1 text-xl font-semibold">Strength + Mobility</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Training */}
      <section id="training" className="border-y border-white/10 px-6 py-28">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div {...fadeUp}>
            <p className="text-xs uppercase tracking-[0.35em] text-white/30">
              Training philosophy
            </p>

            <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-6xl">
              No shortcuts.
              <br />
              <span className="text-white/30">Just work.</span>
            </h2>
          </motion.div>

          <motion.div {...fadeUp}>
            <p className="max-w-2xl text-lg leading-8 text-white/50">
              FORGE combines structured programming, coaching and an
              environment built to help members stay consistent over time.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <Check size={18} />
                  <p className="mt-8 text-sm text-white/75">{benefit}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp}>
            <p className="text-xs uppercase tracking-[0.35em] text-white/30">
              Programs
            </p>

            <h2 className="mt-5 text-5xl font-black uppercase tracking-[-0.045em] sm:text-6xl">
              Train with purpose.
            </h2>
          </motion.div>

          <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
            {programs.map((program, index) => (
              <motion.div
                key={program.name}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="grid gap-5 py-9 md:grid-cols-[0.6fr_1.4fr_auto] md:items-center"
              >
                <p className="text-3xl font-black uppercase tracking-tight">
                  0{index + 1}
                </p>

                <div>
                  <h3 className="text-2xl font-semibold uppercase">
                    {program.name}
                  </h3>

                  <p className="mt-2 max-w-xl text-sm leading-6 text-white/40">
                    {program.detail}
                  </p>
                </div>

                <ArrowUpRight size={19} className="text-white/40" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="border-t border-white/10 px-6 py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <motion.div {...fadeUp}>
            <p className="text-xs uppercase tracking-[0.35em] text-white/30">
              Visit FORGE
            </p>

            <h2 className="mt-5 text-5xl font-black uppercase leading-[0.9] tracking-[-0.045em] sm:text-6xl">
              Your next
              <br />
              session starts
              <br />
              here.
            </h2>
          </motion.div>

          <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <MapPin size={18} />
              <p className="mt-8 text-xs uppercase tracking-[0.25em] text-white/30">
                Location
              </p>
              <p className="mt-2 text-lg">Nashik, Maharashtra</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <Clock size={18} />
              <p className="mt-8 text-xs uppercase tracking-[0.25em] text-white/30">
                Hours
              </p>
              <p className="mt-2 text-lg">6 AM–11 PM</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <Phone size={18} />
              <p className="mt-8 text-xs uppercase tracking-[0.25em] text-white/30">
                Phone
              </p>
              <p className="mt-2 text-lg">+91 00000 00000</p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <Activity size={18} />
              <p className="mt-8 text-xs uppercase tracking-[0.25em] text-white/30">
                Membership
              </p>
              <p className="mt-2 text-lg">Starting soon</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Join */}
      <section id="join" className="px-6 pb-28">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-6xl rounded-[2.5rem] bg-white px-7 py-16 text-[#111111] sm:px-12 sm:py-20"
        >
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-black/35">
                Start at FORGE
              </p>

              <h2 className="mt-5 max-w-2xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.05em] sm:text-6xl">
                Build the version
                <br />
                of you that lasts.
              </h2>
            </div>

            <a
              href="mailto:hello@forge.example"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white"
            >
              Request membership info
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>FORGE — DRONEX concept project</p>

          <a
            href="/"
            className="inline-flex items-center gap-1 text-white/60 hover:text-white"
          >
            Back to DRONEX
            <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
    </main>
  );
}