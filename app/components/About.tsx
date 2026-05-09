"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="relative px-6 md:px-10 py-28 md:py-40"
    >
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-y-12 lg:gap-x-12">
        {/* Left rail: section number + label */}
        <div className="col-span-12 lg:col-span-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="sticky top-32"
          >
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 01
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400 mb-8">
              About
            </div>
            {/* Decorative spec block */}
            <div className="hidden lg:block border-t border-ink-700 pt-6 space-y-3 text-bone-400">
              <SpecRow k="Born" v="19.12.1995" />
              <SpecRow k="Nationality" v="Indian" />
              <SpecRow k="Status" v="Married" />
              <SpecRow k="Origin" v="East Champaran" />
              <SpecRow k="Village" v="Ghiwadhar" />
              <SpecRow k="P.S." v="Harsidhi" />
              <SpecRow k="District" v="Bihar 845411" />
              <SpecRow k="Tongues" v="EN · HI" />
              <SpecRow k="Class" v="B.Tech · 73.8%" />
              <SpecRow k="Faith" v="Hindu" />
            </div>
          </motion.div>
        </div>

        {/* Main column */}
        <div className="col-span-12 lg:col-span-9 lg:pl-8 lg:border-l lg:border-ink-700">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
            className="display text-bone-100 text-5xl md:text-7xl lg:text-[92px] mb-16 text-balance"
          >
            Built where steel{" "}
            <span className="italic text-copper">meets</span> steam.
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 text-bone-200 text-base md:text-lg leading-relaxed">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="space-y-5"
            >
              <p className="text-pretty">
                A dedicated, detail-oriented Mechanical Engineer with seven
                years of progressive experience in thermal power projects —
                specialising in mechanical erection, commissioning, and O&amp;M
                management.
              </p>
              <p className="text-pretty">
                Hands-on involvement in large-scale coal-fired plants up to{" "}
                <span className="text-bone-100 font-medium">3 × 660 MW</span>:
                boilers, turbines, condensers, and the critical piping that
                ties them together — MS, HRH, CRH, BFD lines in P91, P92 and
                P22 grades.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="space-y-5"
            >
              <p className="text-pretty">
                Proven leadership running teams of{" "}
                <span className="text-bone-100 font-medium">
                  250+ workmen
                </span>{" "}
                under tight schedules, fostering a culture of safety and
                operational excellence on shifts that don&rsquo;t forgive
                shortcuts.
              </p>
              <p className="text-pretty">
                Committed to delivering through strategic planning and
                problem-solving — continuously driving improvements in
                reliability, efficiency, and the small everyday gains that keep
                a megawatt project moving.
              </p>
            </motion.div>
          </div>

          {/* Pull quote */}
          <motion.blockquote
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="mt-20 pt-10 border-t border-ink-700 relative"
          >
            <span className="absolute -top-4 left-0 display text-7xl text-ember leading-none select-none">
              &ldquo;
            </span>
            <p className="display text-3xl md:text-4xl lg:text-5xl text-bone-100 leading-[1.15] text-balance pl-12 md:pl-20">
              The discipline isn&rsquo;t the steel — it&rsquo;s the{" "}
              <span className="italic text-copper">tolerance</span> you hold it to.
            </p>
            <footer className="mt-6 pl-12 md:pl-20 font-mono text-[11px] tracking-[0.2em] uppercase text-bone-500">
              — Working principle
            </footer>
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}

function SpecRow({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 font-mono text-[11px] tracking-wider uppercase">
      <span className="text-bone-500">{k}</span>
      <span className="text-bone-200 text-right">{v}</span>
    </div>
  );
}
