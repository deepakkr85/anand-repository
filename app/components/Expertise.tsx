"use client";

import { motion } from "framer-motion";

const knowledge = [
  { code: "K01", title: "Boiler Erection", note: "Pressure parts, drums, headers" },
  { code: "K02", title: "Turbine Erection", note: "Box-up, barring, rolling" },
  { code: "K03", title: "Turbine Maintenance", note: "Preventive & breakdown" },
  { code: "K04", title: "Condenser Erection", note: "Box-up, flood test" },
  { code: "K05", title: "Structure Erection", note: "Boiler & TG hall" },
  { code: "K06", title: "Critical Piping", note: "MS · HRH · CRH · BFD" },
  { code: "K07", title: "Material Grades", note: "P91 · P92 · P22" },
  { code: "K08", title: "TG Piping", note: "BFD · LP · Integral · Drip" },
  { code: "K09", title: "CW Duct Piping", note: "ACW · DMCW lines" },
  { code: "K10", title: "Auxiliary Equipment", note: "TDBFP · MDBFP · pumps" },
  { code: "K11", title: "Hydrotest", note: "SH/RH · zero-leakage" },
  { code: "K12", title: "Oil Flushing", note: "ESV · IVCV · HPBP · LPBP" },
  { code: "K13", title: "HP Steam Blowing", note: "Boiler-to-turbine line" },
  { code: "K14", title: "Ceiling-Girder Jack-up", note: "≈ 2,900 MT assembled" },
  { code: "K15", title: "Performance Testing", note: "Witness & review" },
  { code: "K16", title: "Site QA / QC", note: "Walkdowns · punch lists" },
];

const skills = [
  {
    head: "Project Leadership",
    items: [
      "Team building · 250+ workmen",
      "Site management & supervision",
      "Project leadership",
      "Workflow planning",
      "Approach · sense of urgency",
    ],
  },
  {
    head: "Planning & Coordination",
    items: [
      "Resource & material planning",
      "Maintenance planning",
      "Client relations",
      "Contractor coordination",
      "Health & safety compliance",
    ],
  },
  {
    head: "Quality & Inspection",
    items: [
      "Mechanical inspection",
      "Quality control",
      "Performance monitoring",
      "QA / QC walkdowns",
      "Punch-list management",
    ],
  },
  {
    head: "Tooling & Certs",
    items: [
      "MS Office · Excel · PowerPoint",
      "NDT Level II · LPT / DPT",
      "NDT Level II · MPT",
      "Drawing review & adherence",
      "Erection & alignment instruments",
    ],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-20 grid grid-cols-12 gap-y-6">
          <div className="col-span-12 lg:col-span-3">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 04
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              Expertise
            </div>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-9 display text-bone-100 text-5xl md:text-7xl lg:text-[92px] text-balance"
          >
            The full{" "}
            <span className="italic text-copper">erection-to-rolling</span>{" "}
            spectrum.
          </motion.h2>
        </div>

        {/* Knowledge area grid — large, the main attraction */}
        <div className="mb-24">
          <div className="flex items-baseline justify-between mb-8 pb-4 border-b border-ink-700">
            <div className="eyebrow">Knowledge Areas · 16</div>
            <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-bone-500 hidden md:block">
              ON-SITE / EXECUTED
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {knowledge.map((k, i) => (
              <motion.div
                key={k.code}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
                className="group relative p-6 border-r border-b border-ink-700 hover:bg-ink-900/60 transition-colors min-h-[170px] flex flex-col justify-between"
              >
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500">
                  {k.code}
                </div>
                <div>
                  <h4 className="display text-2xl text-bone-100 leading-tight mb-1 group-hover:text-ember transition-colors">
                    {k.title}
                  </h4>
                  <p className="text-sm text-bone-400 font-mono tracking-tight">
                    {k.note}
                  </p>
                </div>
                {/* corner mark */}
                <div className="absolute top-3 right-3 w-2 h-2 border-t border-r border-bone-500 group-hover:border-ember transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills clusters */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink-700 border border-ink-700">
          {skills.map((s, i) => (
            <motion.div
              key={s.head}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-ink-950 p-7 hover:bg-ink-900/80 transition-colors"
            >
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-ember mb-4">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h4 className="display text-xl text-bone-100 mb-5">{s.head}</h4>
              <ul className="space-y-2 text-sm text-bone-300">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3 leading-relaxed">
                    <span className="text-copper select-none">/</span>
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
