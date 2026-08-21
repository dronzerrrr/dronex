"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Layers3,
  Sparkles,
  Zap,
} from "lucide-react";

const projects = [
  {
    name: "Maison",
    category: "Restaurant",
    image: "/projects/maison.png",
    href: "/work/maison",
  },
  {
    name: "NOVA Estates",
    category: "Real Estate",
    image: "/projects/nova-estates.png",
    href: "/work/nova-estates",
  },
  {
    name: "FORGE",
    category: "Fitness",
    image: "/projects/forge.png",
    href: "/work/forge",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % projects.length);
    }, 5500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black px-6 pb-20 pt-32 text-white sm:px-8">
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-[120px] sm:h-[560px] sm:w-[560px]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2 text-[11px] text-white/50 backdrop-blur-md sm:px-4 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Digital studio for ambitious businesses
          </div>

          <h1 className="max-w-4xl text-[3.35rem] font-semibold leading-[0.92] tracking-[-0.055em] sm:text-6xl md:text-7xl xl:text-[5.5rem]">
            Websites that
            <br />
            <span className="text-white/38">look premium.</span>
            <br />
            Products that
            <br />
            <span className="text-white/38">drive growth.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-white/45 sm:text-lg">
            We design and build websites, digital products and technology
            experiences that help businesses look credible and move forward.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-black transition hover:-translate-y-0.5"
            >
              Start a Project
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>

            <a
              href="#work"
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3.5 text-sm font-semibold text-white/70 transition hover:border-white/20 hover:bg-white/[0.04] hover:text-white"
            >
              View Our Work
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-3 text-xs text-white/30">
            <span className="flex items-center gap-2">
              <Zap size={13} />
              Performance
            </span>

            <span className="flex items-center gap-2">
              <Layers3 size={13} />
              Product thinking
            </span>

            <span className="flex items-center gap-2">
              <Sparkles size={13} />
              Premium UX
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative mx-auto w-full max-w-[680px]"
        >
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-2.5 shadow-[0_40px_120px_rgba(0,0,0,0.55)] sm:rounded-[2.5rem] sm:p-3">
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#090909] sm:rounded-[2rem]">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3.5 sm:px-5 sm:py-4">
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />
                <span className="h-2 w-2 rounded-full bg-white/20" />

                <div className="ml-2 flex h-6 flex-1 items-center rounded-md border border-white/10 bg-white/[0.02] px-2.5 sm:ml-4">
                  <span className="truncate text-[8px] text-white/25 sm:text-[9px]">
                    dronex / selected-work
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between px-5 py-5 sm:px-6 sm:py-6">
                <div>
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/25 sm:text-[9px]">
                    Selected project
                  </p>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={project.name}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      transition={{ duration: 0.22 }}
                    >
                      <p className="mt-1.5 text-sm font-medium text-white/85">
                        {project.name}
                      </p>
                      <p className="mt-0.5 text-[9px] text-white/30">
                        {project.category}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <span className="text-[10px] text-white/25">
                  0{active + 1} / 03
                </span>
              </div>

              <div className="px-4 pb-4 sm:px-6 sm:pb-6">
                <Link href={project.href} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-white">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={project.name}
                        initial={{ opacity: 0, scale: 1.015 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.995 }}
                        transition={{ duration: 0.4 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={project.image}
                          alt={`${project.name} concept project`}
                          fill
                          sizes="(max-width: 1024px) 90vw, 55vw"
                          className="object-cover object-top"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                        <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/45 px-3.5 py-2 text-[11px] text-white/80 backdrop-blur-md">
                          Explore project
                          <ArrowUpRight
                            size={12}
                            className="ml-1.5 inline-block"
                          />
                        </span>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-1.5 border-t border-white/10 p-3 sm:gap-2 sm:p-4">
                {projects.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setActive(index)}
                    className={`rounded-xl px-3 py-3 text-left transition sm:rounded-2xl sm:px-3 sm:py-4 ${
                      index === active
                        ? "border border-white/15 bg-white/[0.07]"
                        : "border border-transparent hover:bg-white/[0.03]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[8px] text-white/25">
                        0{index + 1}
                      </span>

                      {index === active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      )}
                    </div>

                    <p
                      className={`mt-2 text-[11px] font-medium sm:text-xs ${
                        index === active ? "text-white" : "text-white/35"
                      }`}
                    >
                      {item.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#services"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[11px] text-white/20 md:flex"
      >
        Scroll to explore
        <ArrowDown size={13} />
      </motion.a>
    </section>
  );
}