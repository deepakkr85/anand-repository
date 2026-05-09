"use client";

import { motion } from "framer-motion";

type Project = {
  num: string;
  name: string;
  state: string;
  client: string;
  capacity: string;
  total: string;
  years: string;
  status: "Active" | "Completed";
  scope: string;
};

const projects: Project[] = [
  {
    num: "01",
    name: "Khurja Super Thermal Power Project",
    state: "Bulandshahr, Uttar Pradesh",
    client: "THDCIL · NTPC",
    capacity: "2 × 660 MW",
    total: "1,320 MW",
    years: "2021 — Present",
    status: "Active",
    scope:
      "Owner-engineering through O&M. Critical-piping erection in P91/P92, turbine & condenser box-up, hydrotest at zero leakage, steam blowing, oil flushing of ESV/IVCV/HPBP/LPBP, performance test witnessing.",
  },
  {
    num: "02",
    name: "NUPPL Ghatampur Thermal Power Station",
    state: "Kanpur Nagar, Uttar Pradesh",
    client: "NLCIL · L&T-MHI Boilers",
    capacity: "3 × 660 MW",
    total: "1,980 MW",
    years: "2019 — 2021",
    status: "Completed",
    scope:
      "Boiler critical-piping and structure under L&T-MHI scope. Erection, alignment and welding execution; coordination with MHI Japanese review teams during progress walkdowns.",
  },
  {
    num: "03",
    name: "NTPC Tanda Thermal Power Project · Stage II",
    state: "Ambedkar Nagar, Uttar Pradesh",
    client: "NTPC Limited",
    capacity: "2 × 660 MW",
    total: "1,320 MW",
    years: "2018 — 2019",
    status: "Completed",
    scope:
      "Boiler piping (critical & non-critical), supports and structure — erection and alignment under NTPC quality plan. First on-site rotation as a graduate engineer.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative px-6 md:px-10 py-28 md:py-40 bg-ink-900/40 border-y border-ink-700"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-20 grid grid-cols-12 gap-y-6">
          <div className="col-span-12 lg:col-span-3">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 05
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              Projects
            </div>
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="col-span-12 lg:col-span-9 display text-bone-100 text-5xl md:text-7xl lg:text-[92px] text-balance"
          >
            Three plants.{" "}
            <span className="italic text-copper">4,620 MW</span> on-record.
          </motion.h2>
        </div>

        <div className="space-y-px bg-ink-700">
          {projects.map((p, i) => (
            <ProjectRow key={p.num} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.7, 0, 0.2, 1] }}
      className="group bg-ink-950 hover:bg-ink-900 transition-colors duration-700 relative"
    >
      <div className="grid grid-cols-12 gap-y-6 p-8 md:p-12 items-start">
        {/* Number */}
        <div className="col-span-12 md:col-span-1">
          <div className="display text-5xl text-bone-500 group-hover:text-ember transition-colors duration-700">
            {project.num}
          </div>
        </div>

        {/* Title + meta */}
        <div className="col-span-12 md:col-span-7 lg:col-span-6">
          <div className="flex items-center gap-3 mb-4">
            <span
              className={`inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase ${
                project.status === "Active" ? "text-ember" : "text-bone-400"
              }`}
            >
              {project.status === "Active" && (
                <span className="w-1.5 h-1.5 rounded-full bg-ember animate-ember" />
              )}
              {project.status}
            </span>
            <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-bone-500">
              · {project.years}
            </span>
          </div>
          <h3 className="display text-3xl md:text-4xl lg:text-5xl text-bone-100 leading-tight mb-3 text-balance">
            {project.name}
          </h3>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-bone-300 text-sm mb-5">
            <span>{project.state}</span>
            <span className="text-bone-600">·</span>
            <span className="font-mono text-bone-400 tracking-wider">
              {project.client}
            </span>
          </div>
          <p className="text-bone-300 leading-relaxed text-[15px] max-w-2xl text-pretty">
            {project.scope}
          </p>
        </div>

        {/* Tech specs */}
        <div className="col-span-12 md:col-span-4 lg:col-span-5 lg:pl-8">
          <div className="grid grid-cols-2 gap-x-6 gap-y-5 md:border-l md:border-ink-700 md:pl-8">
            <Spec label="Configuration" value={project.capacity} accent />
            <Spec label="Total Capacity" value={project.total} />
            <Spec label="Coal Type" value="Bituminous" />
            <Spec label="Discipline" value="Mechanical" />
          </div>
        </div>
      </div>

      {/* Edge accent on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-ember scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-700" />
    </motion.article>
  );
}

function Spec({
  label,
  value,
  accent = false,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bone-500 mb-1.5">
        {label}
      </div>
      <div
        className={`text-base font-medium tracking-tight ${
          accent ? "text-ember" : "text-bone-100"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
