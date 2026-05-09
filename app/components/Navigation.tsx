"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "#about", label: "About", num: "01" },
  { href: "#current", label: "Current", num: "02" },
  { href: "#journey", label: "Journey", num: "03" },
  { href: "#expertise", label: "Expertise", num: "04" },
  { href: "#projects", label: "Projects", num: "05" },
  { href: "#contact", label: "Contact", num: "06" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-ink-950/80 backdrop-blur-md border-b border-ink-700/60"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
          {/* Mark */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 border border-bone-100/30 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-ember scale-0 group-hover:scale-100 transition-transform duration-500 origin-bottom" />
              <span className="display text-xl text-bone-100 relative z-10 group-hover:text-ink-950 transition-colors duration-500">
                A
              </span>
            </div>
            <div className="hidden sm:block">
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500">
                Mech · Eng
              </div>
              <div className="font-medium text-sm text-bone-100 -mt-0.5">
                Anand Kumar
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group flex items-baseline gap-1.5 text-sm text-bone-300 hover:text-bone-100 transition-colors"
              >
                <span className="font-mono text-[10px] text-ember/70 group-hover:text-ember transition-colors">
                  {l.num}
                </span>
                <span className="ink-link">{l.label}</span>
              </a>
            ))}
          </nav>

          {/* CTA / status */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider uppercase text-bone-400">
              <span className="w-1.5 h-1.5 rounded-full bg-ember animate-ember" />
              Khurja STPP · 2×660 MW
            </div>
          </div>

          {/* Mobile burger */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v: boolean) => !v)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 border border-bone-100/30"
          >
            <span
              className={`block w-4 h-px bg-bone-100 transition-transform ${
                open ? "translate-y-[3px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-4 h-px bg-bone-100 transition-transform ${
                open ? "-translate-y-[3px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ink-950/95 backdrop-blur-lg md:hidden"
          >
            <div className="pt-24 px-8 flex flex-col gap-6">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-baseline gap-3"
                >
                  <span className="font-mono text-xs text-ember">{l.num}</span>
                  <span className="display text-4xl">{l.label}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
