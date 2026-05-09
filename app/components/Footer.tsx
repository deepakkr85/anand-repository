"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-ink-700 px-6 md:px-10 py-10">
      <div className="mx-auto max-w-[1400px] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Mark */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-bone-100/30 flex items-center justify-center">
            <span className="display text-sm">A</span>
          </div>
          <div>
            <div className="text-sm text-bone-100 font-medium leading-tight">
              Anand Kumar
            </div>
            <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500">
              Mechanical · Thermal Power
            </div>
          </div>
        </div>

        {/* Center hatch ornament */}
        <div className="hidden md:flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500">
          <span>Folio</span>
          <span className="w-12 h-px bg-bone-500" />
          <span>{year}</span>
          <span className="w-12 h-px bg-bone-500" />
          <span>Mechanical</span>
        </div>

        {/* Right meta */}
        <div className="flex items-center gap-6 font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500">
          <a href="#top" className="hover:text-ember transition-colors flex items-center gap-2">
            <span>Back to top</span>
            <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M6 10V2M2 6l4-4 4 4" />
            </svg>
          </a>
        </div>
      </div>

      {/* Massive watermark */}
      <div className="mt-12 -mx-6 md:-mx-10 overflow-hidden border-t border-ink-700/50 select-none">
        <div className="display text-[18vw] leading-none text-ink-700/60 text-center pt-6 pb-2">
          ANAND KUMAR
        </div>
      </div>
    </footer>
  );
}
