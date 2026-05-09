"use client";

import { motion } from "framer-motion";

const education = [
  {
    year: "2018",
    degree: "B.Tech · Mechanical Engineering",
    inst: "Shaheed Udham Singh College of Engineering & Technology",
    aff: "I.K. Gujral Punjab Technical University",
    grade: "73.8%",
  },
  {
    year: "2014",
    degree: "Intermediate · Senior Secondary",
    inst: "B.S.E.B Patna",
    aff: "Bihar School Examination Board",
    grade: "65.4%",
  },
  {
    year: "2011",
    degree: "Secondary · S.S.C",
    inst: "B.S.E.B Patna",
    aff: "Bihar School Examination Board",
    grade: "61.8%",
  },
];

const certs = [
  { code: "NDT II", title: "Liquid Penetrant Testing", sub: "LPT · DPT", year: "May 2024" },
  { code: "NDT II", title: "Magnetic Particle Testing", sub: "MPT", year: "May 2024" },
];

export default function Education() {
  return (
    <section className="relative px-6 md:px-10 py-28 md:py-36">
      <div className="mx-auto max-w-[1400px] grid grid-cols-12 gap-y-16 lg:gap-x-16">
        {/* Education */}
        <div className="col-span-12 lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 06
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400 mb-8">
              Education
            </div>
            <h2 className="display text-bone-100 text-4xl md:text-5xl mb-12">
              Trained, then{" "}
              <span className="italic text-copper">tested</span> on site.
            </h2>
          </motion.div>

          <div className="space-y-px bg-ink-700">
            {education.map((e, i) => (
              <motion.div
                key={e.year}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-ink-950 grid grid-cols-12 gap-4 p-6 hover:bg-ink-900/60 transition-colors group"
              >
                <div className="col-span-3 md:col-span-2">
                  <div className="font-mono text-bone-300 text-sm tracking-wider">
                    {e.year}
                  </div>
                </div>
                <div className="col-span-9 md:col-span-8">
                  <div className="text-bone-100 font-medium leading-tight mb-1">
                    {e.degree}
                  </div>
                  <div className="text-sm text-bone-400">{e.inst}</div>
                  <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-bone-500 mt-1">
                    {e.aff}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-2 md:text-right">
                  <div className="display text-2xl text-copper group-hover:text-ember transition-colors">
                    {e.grade}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="col-span-12 lg:col-span-5 lg:pl-8 lg:border-l lg:border-ink-700">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              §·
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400 mb-8">
              Certifications
            </div>
            <h2 className="display text-bone-100 text-4xl md:text-5xl mb-12">
              Non-destructive,{" "}
              <span className="italic text-copper">level II.</span>
            </h2>
          </motion.div>

          <div className="space-y-5">
            {certs.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="border border-ink-700 p-6 hover:border-ember/40 transition-colors group bg-ink-900/30"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ember">
                    {c.code}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bone-500">
                    {c.year}
                  </div>
                </div>
                <h4 className="display text-2xl text-bone-100 leading-tight mb-1">
                  {c.title}
                </h4>
                <p className="font-mono text-xs tracking-wider text-bone-400">
                  {c.sub}
                </p>
              </motion.div>
            ))}

            {/* Languages tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="border border-ink-700 p-6 bg-ink-900/30"
            >
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500 mb-3">
                Languages
              </div>
              <div className="flex flex-wrap gap-2">
                {["English", "Hindi"].map((l) => (
                  <span
                    key={l}
                    className="px-3 py-1.5 border border-bone-500/40 text-sm text-bone-200 font-mono tracking-wider"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
