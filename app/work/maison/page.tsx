"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Clock3,
  MapPin,
  Phone,
} from "lucide-react";

const dishes = [
  {
    number: "01",
    name: "Truffle Risotto",
    description:
      "Arborio rice, wild mushrooms, parmesan, black truffle.",
    price: "₹1,280",
  },
  {
    number: "02",
    name: "Charred Garden",
    description:
      "Seasonal vegetables, smoked yogurt, herbs, olive oil.",
    price: "₹920",
  },
  {
    number: "03",
    name: "Maison Tiramisu",
    description:
      "Espresso, mascarpone, dark cocoa, delicate biscuit.",
    price: "₹680",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
};

function VisualPanel({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-black/10 ${className}`}
    >
      {children}
    </div>
  );
}

export default function MaisonPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f3eee6] text-[#171512]">
      {/* Navigation */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-black/10 bg-[#f3eee6]/80 px-5 py-3.5 backdrop-blur-xl">
          <a
            href="/work/maison"
            className="text-xs font-semibold uppercase tracking-[0.28em]"
          >
            Maison
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.18em] text-black/45 md:flex">
            <a href="#experience" className="transition hover:text-black">
              Experience
            </a>
            <a href="#menu" className="transition hover:text-black">
              Menu
            </a>
            <a href="#visit" className="transition hover:text-black">
              Visit
            </a>
          </nav>

          <a
            href="#reserve"
            className="inline-flex items-center gap-2 rounded-full bg-[#171512] px-4 py-2.5 text-xs font-medium text-[#f3eee6] transition hover:-translate-y-0.5"
          >
            Reserve
            <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-screen items-center px-6 pb-20 pt-36">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-black/20" />
              <p className="text-[10px] uppercase tracking-[0.35em] text-black/40">
                A DRONEX concept
              </p>
            </div>

            <h1 className="mt-8 max-w-3xl font-serif text-[4.4rem] leading-[0.86] tracking-[-0.055em] sm:text-7xl lg:text-[7rem]">
              An evening
              <br />
              worth
              <br />
              <span className="text-black/35">remembering.</span>
            </h1>

            <p className="mt-9 max-w-xl text-base leading-8 text-black/55 sm:text-lg">
              A contemporary dining experience built around seasonal
              ingredients, intimate spaces and the art of taking your time.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#reserve"
                className="inline-flex items-center gap-2 rounded-full bg-[#171512] px-6 py-3.5 text-sm font-medium text-[#f3eee6] transition hover:-translate-y-0.5"
              >
                Reserve a table
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-sm font-medium transition hover:bg-black/[0.035]"
              >
                Explore the menu
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs text-black/45">
              <span className="inline-flex items-center gap-2">
                <Clock3 size={14} />
                Tue–Sun · 6 PM–11 PM
              </span>

              <span className="inline-flex items-center gap-2">
                <MapPin size={14} />
                Nashik, India
              </span>
            </div>
          </motion.div>

          {/* Hero visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative"
          >
            <div className="relative">
              <VisualPanel className="aspect-[0.88] bg-[#d1c5b4] shadow-[0_30px_100px_rgba(55,43,28,0.12)]">
                {/* Layered editorial background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,rgba(255,255,255,.6),transparent_24%),radial-gradient(circle_at_82%_75%,rgba(71,51,33,.28),transparent_30%),linear-gradient(145deg,#d8ccbc_0%,#b39c82_48%,#71604e_100%)]" />

                <div className="absolute inset-x-8 top-8 flex items-center justify-between">
                  <div className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[9px] uppercase tracking-[0.28em] text-white/75 backdrop-blur-md">
                    Maison / 01
                  </div>

                  <p className="text-[9px] uppercase tracking-[0.28em] text-white/50">
                    Nashik
                  </p>
                </div>

                {/* Architectural lines */}
                <div className="absolute left-[12%] top-[28%] h-[42%] w-px bg-white/15" />
                <div className="absolute left-[12%] top-[28%] h-px w-[66%] bg-white/15" />
                <div className="absolute left-[78%] top-[28%] h-[42%] w-px bg-white/15" />
                <div className="absolute left-[12%] top-[70%] h-px w-[66%] bg-white/15" />

                {/* Central artwork */}
                <div className="absolute left-[21%] right-[21%] top-[36%] h-[27%] rounded-[2rem] border border-white/15 bg-black/10 backdrop-blur-[2px]">
                  <div className="absolute inset-5 rounded-[1.3rem] border border-white/10" />

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="font-serif text-3xl text-white/90">
                      Seasonal.
                    </p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-white/50">
                      Thoughtful dining
                    </p>
                  </div>
                </div>

                {/* Bottom copy */}
                <div className="absolute inset-x-8 bottom-8">
                  <div className="flex items-end justify-between gap-5">
                    <div>
                      <p className="text-[9px] uppercase tracking-[0.28em] text-white/50">
                        Dinner at Maison
                      </p>

                      <p className="mt-2 max-w-sm font-serif text-3xl leading-tight text-white">
                        A room for long conversations.
                      </p>
                    </div>

                    <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md sm:flex">
                      <ArrowDown size={15} />
                    </div>
                  </div>
                </div>
              </VisualPanel>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-black/10 bg-[#f3eee6] p-4 shadow-xl sm:block"
              >
                <p className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                  Tonight
                </p>

                <p className="mt-1 font-serif text-xl">
                  Open for dinner
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <motion.section
        {...fadeUp}
        id="experience"
        className="border-y border-black/10 px-6 py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.55fr_1.45fr]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-black/35">
              The Maison experience
            </p>
          </div>

          <div>
            <h2 className="max-w-5xl font-serif text-4xl leading-[0.95] tracking-[-0.035em] sm:text-5xl lg:text-[4.4rem]">
              Food that feels considered.
              <br />
              A room that invites you to stay.
            </h2>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <p className="max-w-xl text-sm leading-7 text-black/50">
                Maison brings together a seasonal menu, understated interiors
                and warm service to create an experience that feels refined
                without feeling formal.
              </p>

              <p className="max-w-xl text-sm leading-7 text-black/40">
                Designed for celebrations, date nights and dinners that become
                long conversations after the final course.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FEATURE VISUAL */}
      <section className="px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            {...fadeUp}
            className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]"
          >
            <VisualPanel className="min-h-[560px] bg-[#2a241e]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(191,161,125,.38),transparent_24%),radial-gradient(circle_at_25%_80%,rgba(225,210,190,.12),transparent_30%),linear-gradient(145deg,#40362c,#181411)]" />

              <div className="absolute left-8 top-8">
                <p className="text-[10px] uppercase tracking-[0.3em] text-white/35">
                  02 / Atmosphere
                </p>
              </div>

              <div className="absolute inset-x-8 bottom-8">
                <p className="max-w-2xl font-serif text-4xl leading-[0.98] text-[#f3eee6] sm:text-5xl">
                  Soft light.
                  <br />
                  Warm materials.
                  <br />
                  Slow evenings.
                </p>
              </div>

              {/* Decorative interior frames */}
              <div className="absolute right-[12%] top-[17%] h-[54%] w-[35%] rounded-[2rem] border border-white/10 bg-white/[0.025]" />
              <div className="absolute right-[17%] top-[22%] h-[42%] w-[25%] rounded-[1.5rem] border border-white/10 bg-white/[0.035]" />
            </VisualPanel>

            <div className="grid gap-4">
              <VisualPanel className="min-h-[270px] bg-[#cfc0ae]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.55),transparent_28%),linear-gradient(145deg,#d8cbbc,#8e7963)]" />

                <div className="absolute left-7 top-7">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-white/55">
                    From the kitchen
                  </p>
                </div>

                <div className="absolute bottom-7 left-7 right-7">
                  <p className="font-serif text-3xl text-white">
                    Seasonal ingredients.
                  </p>
                </div>
              </VisualPanel>

              <VisualPanel className="min-h-[270px] bg-[#e1d8cb] p-8">
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-black/35">
                      Maison notes
                    </p>

                    <Camera size={17} className="text-black/35" />
                  </div>

                  <div>
                    <p className="font-serif text-3xl leading-tight">
                      Elegant,
                      <br />
                      never excessive.
                    </p>

                    <p className="mt-4 max-w-xs text-xs leading-5 text-black/40">
                      A visual identity built around restraint, warmth and
                      timeless detail.
                    </p>
                  </div>
                </div>
              </VisualPanel>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MENU */}
      <section id="menu" className="px-6 py-28">
        <div className="mx-auto max-w-7xl">
          <motion.div {...fadeUp}>
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-black/35">
                  From the kitchen
                </p>

                <h2 className="mt-5 font-serif text-5xl tracking-[-0.03em] sm:text-6xl">
                  A few favorites.
                </h2>
              </div>

              <p className="hidden max-w-sm text-right text-xs leading-6 text-black/40 sm:block">
                A sample menu created for the Maison concept. The final
                selection changes with the seasons.
              </p>
            </div>
          </motion.div>

          <div className="mt-14 divide-y divide-black/10 border-y border-black/10">
            {dishes.map((dish, index) => (
              <motion.div
                key={dish.name}
                {...fadeUp}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                className="grid gap-6 py-8 md:grid-cols-[80px_0.8fr_1.2fr_auto] md:items-center"
              >
                <span className="text-xs tracking-[0.25em] text-black/25">
                  {dish.number}
                </span>

                <h3 className="font-serif text-2xl">{dish.name}</h3>

                <p className="max-w-lg text-sm leading-6 text-black/45">
                  {dish.description}
                </p>

                <p className="text-sm font-medium">{dish.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE / STATEMENT */}
      <section className="px-6 py-12">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl rounded-[2rem] bg-[#171512] px-7 py-16 text-[#f3eee6] sm:px-12 sm:py-20"
        >
          <div className="grid gap-12 lg:grid-cols-[0.5fr_1.5fr]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/30">
                The philosophy
              </p>
            </div>

            <blockquote className="max-w-5xl font-serif text-4xl leading-[0.98] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              “A great dinner isn't measured by how quickly the plate arrives.
              It's measured by how long you want the evening to last.”
            </blockquote>
          </div>
        </motion.div>
      </section>

      {/* VISIT */}
      <section id="visit" className="border-t border-black/10 px-6 py-28">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <motion.div {...fadeUp}>
            <p className="text-[10px] uppercase tracking-[0.35em] text-black/35">
              Visit Maison
            </p>

            <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.03em] sm:text-6xl">
              Come stay
              <br />
              awhile.
            </h2>

            <p className="mt-7 max-w-lg text-sm leading-7 text-black/50">
              A relaxed dining room in the heart of Nashik, made for date
              nights, celebrations and dinners that turn into long evenings.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            className="grid gap-4 sm:grid-cols-2"
          >
            <div className="rounded-3xl border border-black/10 p-6">
              <MapPin size={18} />
              <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Address
              </p>
              <p className="mt-2 text-lg">College Road, Nashik</p>
            </div>

            <div className="rounded-3xl border border-black/10 p-6">
              <Clock3 size={18} />
              <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Hours
              </p>
              <p className="mt-2 text-lg">Tue–Sun · 6 PM–11 PM</p>
            </div>

            <div className="rounded-3xl border border-black/10 p-6">
              <Phone size={18} />
              <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Reservations
              </p>
              <p className="mt-2 text-lg">+91 00000 00000</p>
            </div>

            <div className="rounded-3xl border border-black/10 p-6">
              <Camera size={18} />
              <p className="mt-8 text-[10px] uppercase tracking-[0.25em] text-black/35">
                Instagram
              </p>
              <p className="mt-2 text-lg">@maison.example</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* RESERVATION */}
      <section id="reserve" className="px-6 pb-28">
        <motion.div
          {...fadeUp}
          className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-[#171512] px-7 py-16 text-[#f3eee6] sm:px-12 sm:py-20"
        >
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/35">
                Reserve your table
              </p>

              <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[0.9] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
                Make tonight
                <br />
                feel different.
              </h2>
            </div>

            <a
              href="mailto:hello@maison.example"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#f3eee6] px-6 py-3.5 text-sm font-medium text-[#171512] transition hover:-translate-y-0.5"
            >
              Request a reservation
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-xs text-black/40 sm:flex-row sm:items-center sm:justify-between">
          <p>Maison — DRONEX concept project</p>

          <div className="flex items-center gap-5">
            <span>Editorial dining concept</span>

            <a
              href="/"
              className="inline-flex items-center gap-1 text-black transition hover:opacity-60"
            >
              Back to DRONEX
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}