"use client";

import { ArrowUpRight, Check, Compass, Rocket, Sparkles, Target } from "lucide-react";
import { motion } from "framer-motion";

const benefits = [
  {
    icon: Target,
    title: "Business-first",
    description:
      "Every decision starts with your business goals, audience and desired outcome.",
  },
  {
    icon: Sparkles,
    title: "Premium design",
    description:
      "Clean, modern interfaces that make your business look as professional as the service you provide.",
  },
  {
    icon: Rocket,
    title: "Built for performance",
    description:
      "Fast, responsive experiences designed to work beautifully across devices.",
  },
  {
    icon: Check,
    title: "Built to scale",
    description:
      "A solid technical foundation that can grow with your business instead of holding it back.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, audience, goals and what success looks like.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We turn the strategy into a clear visual direction and user experience.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop the experience with modern, scalable technology.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We test, optimize and deploy your product so it is ready for real users.",
  },
];

export default function WhyUs() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-black px-6 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* WHY DRONEX */}
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/30">
              Why DRONEX
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">
              More than a
              <br />
              <span className="text-white/35">pretty website.</span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-white/40">
              Your website is often the first interaction someone has with
              your business. We build that interaction to create trust,
              communicate value and move people toward action.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-white"
            >
              Start a conversation
              <ArrowUpRight size={16} />
            </a>
          </motion.div>

          {/* Benefits */}
          <div className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                  }}
                  className="bg-black p-8 transition-colors hover:bg-white/[0.03]"
                >
                  <Icon size={21} className="text-white/60" />

                  <h3 className="mt-8 text-lg font-medium">
                    {benefit.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/35">
                    {benefit.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* PROCESS */}
        <div className="mt-32">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/30">
              How we work
            </p>

            <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              Simple process.
              <br />
              <span className="text-white/35">Serious results.</span>
            </h2>
          </motion.div>

          <div className="mt-16 grid border-t border-white/10 md:grid-cols-4">
            {process.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="border-b border-white/10 p-7 md:border-b-0 md:border-r md:p-8 md:first:border-l"
              >
                <span className="text-xs tracking-widest text-white/25">
                  {step.number}
                </span>

                <Compass
                  size={19}
                  className="mt-10 text-white/50"
                />

                <h3 className="mt-6 text-xl font-medium">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/35">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}