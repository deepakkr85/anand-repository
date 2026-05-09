"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] pt-24 pb-16 px-6 md:px-10 overflow-hidden"
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Soft ember glow, top-right */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-ember/10 blur-[120px]" />
        {/* Cooler glow, bottom-left */}
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-copper/[0.06] blur-[120px]" />
        {/* Subtle grid */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#f5f1ea" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Top edge meta strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative z-10 mx-auto max-w-[1400px] flex items-center justify-between font-mono text-[10px] md:text-[11px] tracking-[0.18em] uppercase text-bone-500 mb-16 md:mb-24"
      >
        <span>N 26°38′ · E 84°54′ · Bihar IN</span>
        <span className="hidden sm:inline">Folio · MMXXVI</span>
        <span>EST. 2018</span>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1400px] grid grid-cols-12 gap-y-10">
        {/* Left side: eyebrow + role + small bio */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="eyebrow"
          >
            Mechanical Engineer · Folio
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="space-y-6"
          >
            <p className="text-bone-300 text-base md:text-lg leading-relaxed text-pretty max-w-md">
              Seven years building, aligning and commissioning the moving parts
              of India&rsquo;s coal-fired power infrastructure — from{" "}
              <span className="text-bone-100">P91 critical piping</span> to{" "}
              <span className="text-bone-100">2,900-MT boiler ceiling girders</span>
              .
            </p>

            <div className="flex items-center gap-5 pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 bg-ember text-ink-950 px-5 py-3 hover:bg-ember-400 transition-colors"
              >
                <span className="font-medium text-sm tracking-wide">
                  Get in touch
                </span>
                <svg
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a
                href="#journey"
                className="text-sm text-bone-300 hover:text-bone-100 ink-link"
              >
                See the journey
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right side: massive name */}
        <div className="col-span-12 lg:col-span-8 flex flex-col justify-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: [0.7, 0, 0.2, 1] }}
            className="display text-bone-100 text-[18vw] sm:text-[16vw] lg:text-[12vw] xl:text-[180px] leading-[0.85]"
          >
            <div className="flex items-baseline gap-4">
              <span>Anand</span>
              <span className="font-mono text-[0.08em] text-ember tracking-widest hidden lg:inline">
                ★
              </span>
            </div>
            <div className="italic text-copper">
              Kumar.
            </div>
          </motion.div>

          {/* Sub-headline meta row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-t border-ink-700 pt-6"
          >
            <Meta label="Discipline" value="Mechanical" />
            <Meta label="Specialism" value="Thermal Power" />
            <Meta label="Current Role" value="O&M Manager" />
            <Meta label="Status" value="Available" accent />
          </motion.div>
        </div>
      </div>

      {/* Decorative schematic — corner ornament */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1.5, delay: 1.4 }}
        className="hidden lg:block absolute right-10 top-32 w-44 h-44"
        aria-hidden
      >
        <Schematic />
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-6 right-6 md:right-10 flex flex-col items-center gap-3"
      >
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-bone-500 vtext">
          Scroll
        </span>
        <span className="w-px h-12 bg-gradient-to-b from-bone-500 to-transparent" />
      </motion.div>
    </section>
  );
}

function Meta({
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
      <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-bone-500 mb-2">
        {label}
      </div>
      <div
        className={`text-sm md:text-base ${
          accent ? "text-ember flex items-center gap-2" : "text-bone-100"
        }`}
      >
        {accent && (
          <span className="w-1.5 h-1.5 rounded-full bg-ember animate-ember" />
        )}
        {value}
      </div>
    </div>
  );
}

function Schematic() {
  // Stylised turbine/boiler schematic — pure geometry, no logos or text marks
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="100" cy="100" r="70" stroke="#c89265" strokeWidth="0.5" strokeDasharray="2 3" />
      <circle cx="100" cy="100" r="50" stroke="#f5f1ea" strokeOpacity="0.4" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="30" stroke="#f5f1ea" strokeOpacity="0.5" strokeWidth="0.5" />
      <circle cx="100" cy="100" r="6" fill="#ff4d1f" />
      {/* turbine blades */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 100 + Math.cos(angle) * 30;
        const y1 = 100 + Math.sin(angle) * 30;
        const x2 = 100 + Math.cos(angle) * 50;
        const y2 = 100 + Math.sin(angle) * 50;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#f5f1ea"
            strokeOpacity="0.5"
            strokeWidth="0.6"
          />
        );
      })}
      {/* radial ticks */}
      {Array.from({ length: 36 }).map((_, i) => {
        const angle = (i * 10 * Math.PI) / 180;
        const r1 = 70;
        const r2 = i % 3 === 0 ? 75 : 72;
        const x1 = 100 + Math.cos(angle) * r1;
        const y1 = 100 + Math.sin(angle) * r1;
        const x2 = 100 + Math.cos(angle) * r2;
        const y2 = 100 + Math.sin(angle) * r2;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#c89265"
            strokeOpacity="0.7"
            strokeWidth="0.5"
          />
        );
      })}
      <text
        x="100"
        y="190"
        textAnchor="middle"
        fontSize="6"
        fontFamily="monospace"
        fill="#c89265"
        letterSpacing="2"
      >
        TG · ROTOR · Ø
      </text>
    </svg>
  );
}
