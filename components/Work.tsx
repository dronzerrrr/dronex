"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    category: "Restaurant Platform",
    name: "Maison",
    problem:
      "The restaurant needed a stronger online presence and a better reservation experience.",
    solution:
      "Designed a premium booking-focused website that highlights the brand and encourages reservations.",
    stack: ["Next.js", "Tailwind", "Framer Motion"],
  },
  {
    number: "02",
    category: "Real Estate Platform",
    name: "NOVA Estates",
    problem:
      "Property listings were difficult to browse and generated inconsistent leads.",
    solution:
      "Created a modern property showcase focused on trust, lead generation and discovery.",
    stack: ["Next.js", "Firebase", "Maps API"],
  },
  {
    number: "03",
    category: "Fitness Platform",
    name: "FORGE",
    problem:
      "The gym lacked a strong online experience and membership conversion funnel.",
    solution:
      "Built a conversion-focused experience designed to increase memberships and engagement.",
    stack: ["Next.js", "Stripe", "Firebase"],
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="bg-black px-6 py-32 text-white"
    >
      <div className="mx-auto max-w-7xl">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/30">
            Selected Work
          </p>

          <h2 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl lg:text-6xl">
            Concepts built like
            <br />
            <span className="text-white/35">
              real businesses.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-7 text-white/40">
            Strategic concept projects demonstrating how DRONEX approaches
            design, performance and business outcomes.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
              }}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.02]"
            >
              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                
                {/* Visual */}
                <div className="relative min-h-[420px] overflow-hidden border-b border-white/10 lg:border-b-0 lg:border-r">
                  
                  <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent" />

                  <div className="absolute left-8 top-8">
                    <span className="text-xs tracking-[0.3em] text-white/25">
                      {project.number}
                    </span>
                  </div>

                  {/* Premium Browser Mockup */}
                  <div className="absolute left-[8%] top-[12%] w-[84%] overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a] shadow-2xl transition duration-700 group-hover:scale-[1.02]">
                    
                    <div className="flex items-center gap-2 border-b border-white/10 px-5 py-4">
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                      <span className="h-2 w-2 rounded-full bg-white/20" />
                    </div>

                    <div className="p-7">
                      
                      <div className="h-3 w-24 rounded bg-white/20" />

                      <div className="mt-6 h-40 rounded-2xl bg-white/[0.05]" />

                      <div className="mt-5 grid grid-cols-3 gap-3">
                        <div className="h-16 rounded-xl bg-white/[0.05]" />
                        <div className="h-16 rounded-xl bg-white/[0.05]" />
                        <div className="h-16 rounded-xl bg-white/[0.05]" />
                      </div>

                      <div className="mt-5 h-24 rounded-2xl bg-white/[0.05]" />
                    </div>
                  </div>

                  {/* Floating Metric Card */}
                  <div className="absolute bottom-8 left-8 rounded-2xl border border-white/10 bg-black/90 px-5 py-4 backdrop-blur-xl">
                    <p className="text-xs uppercase tracking-widest text-white/30">
                      Experience
                    </p>

                    <p className="mt-1 text-xl font-semibold">
                      Premium UI
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:p-12">
                  
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-white/30">
                      {project.category}
                    </p>

                    <h3 className="mt-4 text-4xl font-semibold tracking-tight">
                      {project.name}
                    </h3>

                    <div className="mt-10">
                      
                      <div>
                        <p className="text-xs uppercase tracking-widest text-white/25">
                          Problem
                        </p>

                        <p className="mt-3 leading-7 text-white/45">
                          {project.problem}
                        </p>
                      </div>

                      <div className="mt-8">
                        <p className="text-xs uppercase tracking-widest text-white/25">
                          Solution
                        </p>

                        <p className="mt-3 leading-7 text-white/45">
                          {project.solution}
                        </p>
                      </div>

                    </div>

                    <div className="mt-10">
                      <p className="mb-3 text-xs uppercase tracking-widest text-white/25">
                        Technology
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-white/50"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button className="mt-12 inline-flex items-center gap-2 text-sm font-medium text-white">
                    View Case Study
                    <ArrowUpRight size={16} />
                  </button>

                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-10 text-sm text-white/25">
          * These are concept case studies created to demonstrate process,
          strategy and execution capabilities.
        </div>
      </div>
    </section>
  );
}