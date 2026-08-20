"use client";

import { ArrowUpRight, Code2, Globe2, ShoppingBag, Bot, Zap, Layers3 } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    number: "01",
    title: "Websites",
    description:
      "High-performance websites designed to make your business look credible and convert visitors into customers.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Landing Pages",
    description:
      "Focused, conversion-driven landing pages built around a clear offer and a strong call to action.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Web Applications",
    description:
      "Custom web applications built around your business workflows, users and data.",
    icon: Code2,
  },
  {
    number: "04",
    title: "E-commerce",
    description:
      "Modern online stores with smooth shopping experiences designed to help businesses sell online.",
    icon: ShoppingBag,
  },
  {
    number: "05",
    title: "AI Solutions",
    description:
      "Practical AI integrations that automate repetitive work and create smarter digital experiences.",
    icon: Bot,
  },
  {
    number: "06",
    title: "Automation",
    description:
      "Connect your tools and automate repetitive processes so your business can spend more time growing.",
    icon: Zap,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-black px-6 py-28 text-white"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.3em] text-white/30">
            What we do
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Everything you need
            <br />
            <span className="text-white/35">to grow online.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/45 sm:text-lg">
            From your first landing page to a complete digital platform,
            we build technology around your business goals.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06,
                }}
                className="group relative min-h-[300px] bg-black p-8 transition-colors duration-300 hover:bg-white/[0.035] sm:p-10"
              >
                {/* Number */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium tracking-widest text-white/25">
                    {service.number}
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                    <Icon size={17} />
                  </div>
                </div>

                {/* Content */}
                <div className="mt-20">
                  <h3 className="text-2xl font-medium tracking-tight">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-6 text-white/40">
                    {service.description}
                  </p>
                </div>

                {/* Hover arrow */}
                <div className="absolute bottom-8 right-8 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
                  <ArrowUpRight size={20} className="text-white/60" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}