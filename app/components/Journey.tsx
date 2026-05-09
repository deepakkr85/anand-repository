"use client";

import { motion } from "framer-motion";

type Role = {
  period: string;
  start: string;
  end: string;
  current?: boolean;
  title: string;
  employer: string;
  client: string;
  location: string;
  capacity: string;
  scope: string[];
};

const roles: Role[] = [
  {
    period: "2025 — Present",
    start: "Oct 2025",
    end: "Present",
    current: true,
    title: "O&M Manager · Mechanical",
    employer: "Powertec Infrastructure Pvt. Ltd.",
    client: "THDCIL · Owner Engineering",
    location: "Khurja Super Thermal Power Project, U.P.",
    capacity: "2 × 660 MW",
    scope: [
      "Witnessing performance & repeat-performance tests of the plant alongside the THDC team.",
      "Reviewing maintenance plans and the conformance of test procedures to established codes.",
      "Day-to-day maintenance of TG hall — turbine and auxiliaries: TDBFP, MDBFP, vacuum pumps, ACW & DMCW pumps.",
      "Owning condenser flood test, water-box hydrotest, HP/LP piping hydrotest sign-off.",
    ],
  },
  {
    period: "2023 — 2025",
    start: "Jan 2023",
    end: "May 2025",
    title: "Senior Mechanical Engineer",
    employer: "Powertec Infrastructure Pvt. Ltd.",
    client: "THDCIL with NTPC",
    location: "Khurja Super Thermal Power Project, U.P.",
    capacity: "2 × 660 MW",
    scope: [
      "Erection, alignment & welding of the complete critical-piping run from boiler to turbine — P91/P92/P22, ESV, IVCV, HP exhaust nozzle.",
      "Boiler hydrotest of superheater & reheater — completed at zero leakage; subsequent light-up and steam blowing.",
      "Turbine box-up, barring gear, rolling and condenser box-up — executed per OEM erection manual.",
      "Commissioning of TG-area BFD, condensate, auxiliary steam, drip systems, integral piping, control-oil flushing for ESV / IVCV / HPBP / overload / LPBP.",
      "Boiler ceiling-girder jack-up — handled approximately 2,900 MT of pressure-parts erection.",
    ],
  },
  {
    period: "2022",
    start: "Mar 2022",
    end: "Dec 2022",
    title: "Assistant Manager · Mechanical",
    employer: "Scalene Works People Solution",
    client: "Engineering Projects India Ltd. · for THDCIL",
    location: "Khurja STPP, U.P.",
    capacity: "2 × 660 MW",
    scope: [
      "Owner-engineering supervision of turbine erection, condenser erection, auxiliary equipment.",
      "BFD critical piping & LP piping erection and alignment — daily QA walkdowns.",
    ],
  },
  {
    period: "2021 — 2022",
    start: "Aug 2021",
    end: "Feb 2022",
    title: "Assistant Manager · Mechanical",
    employer: "Aqeel Enterprises",
    client: "EPIL · for THDCIL",
    location: "Khurja STPP, U.P.",
    capacity: "2 × 660 MW",
    scope: [
      "Inspection and supervision of structure & piping in the boiler and TG areas.",
      "Turbine erection oversight on behalf of the owner-engineering team.",
    ],
  },
  {
    period: "2019 — 2021",
    start: "Mar 2019",
    end: "Jul 2021",
    title: "Mechanical Site Engineer",
    employer: "Rama Overseas Company",
    client: "NLCIL · L&T-MHI Power Boilers",
    location: "NUPPL Ghatampur Thermal Power Station, U.P.",
    capacity: "3 × 660 MW",
    scope: [
      "Boiler critical-piping and structure — erection, alignment, welding under L&T-MHI scope.",
      "Coordination with MHI Japanese review teams during progress walkdowns.",
    ],
  },
  {
    period: "2018 — 2019",
    start: "Jul 2018",
    end: "Feb 2019",
    title: "Assistant Mechanical Engineer",
    employer: "MS Construction & Co.",
    client: "NTPC Limited",
    location: "NTPC Tanda Thermal Power Project, U.P. · Stage II",
    capacity: "2 × 660 MW",
    scope: [
      "Boiler piping — critical piping, structure and supports.",
      "Erection, alignment under NTPC quality plan; first site rotation out of college.",
    ],
  },
];

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative px-6 md:px-10 py-28 md:py-40 hatch"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Section header */}
        <div className="mb-20 grid grid-cols-12 gap-y-6">
          <div className="col-span-12 lg:col-span-3">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 03
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              Career Journey
            </div>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-9 display text-bone-100 text-5xl md:text-7xl lg:text-[92px] text-balance"
          >
            Six employers.{" "}
            <span className="italic text-copper">One discipline.</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative grid grid-cols-12 gap-y-2">
          {/* Left rail line */}
          <div className="hidden md:block col-span-12 absolute left-[calc(16.666%+1rem)] top-0 bottom-0 w-px bg-ink-700" />

          {roles.map((r, i) => (
            <RoleCard key={i} role={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function RoleCard({ role, index }: { role: Role; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.05, ease: [0.7, 0, 0.2, 1] }}
      className="col-span-12 grid grid-cols-12 gap-x-8 pb-20 last:pb-0 relative"
    >
      {/* Left: period stamp */}
      <div className="col-span-12 md:col-span-2 mb-4 md:mb-0">
        <div className="font-mono text-xs tracking-[0.18em] uppercase text-bone-300">
          {role.period}
        </div>
        {role.current && (
          <div className="mt-2 inline-flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-ember">
            <span className="w-1.5 h-1.5 rounded-full bg-ember animate-ember" />
            Active
          </div>
        )}
      </div>

      {/* Spacer column for the line + node */}
      <div className="hidden md:block col-span-1 relative">
        <div className="absolute left-4 top-1.5 w-3 h-3 -translate-x-1/2">
          <div className={`w-3 h-3 ${role.current ? "bg-ember" : "bg-bone-200"} rotate-45`} />
        </div>
      </div>

      {/* Right: card */}
      <div className="col-span-12 md:col-span-9 group">
        <div className="border border-ink-700 bg-ink-900/40 p-6 md:p-8 hover:border-ember/40 transition-colors duration-500 relative overflow-hidden">
          {/* Capacity tag — top-right */}
          <div className="absolute top-0 right-0 px-4 py-2 bg-ink-700/40 font-mono text-[11px] tracking-[0.18em] uppercase text-copper">
            {role.capacity}
          </div>

          <h3 className="display text-2xl md:text-3xl text-bone-100 mt-6 md:mt-2 mb-1">
            {role.title}
          </h3>
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-bone-300 text-sm mb-2">
            <span className="text-bone-100 font-medium">{role.employer}</span>
            <span className="text-bone-500">·</span>
            <span>{role.client}</span>
          </div>
          <div className="font-mono text-[11px] tracking-[0.15em] uppercase text-bone-500 mb-6">
            {role.location}
          </div>

          <ul className="space-y-2.5 text-bone-300 text-[15px] leading-relaxed">
            {role.scope.map((s, j) => (
              <li key={j} className="flex gap-3">
                <span className="text-ember mt-2 shrink-0 w-4 h-px bg-ember" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
