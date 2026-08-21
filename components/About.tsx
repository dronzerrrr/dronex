"use client";

import { ArrowUpRight, Brain, Code2, Compass, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const principles = [
  {
    number: "01",
    icon: Compass,
    title: "Strategy",
    description:
      "We start with the business, the audience and the outcome before thinking about the interface.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Design",
    description:
      "We create digital experiences that feel clear, intentional and memorable across every screen.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Technology",
    description:
      "Modern, scalable technology turns the experience into something fast, reliable and useful.",
  },
  {
    number: "04",
    icon: Brain,
    title: "Growth",
    description:
      "The final product should help the business attract attention, build trust and drive action.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-black px-6 py-32 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Intro */}
        <div className="grid gap-16 lg:grid-cols-[0.75fr_1.25fr]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/30">
              About DRONEX
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/45">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Design + Technology
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.05 }}
          >
            <h2 className="max-w-5xl text-4xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
              We turn business ideas into
              <span className="text-white/35">
                {" "}
                digital products people remember.
              </span>
            </h2>

            <p className="mt-8 max-w-3xl text-base leading-8 text-white/45 sm:text-lg">
              DRONEX is a digital studio focused on building modern websites,
              web applications and technology-driven experiences for businesses
              that want to move forward.
            </p>

            <p className="mt-5 max-w-3xl text-base leading-8 text-white/35">
              We combine strategy, design and engineering so the final product
              isn't only attractive—it has a clear reason to exist.
            </p>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-white/70"
            >
              Build something with us
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Principles */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-white/30">
              How we think
            </p>
          </motion.div>

          <div className="mt-8 grid overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
            {principles.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                  }}
                  className="bg-black p-7 transition-colors duration-300 hover:bg-white/[0.035] lg:border-r lg:border-white/10 lg:last:border-r-0"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.25em] text-white/25">
                      {item.number}
                    </span>

                    <Icon size={18} className="text-white/40" />
                  </div>

                  <h3 className="mt-12 text-xl font-medium">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-sm leading-6 text-white/35">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 rounded-[2rem] border border-white/10 bg-white/[0.025] p-8 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/25">
                Our belief
              </p>

              <p className="mt-5 max-w-3xl text-3xl font-medium leading-tight tracking-[-0.025em] sm:text-4xl">
                Your website is not the product.
                <span className="text-white/35">
                  {" "}
                  It's the experience people have with your business.
                </span>
              </p>
            </div>

            <a
              href="#contact"
              className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5"
            >
              Start a Project
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}