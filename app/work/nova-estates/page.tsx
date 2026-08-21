"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Check,
  MapPin,
  Search,
} from "lucide-react";

const properties = [
  {
    type: "Residence",
    name: "The Skyline",
    location: "Nashik · Maharashtra",
    price: "₹1.85 Cr",
  },
  {
    type: "Villa",
    name: "Oak House",
    location: "Gangapur Road · Nashik",
    price: "₹2.40 Cr",
  },
  {
    type: "Penthouse",
    name: "Aria 42",
    location: "College Road · Nashik",
    price: "₹3.10 Cr",
  },
];

const principles = [
  "Curated premium properties",
  "Clear property information",
  "Private viewing experience",
  "Dedicated property guidance",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
};

export default function NovaEstatesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f2f3f1] text-[#101310]">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-black/10 bg-[#f2f3f1]/80 px-5 py-3 backdrop-blur-xl">
          <a
            href="/work/nova-estates"
            className="text-xs font-semibold uppercase tracking-[0.18em]"
          >
            NOVA <span className="text-black/30">ESTATES</span>
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.16em] text-black/45 md:flex">
            <a href="#properties" className="hover:text-black">
              Properties
            </a>
            <a href="#approach" className="hover:text-black">
              Approach
            </a>
            <a href="#contact" className="hover:text-black">
              Contact
            </a>
          </nav>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#101310] px-4 py-2.5 text-xs font-medium text-white"
          >
            Find a Home
            <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="px-6 pb-20 pt-36 sm:pt-40">
        <div className="mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-14 lg:grid-cols-[0.82fr_1.18fr]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-black/20" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-black/35">
                DRONEX concept
              </span>
            </div>

            <h1 className="mt-7 max-w-3xl text-[4rem] font-medium leading-[0.88] tracking-[-0.06em] sm:text-6xl lg:text-[6.4rem]">
              Find a place
              <br />
              <span className="text-black/35">worth calling</span>
              <br />
              home.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-8 text-black/45">
              NOVA Estates is a premium property experience designed to make
              discovery, comparison and enquiry feel effortless.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#properties"
                className="inline-flex items-center gap-2 rounded-full bg-[#101310] px-6 py-3.5 text-sm font-medium text-white"
              >
                Explore properties
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#contact"
                className="rounded-full border border-black/15 px-6 py-3.5 text-sm font-medium"
              >
                Talk to an advisor
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-black/40">
              <span className="inline-flex items-center gap-2">
                <Building2 size={13} />
                Premium residences
              </span>

              <span className="inline-flex items-center gap-2">
                <MapPin size={13} />
                Nashik & beyond
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-black/10 bg-white shadow-[0_30px_100px_rgba(20,30,24,0.08)]">
              <Image
                src="/projects/nova-estates.png"
                alt="NOVA Estates concept project"
                width={1536}
                height={3072}
                priority
                className="h-auto w-full"
              />

              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/20 bg-black/25 p-5 text-white backdrop-blur-md sm:inset-x-7 sm:bottom-7">
                <p className="text-[10px] uppercase tracking-[0.28em] text-white/55">
                  Featured collection
                </p>

                <p className="mt-2 text-2xl font-medium sm:text-3xl">
                  Homes with presence.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="border-y border-black/10 px-6 py-14">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-sm">
            <div className="grid gap-3 md:grid-cols-[1.4fr_1fr_1fr_auto]">
              <div className="flex items-center gap-3 rounded-xl bg-[#f2f3f1] px-4 py-3.5 text-sm text-black/40">
                <Search size={17} />
                Search location or property
              </div>

              <div className="rounded-xl bg-[#f2f3f1] px-4 py-3.5 text-sm text-black/40">
                Property type
              </div>

              <div className="rounded-xl bg-[#f2f3f1] px-4 py-3.5 text-sm text-black/40">
                Budget
              </div>

              <button
                type="button"
                className="rounded-xl bg-[#101310] px-6 py-3.5 text-sm text-white"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Properties */}
      <section id="properties" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp}>
            <p className="text-[10px] uppercase tracking-[0.3em] text-black/35">
              Selected properties
            </p>

            <h2 className="mt-4 text-5xl font-medium tracking-[-0.05em] sm:text-6xl">
              Homes with presence.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-black/40">
              Concept listings demonstrating how a premium property discovery
              experience could be presented.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {properties.map((property, index) => (
              <motion.article
                key={property.name}
                {...fadeUp}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="overflow-hidden rounded-[1.75rem] border border-black/10 bg-white"
              >
                <div className="relative aspect-[1.15] overflow-hidden bg-[#d7d9d3]">
                  <Image
                    src="/projects/nova-estates.png"
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                  <div className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[9px] uppercase tracking-[0.2em] text-white/70 backdrop-blur-md">
                    {property.type}
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-lg font-medium">{property.name}</p>
                    <p className="mt-1 text-xs text-white/55">
                      {property.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-5">
                  <span className="text-sm font-medium">{property.price}</span>

                  <ArrowUpRight size={16} className="text-black/40" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="border-y border-black/10 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <motion.div {...fadeUp}>
            <p className="text-[10px] uppercase tracking-[0.3em] text-black/35">
              The NOVA approach
            </p>

            <h2 className="mt-4 max-w-xl text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-6xl">
              Buying should feel clear.
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((item, index) => (
              <motion.div
                key={item}
                {...fadeUp}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="rounded-3xl border border-black/10 bg-white p-6"
              >
                <Check size={18} />

                <p className="mt-8 text-base leading-6">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="px-6 py-28">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl rounded-[2rem] bg-[#101310] px-7 py-14 text-white sm:px-12 sm:py-20"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
                Private viewings
              </p>

              <h2 className="mt-5 max-w-3xl text-5xl font-medium leading-[0.92] tracking-[-0.05em] sm:text-6xl">
                The right home
                <br />
                starts with the right search.
              </h2>
            </div>

            <a
              href="/#contact"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-[#101310]"
            >
              Build something similar
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-black/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 text-xs text-black/40">
          <span>NOVA Estates — DRONEX concept</span>

          <a href="/" className="inline-flex items-center gap-1 text-black">
            Back to DRONEX
            <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
    </main>
  );
}