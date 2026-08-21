"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  Check,
  MapPin,
  Phone,
  Search,
} from "lucide-react";

const properties = [
  {
    type: "Residence",
    title: "The Skyline",
    location: "Nashik · Maharashtra",
    price: "₹1.85 Cr",
  },
  {
    type: "Villa",
    title: "Oak House",
    location: "Gangapur Road · Nashik",
    price: "₹2.40 Cr",
  },
  {
    type: "Penthouse",
    title: "Aria 42",
    location: "College Road · Nashik",
    price: "₹3.10 Cr",
  },
];

const features = [
  "Curated premium properties",
  "Verified property information",
  "Private viewing experience",
  "Dedicated property advisors",
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
};

export default function NovaEstatesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f5f5f2] text-[#11120f]">
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-black/10 bg-[#f5f5f2]/85 px-5 py-3 backdrop-blur-xl">
          <a
            href="/work/nova-estates"
            className="text-sm font-semibold tracking-[-0.02em]"
          >
            NOVA <span className="text-black/35">ESTATES</span>
          </a>

          <nav className="hidden items-center gap-8 text-sm text-black/50 md:flex">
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
            className="inline-flex items-center gap-2 rounded-full bg-[#11120f] px-4 py-2 text-sm text-white"
          >
            Find a Home
            <ArrowUpRight size={15} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center px-6 pb-20 pt-32">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-xs uppercase tracking-[0.35em] text-black/35">
              A DRONEX concept
            </p>

            <h1 className="mt-7 max-w-3xl text-6xl font-medium leading-[0.92] tracking-[-0.055em] sm:text-7xl lg:text-8xl">
              Find a place
              <br />
              <span className="text-black/35">worth calling</span>
              <br />
              home.
            </h1>

            <p className="mt-8 max-w-xl text-base leading-7 text-black/50 sm:text-lg">
              NOVA Estates is a premium property experience designed to make
              discovering, comparing and enquiring about homes feel effortless.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#properties"
                className="inline-flex items-center gap-2 rounded-full bg-[#11120f] px-6 py-3.5 text-sm text-white transition hover:-translate-y-0.5"
              >
                Explore properties
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-sm"
              >
                Talk to an advisor
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-xs text-black/40">
              <span className="inline-flex items-center gap-2">
                <Building2 size={14} />
                Premium residences
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={14} />
                Nashik & beyond
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="relative aspect-[0.95] overflow-hidden rounded-[2.5rem] border border-black/10 bg-[#c9c8bf]">
              <div className="absolute inset-0 bg-[linear-gradient(145deg,#d9d9d1,#7b7e76)]" />

              <div className="absolute left-8 top-8 rounded-full border border-white/20 bg-black/10 px-4 py-2 text-xs uppercase tracking-[0.25em] text-white/80 backdrop-blur-md">
                Featured Residence
              </div>

              <div className="absolute inset-x-8 bottom-8 rounded-3xl border border-white/15 bg-black/25 p-6 text-white backdrop-blur-md">
                <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                  The Skyline
                </p>

                <p className="mt-3 text-3xl font-medium">
                  Elevated living in Nashik.
                </p>

                <div className="mt-5 flex items-center justify-between text-sm text-white/65">
                  <span>4 Bed · 4 Bath</span>
                  <span>₹1.85 Cr</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-4 hidden rounded-2xl border border-black/10 bg-white p-4 shadow-xl sm:block">
              <p className="text-[10px] uppercase tracking-[0.25em] text-black/35">
                Nova Collection
              </p>
              <p className="mt-1 text-xl font-medium">18 residences</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search */}
      <section className="border-y border-black/10 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-sm sm:p-7">
            <div className="grid gap-4 md:grid-cols-[1.3fr_1fr_1fr_auto]">
              <div className="flex items-center gap-3 rounded-2xl bg-[#f5f5f2] px-4 py-4">
                <Search size={18} className="text-black/35" />
                <span className="text-sm text-black/40">
                  Search location or property
                </span>
              </div>

              <div className="rounded-2xl bg-[#f5f5f2] px-4 py-4 text-sm text-black/50">
                Property type
              </div>

              <div className="rounded-2xl bg-[#f5f5f2] px-4 py-4 text-sm text-black/50">
                Budget
              </div>

              <button className="rounded-2xl bg-[#11120f] px-6 py-4 text-sm text-white">
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Properties */}
      <section id="properties" className="px-6 py-28">
        <div className="mx-auto max-w-6xl">
          <motion.div {...fadeUp}>
            <p className="text-xs uppercase tracking-[0.35em] text-black/35">
              Selected properties
            </p>

            <h2 className="mt-5 text-5xl font-medium tracking-[-0.045em] sm:text-6xl">
              Homes with presence.
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-7 text-black/45">
              A curated selection designed to demonstrate a premium real-estate
              browsing experience.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {properties.map((property, index) => (
              <motion.article
                key={property.title}
                {...fadeUp}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="overflow-hidden rounded-[2rem] border border-black/10 bg-white"
              >
                <div className="relative aspect-[1.05] bg-[#c9c9c1]">
                  <div className="absolute inset-0 bg-[linear-gradient(145deg,#deddd4,#8b8d83)]" />

                  <div className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] backdrop-blur">
                    {property.type}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-black/20 p-4 text-white backdrop-blur-md">
                    <p className="text-lg font-medium">{property.title}</p>
                    <p className="mt-1 text-xs text-white/60">
                      {property.location}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{property.price}</p>
                    <ArrowUpRight size={17} className="text-black/45" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section
        id="approach"
        className="border-y border-black/10 px-6 py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div {...fadeUp}>
            <p className="text-xs uppercase tracking-[0.35em] text-black/35">
              The NOVA approach
            </p>

            <h2 className="mt-5 text-5xl font-medium tracking-[-0.04em] sm:text-6xl">
              Buying should feel clear.
            </h2>
          </motion.div>

          <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature}
                className="rounded-3xl border border-black/10 bg-white p-6"
              >
                <Check size={18} />
                <p className="mt-8 text-lg">{feature}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-6 py-28">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-6xl rounded-[2.5rem] bg-[#11120f] px-7 py-16 text-white sm:px-12 sm:py-20"
        >
          <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">
                Private viewings
              </p>

              <h2 className="mt-5 max-w-2xl text-5xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl">
                Let's find the
                <br />
                right address.
              </h2>
            </div>

            <a
              href="mailto:hello@nova-estates.example"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm text-[#11120f]"
            >
              Speak with an advisor
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-xs text-black/40 sm:flex-row sm:items-center sm:justify-between">
          <p>NOVA Estates — DRONEX concept project</p>

          <a
            href="/"
            className="inline-flex items-center gap-1 text-black hover:opacity-60"
          >
            Back to DRONEX
            <ArrowUpRight size={13} />
          </a>
        </div>
      </footer>
    </main>
  );
}