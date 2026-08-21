"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Phone,
  Utensils,
} from "lucide-react";

const menu = [
  {
    name: "Truffle Risotto",
    description: "Wild mushrooms, parmesan, black truffle.",
    price: "₹1,280",
  },
  {
    name: "Charred Garden",
    description: "Seasonal vegetables, smoked yogurt, herbs.",
    price: "₹920",
  },
  {
    name: "Maison Tiramisu",
    description: "Espresso, mascarpone, cocoa, biscuit.",
    price: "₹680",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export default function MaisonPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f3eee6] text-[#171512]">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-black/10 bg-[#f3eee6]/80 px-5 py-3 backdrop-blur-xl">
          <a
            href="/work/maison"
            className="text-xs font-semibold uppercase tracking-[0.3em]"
          >
            Maison
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-black/45 md:flex">
            <a href="#story" className="hover:text-black">
              Story
            </a>
            <a href="#menu" className="hover:text-black">
              Menu
            </a>
            <a href="#visit" className="hover:text-black">
              Visit
            </a>
          </nav>

          <a
            href="#reserve"
            className="inline-flex items-center gap-2 rounded-full bg-[#171512] px-4 py-2.5 text-xs font-medium text-white"
          >
            Reserve
            <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative px-6 pb-20 pt-36 sm:pt-40">
        <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-black/20" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-black/40">
                DRONEX concept
              </span>
            </div>

            <h1 className="mt-7 font-serif text-[4rem] leading-[0.87] tracking-[-0.05em] sm:text-6xl lg:text-[6.5rem]">
              An evening
              <br />
              worth
              <br />
              <span className="text-black/35">remembering.</span>
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-black/50">
              Maison is a contemporary dining experience where seasonal
              ingredients, warm hospitality and thoughtful design meet.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#reserve"
                className="inline-flex items-center gap-2 rounded-full bg-[#171512] px-6 py-3.5 text-sm font-medium text-white transition hover:-translate-y-0.5"
              >
                Reserve a table
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#menu"
                className="rounded-full border border-black/15 px-6 py-3.5 text-sm font-medium"
              >
                Explore menu
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-black/40">
              <span className="inline-flex items-center gap-2">
                <Clock3 size={13} />
                Tue–Sun · 6 PM–11 PM
              </span>

              <span className="inline-flex items-center gap-2">
                <MapPin size={13} />
                Nashik, India
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-[#d9d0c2] shadow-[0_30px_100px_rgba(50,40,30,0.14)]">
              <Image
                src="/projects/maison.png"
                alt="Maison restaurant concept"
                width={1536}
                height={3072}
                priority
                className="h-auto w-full"
              />

              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-black/25 p-5 text-white backdrop-blur-md sm:inset-x-7 sm:bottom-7">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/60">
                  Maison / 01
                </p>

                <p className="mt-2 max-w-md font-serif text-2xl leading-tight sm:text-3xl">
                  A room for long conversations.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <motion.section
        {...fadeUp}
        id="story"
        className="border-y border-black/10 px-6 py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.55fr_1.45fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-black/35">
              The experience
            </p>
          </div>

          <div>
            <h2 className="max-w-5xl font-serif text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Food that feels considered.
              <br />
              A room that invites you to stay.
            </h2>

            <div className="mt-9 grid gap-8 sm:grid-cols-2">
              <p className="text-sm leading-7 text-black/50">
                Maison combines a seasonal menu with warm interiors and
                attentive service to create something refined without becoming
                formal.
              </p>

              <p className="text-sm leading-7 text-black/40">
                The digital experience follows the same philosophy: simple,
                atmospheric and focused on getting guests from discovery to
                reservation.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Menu */}
      <section id="menu" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp}>
            <p className="text-[10px] uppercase tracking-[0.3em] text-black/35">
              From the kitchen
            </p>

            <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="font-serif text-5xl tracking-[-0.04em] sm:text-6xl">
                A few favorites.
              </h2>

              <p className="max-w-sm text-sm leading-6 text-black/40">
                A sample menu for the concept. The final selection changes with
                the season.
              </p>
            </div>
          </motion.div>

          <div className="mt-14 divide-y divide-black/10 border-y border-black/10">
            {menu.map((item, index) => (
              <motion.div
                key={item.name}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="grid gap-4 py-8 md:grid-cols-[70px_0.9fr_1.2fr_auto] md:items-center"
              >
                <span className="text-xs text-black/25">0{index + 1}</span>

                <h3 className="font-serif text-2xl">{item.name}</h3>

                <p className="text-sm leading-6 text-black/45">
                  {item.description}
                </p>

                <span className="text-sm font-medium">
                  {item.price}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Concept / strategy */}
      <section className="px-6 pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            {...fadeUp}
            className="rounded-[2rem] bg-[#171512] p-8 text-[#f3eee6] sm:p-12"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
              Digital direction
            </p>

            <h3 className="mt-8 max-w-2xl font-serif text-4xl leading-[0.95] sm:text-5xl">
              The website should feel like the restaurant before the guest
              ever walks through the door.
            </h3>

            <p className="mt-8 max-w-xl text-sm leading-7 text-white/45">
              Editorial storytelling, menu discovery and a clear reservation
              path make the experience useful as well as beautiful.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="rounded-[2rem] border border-black/10 p-8 sm:p-12"
          >
            <Utensils size={20} />

            <p className="mt-10 text-[10px] uppercase tracking-[0.3em] text-black/35">
              Project focus
            </p>

            <div className="mt-6 space-y-4 text-sm text-black/55">
              <p>Brand storytelling</p>
              <p>Menu discovery</p>
              <p>Reservation conversion</p>
              <p>Mobile experience</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="border-t border-black/10 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
          <motion.div {...fadeUp}>
            <p className="text-[10px] uppercase tracking-[0.3em] text-black/35">
              Visit Maison
            </p>

            <h2 className="mt-5 font-serif text-5xl tracking-[-0.04em] sm:text-6xl">
              Come stay awhile.
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-black/45">
              A fictional location created for this DRONEX concept project.
            </p>
          </motion.div>

          <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-black/10 p-6">
              <MapPin size={18} />
              <p className="mt-7 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Location
              </p>
              <p className="mt-2 text-lg">Nashik, India</p>
            </div>

            <div className="rounded-3xl border border-black/10 p-6">
              <Clock3 size={18} />
              <p className="mt-7 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Hours
              </p>
              <p className="mt-2 text-lg">Tue–Sun · 6 PM–11 PM</p>
            </div>

            <div className="rounded-3xl border border-black/10 p-6">
              <Phone size={18} />
              <p className="mt-7 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Reservations
              </p>
              <p className="mt-2 text-lg">Concept only</p>
            </div>

            <div className="rounded-3xl border border-black/10 p-6">
              <Utensils size={18} />
              <p className="mt-7 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Project type
              </p>
              <p className="mt-2 text-lg">DRONEX Concept</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section id="reserve" className="px-6 pb-28">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl rounded-[2rem] bg-[#171512] px-7 py-14 text-[#f3eee6] sm:px-12 sm:py-20"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
                Project concept
              </p>

              <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[0.92] tracking-[-0.045em] sm:text-6xl">
                A strong brand deserves
                <br />
                a strong digital experience.
              </h2>
            </div>

            <a
              href="/#contact"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f3eee6] px-6 py-3.5 text-sm font-medium text-[#171512]"
            >
              Build something similar
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-black/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 text-xs text-black/40">
          <span>Maison — DRONEX concept</span>

          <a href="/" className="inline-flex items-center gap-1 text-black">
            Back to DRONEX
            <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
    </main>
  );
}