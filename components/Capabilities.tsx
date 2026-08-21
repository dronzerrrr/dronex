"use client";

import { motion } from "framer-motion";
import {
  Bot,
  Boxes,
  Cloud,
  Code2,
  Database,
  Layout,
  Network,
  Workflow,
} from "lucide-react";

const groups = [
  {
    label: "01 / Web",
    title: "Digital products",
    items: [
      "Websites",
      "Landing pages",
      "E-commerce",
      "Web applications",
    ],
    icon: Layout,
  },
  {
    label: "02 / AI",
    title: "Intelligent systems",
    items: [
      "AI integrations",
      "AI assistants",
      "AI-powered workflows",
      "Automation",
    ],
    icon: Bot,
  },
  {
    label: "03 / Systems",
    title: "Technology underneath",
    items: [
      "APIs",
      "Dashboards",
      "Firebase",
      "Internal tools",
    ],
    icon: Database,
  },
];

const stack = [
  { name: "Next.js", icon: Code2 },
  { name: "React", icon: Boxes },
  { name: "Firebase", icon: Database },
  { name: "APIs", icon: Network },
  { name: "Cloud", icon: Cloud },
  { name: "Automation", icon: Workflow },
];

export default function Capabilities() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-black px-6 py-32 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/30">
            Capabilities
          </p>

          <h2 className="mt-5 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
            From the interface
            <br />
            <span className="text-white/30">to the system behind it.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/40 sm:text-lg">
            We can take a project from the first screen to the technology
            powering the experience.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 lg:grid-cols-3">
          {groups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                }}
                className="group bg-black p-8 transition-colors duration-300 hover:bg-white/[0.035] sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-white/25">
                    {group.label}
                  </p>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/45 transition duration-300 group-hover:border-white/20 group-hover:bg-white group-hover:text-black">
                    <Icon size={17} />
                  </div>
                </div>

                <h3 className="mt-14 text-2xl font-medium tracking-tight">
                  {group.title}
                </h3>

                <div className="mt-6 space-y-3">
                  {group.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-white/45"
                    >
                      <span className="h-1 w-1 rounded-full bg-white/30" />
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 rounded-[2rem] border border-white/10 bg-white/[0.02] p-7 sm:p-9">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/25">
                Built with
              </p>

              <p className="mt-3 max-w-xl text-sm leading-6 text-white/40">
                Modern tools chosen for speed, maintainability and a clean
                path from prototype to production.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {stack.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.name}
                    className="flex min-w-[110px] items-center gap-2 rounded-xl border border-white/10 px-3 py-3 text-xs text-white/50"
                  >
                    <Icon size={14} />
                    {item.name}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-24 border-t border-white/10 pt-16"
        >
          <p className="text-[10px] uppercase tracking-[0.3em] text-white/25">
            Our point of view
          </p>

          <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h3 className="max-w-5xl text-4xl font-medium leading-[1] tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              We don't build websites to fill empty browser tabs.
              <span className="text-white/30">
                {" "}
                We build digital experiences people remember.
              </span>
            </h3>

            <a
              href="#contact"
              className="inline-flex w-fit shrink-0 items-center rounded-full border border-white/10 px-5 py-3 text-sm text-white/75 transition hover:bg-white hover:text-black"
            >
              Start a project →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}