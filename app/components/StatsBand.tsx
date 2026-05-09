"use client";

const stats = [
  { value: "7+", label: "Years on site" },
  { value: "4,620 MW", label: "Plants engineered" },
  { value: "2,900 MT", label: "Boiler ceiling girder jack-up" },
  { value: "250+", label: "Workmen led" },
  { value: "3", label: "Thermal power plants" },
  { value: "Zero", label: "Hydrotest leakage" },
  { value: "NDT II", label: "LPT · MPT certified" },
  { value: "P91 · P92 · P22", label: "Critical-piping grades" },
];

export default function StatsBand() {
  // Render twice for seamless marquee
  const items = [...stats, ...stats];

  return (
    <section className="relative border-y border-ink-700 bg-ink-900/60 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-7">
        {items.map((s, i) => (
          <div key={i} className="flex items-center gap-5 px-10 shrink-0">
            <span className="display text-3xl md:text-4xl text-bone-100">
              {s.value}
            </span>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              {s.label}
            </span>
            <span className="text-ember/80 text-2xl font-mono ml-4">✦</span>
          </div>
        ))}
      </div>
    </section>
  );
}
