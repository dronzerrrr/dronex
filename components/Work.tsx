"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    number: "01",
    name: "Maison",
    category: "Hospitality",
    description:
      "A refined restaurant concept built around atmosphere, storytelling and reservations.",
    image: "/projects/maison.png",
    href: "/work/maison",
  },
  {
    number: "02",
    name: "NOVA Estates",
    category: "Real Estate",
    description:
      "A premium property experience focused on discovery, trust and enquiries.",
    image: "/projects/nova-estates.png",
    href: "/work/nova-estates",
  },
  {
    number: "03",
    name: "FORGE",
    category: "Fitness",
    description:
      "A bold fitness experience built around training, membership and community.",
    image: "/projects/forge.png",
    href: "/work/forge",
  },
];

export default function Work() {
  const featured = projects[0];
  const secondary = projects.slice(1);

  return (
    <section id="work" className="bg-black px-6 py-28 text-white sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-white/30">
              Selected Work
            </p>

            <h2 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
              Built to be
              <br />
              <span className="text-white/30">remembered.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-white/40">
            Three DRONEX concept projects built to demonstrate our approach to
            design and development.
          </p>
        </div>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025]"
        >
          <Link href={featured.href} className="group block">
            <div className="relative aspect-[16/9] overflow-hidden bg-[#e7e2da]">
              <Image
                src={featured.image}
                alt={`${featured.name} concept project`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-cover object-top transition duration-700 group-hover:scale-[1.015]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/35 px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] text-white/75 backdrop-blur-md sm:left-6 sm:top-6">
                Featured concept
              </span>

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-5 sm:bottom-6 sm:left-6 sm:right-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/55">
                    {featured.category}
                  </p>

                  <h3 className="mt-2 text-3xl font-semibold sm:text-4xl">
                    {featured.name}
                  </h3>
                </div>

                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-md transition group-hover:scale-110">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </div>

            <div className="grid gap-6 border-t border-white/10 p-7 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <p className="max-w-2xl text-sm leading-7 text-white/40">
                {featured.description}
              </p>

              <span className="inline-flex items-center gap-2 text-sm text-white/70">
                View project
                <ExternalLink size={14} />
              </span>
            </div>
          </Link>
        </motion.article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {secondary.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025]"
            >
              <Link href={project.href} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden bg-white">
                  <Image
                    src={project.image}
                    alt={`${project.name} concept project`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-[1.015]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-[10px] text-white/70 backdrop-blur-md">
                    {project.number}
                  </span>

                  <span className="absolute bottom-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-md transition group-hover:scale-110">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                <div className="p-7">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-white/30">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-3xl font-semibold">
                    {project.name}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-white/40">
                    {project.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-2 text-sm text-white/70">
                    Explore project
                    <ExternalLink size={14} />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-xs text-white/20">
          Concept projects created by DRONEX.
        </p>
      </div>
    </section>
  );
}