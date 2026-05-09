"use client";

import { motion } from "framer-motion";

type Track = {
  num: string;
  head: string;
  sub: string;
  items: string[];
};

const tracks: Track[] = [
  {
    num: "T·01",
    head: "Owner-Engineering Oversight",
    sub: "Performance test witnessing for THDC",
    items: [
      "Witnessing the performance test on the power plant alongside the THDC team.",
      "Witnessing the repeat performance test in coordination with THDC.",
      "Reviewing the adequacy of the test design.",
      "Reviewing performance test plans and procedures.",
      "Assessing the reasonableness of the performance criteria.",
      "Confirming conformance of test procedures to established codes, standards and norms.",
      "Advising parties immediately of any major problems that may arise.",
      "Consulting with the O&M company in advance of scheduled major inspections — including witness of major tests.",
      "Reviewing the scheduled and routine maintenance programmes.",
      "Reviewing O&M activities including equipment, operations, safety, environmental issues and the transmission system.",
    ],
  },
  {
    num: "T·02",
    head: "TMD Area Maintenance",
    sub: "Turbine, condenser & auxiliaries",
    items: [
      "Looking after turbine and its auxiliaries — full maintenance ownership.",
      "Planning, coordination and execution of day-to-day maintenance activities against defects.",
      "Responsible for condenser flood test, water-box hydrotest and HP/LP piping hydrotest.",
      "Maintenance planning and scheduling — preventive and breakdown maintenance of turbine and auxiliaries.",
      "Auxiliary scope — TDBFP, MDBFP, condenser vacuum pump, ACW pump, DMCW pump, etc.",
      "Assisting the mechanical maintenance team in finalising the Annual Operating Plan and meeting management targets.",
    ],
  },
  {
    num: "T·03",
    head: "Erection & Construction",
    sub: "Across boiler, TG and BOP scope",
    items: [
      "Reviewing drawings in advance for erection planning and smooth work execution.",
      "Evaluating resources and allocating them across the complete mechanical equipment erection scope.",
      "Coordination, supervision and monitoring of daily erection activities in line with schedule.",
      "Preparing daily and monthly progress reports and meeting agendas; attending coordination and review meetings as instructed.",
      "Preparing system-wise erection punch lists, area-wise erection plans and commissioning protocols.",
      "Construction and site monitoring of piping — Boiler, TG, CW Duct, ACW, DMCW, BFD — plus structure and tank fabrication.",
      "Erection, alignment and welding of the complete critical-piping run in P91, P92 and P22 — boiler to turbine connection with ESV, IVCV and HP turbine exhaust nozzle.",
      "Boiler hydrotest of superheater and reheater — completed at zero leakage.",
      "Boiler light-up and steam blowing — completed successfully.",
      "Turbine and condenser erection per OEM erection-manual procedure.",
      "Turbine box-up, barring gear, rolling and condenser box-up — successfully completed.",
      "Commissioning hydrotests in TG area — BFD, condensate, auxiliary steam, drip systems (normal & emergency) — at zero leakage.",
      "Turbine integral piping and control-oil flushing of ESV, IVCV, HPBP, overload valve and LPBP.",
      "Boiler ceiling-girder jack-up — approximately 2,900 MT — and pressure-parts erection.",
      "Ensuring work is carried out per standards and drawings, maintaining quality and safety.",
      "Toolbox meetings on a daily basis to maintain safe working conditions.",
      "Material and manpower coordination; mobilising resources, equipment and materials to keep the schedule.",
      "Progress review walkdowns with the MHI team (Japanese review) and coordination with LMB engineers and site executions.",
      "Developing a high-performing team — proper cohesion and effectiveness; individually handled 250 workmen.",
      "Coordination and planning with clients and contractors on work-progress activity.",
    ],
  },
];

export default function CurrentMandate() {
  return (
    <section
      id="current"
      className="relative px-6 md:px-10 py-28 md:py-40 bg-ink-900/40 border-y border-ink-700"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-16 grid grid-cols-12 gap-y-6">
          <div className="col-span-12 lg:col-span-3">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 02
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              Current Mandate
            </div>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="display text-bone-100 text-5xl md:text-7xl lg:text-[92px] text-balance leading-[0.95]"
            >
              Three tracks,{" "}
              <span className="italic text-copper">one rotor.</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] tracking-[0.18em] uppercase text-bone-400"
            >
              <span className="inline-flex items-center gap-2 text-ember">
                <span className="w-1.5 h-1.5 rounded-full bg-ember animate-ember" />
                Active · Oct 2025 →
              </span>
              <span>·</span>
              <span>O&amp;M Manager · Mechanical</span>
              <span>·</span>
              <span>Khurja STPP — 2×660 MW</span>
              <span>·</span>
              <span>For THDCIL</span>
            </motion.div>
          </div>
        </div>

        {/* Tracks — three columns on lg, stacked below */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-ink-700 border border-ink-700">
          {tracks.map((t, i) => (
            <motion.div
              key={t.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.7, 0, 0.2, 1] }}
              className="bg-ink-950 p-7 md:p-9 relative"
            >
              <div className="flex items-baseline justify-between mb-6 pb-5 border-b border-ink-700">
                <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-ember">
                  {t.num}
                </div>
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bone-500">
                  {String(t.items.length).padStart(2, "0")} items
                </div>
              </div>

              <h3 className="display text-2xl md:text-[28px] text-bone-100 leading-tight mb-2">
                {t.head}
              </h3>
              <p className="text-sm text-bone-400 mb-6 font-mono tracking-tight">
                {t.sub}
              </p>

              <ul className="space-y-3 text-bone-300 text-[14.5px] leading-relaxed">
                {t.items.map((it, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="font-mono text-[10px] text-bone-500 mt-1.5 shrink-0 tracking-wider">
                      {String(j + 1).padStart(2, "0")}
                    </span>
                    <span className="text-pretty">{it}</span>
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
