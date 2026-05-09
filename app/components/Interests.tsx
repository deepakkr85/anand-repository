"use client";

import { motion } from "framer-motion";

const interests = [
  {
    code: "I·01",
    title: "Critical Piping",
    sub: "Erection & alignment in thermal power plant",
    detail:
      "The discipline of getting MS, HRH, CRH and BFD lines in P91/P92 stress-relieved, aligned and welded to specification.",
  },
  {
    code: "I·02",
    title: "Turbine & Condenser",
    sub: "Erection campaigns",
    detail:
      "From rotor seating through box-up to first barring — the choreography of bringing a 660 MW machine to rest in its bearings.",
  },
  {
    code: "I·03",
    title: "Mechanical Erection & Commissioning",
    sub: "End-to-end execution",
    detail:
      "Every step between an empty foundation and a synchronised plant — drawings, lifts, hydrotests, flushes, light-up, blowing, rolling.",
  },
];

export default function Interests() {
  return (
    <section className="relative px-6 md:px-10 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 grid grid-cols-12 gap-y-6">
          <div className="col-span-12 lg:col-span-3">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 07
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              Interests
            </div>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-9 display text-bone-100 text-4xl md:text-5xl lg:text-6xl text-balance"
          >
            What I&rsquo;d{" "}
            <span className="italic text-copper">choose</span> to work on.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ink-700 border border-ink-700">
          {interests.map((it, i) => (
            <motion.div
              key={it.code}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-ink-950 p-8 hover:bg-ink-900/80 transition-colors group relative"
            >
              <div className="flex items-baseline justify-between mb-6">
                <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ember">
                  {it.code}
                </div>
                <div className="w-2 h-2 border-t border-r border-bone-500 group-hover:border-ember transition-colors" />
              </div>
              <h4 className="display text-2xl md:text-3xl text-bone-100 leading-tight mb-2">
                {it.title}
              </h4>
              <p className="font-mono text-[11px] tracking-wider uppercase text-copper mb-5">
                {it.sub}
              </p>
              <p className="text-bone-400 text-[14.5px] leading-relaxed text-pretty">
                {it.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
