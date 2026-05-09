"use client";

import { motion } from "framer-motion";

const contacts = [
  {
    label: "Email · Primary",
    value: "anand.ak209@gmail.com",
    href: "mailto:anand.ak209@gmail.com",
  },
  {
    label: "Email · Work",
    value: "anand.mechanical1912@gmail.com",
    href: "mailto:anand.mechanical1912@gmail.com",
  },
  {
    label: "Phone · IN",
    value: "+91 70098 36318",
    href: "tel:+917009836318",
  },
  {
    label: "Phone · Alt",
    value: "+91 75298 58972",
    href: "tel:+917529858972",
  },
  {
    label: "LinkedIn",
    value: "anand-kumar-042375179",
    href: "https://www.linkedin.com/in/anand-kumar-042375179/",
  },
  {
    label: "Naukri",
    value: "Profile listed on Naukri.com",
    href: "https://www.naukri.com/mnjuser/profile",
  },
  {
    label: "Located",
    value: "Vill. Ghiwadhar · P.S. Harsidhi",
    href: null,
  },
  {
    label: "District",
    value: "East Champaran, Bihar — 845411",
    href: null,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative px-6 md:px-10 py-28 md:py-44 overflow-hidden"
    >
      {/* Atmospheric ember glow */}
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-ember/[0.08] blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-16 grid grid-cols-12 gap-y-6">
          <div className="col-span-12 lg:col-span-3">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-ember mb-3">
              § 08
            </div>
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-bone-400">
              Contact
            </div>
          </div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.7, 0, 0.2, 1] }}
          className="display text-bone-100 text-[12vw] md:text-[10vw] lg:text-[160px] leading-[0.9] mb-16 text-balance"
        >
          Let&rsquo;s build the{" "}
          <span className="italic text-copper">next megawatt.</span>
        </motion.h2>

        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="col-span-12 lg:col-span-5"
          >
            <p className="text-bone-300 text-lg leading-relaxed text-pretty mb-8">
              Currently in U.P. on the Khurja project — open to thermal-power
              roles in O&amp;M, erection management, or commissioning across
              India and the Gulf.
            </p>

            <a
              href="mailto:anand.ak209@gmail.com"
              className="group inline-flex items-center gap-4 bg-ember text-ink-950 px-7 py-4 hover:bg-ember-400 transition-colors"
            >
              <span className="font-medium tracking-wide">
                Send a brief
              </span>
              <svg
                className="w-5 h-5 transition-transform group-hover:translate-x-1.5"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M3 10h13M11 4l6 6-6 6" />
              </svg>
            </a>
          </motion.div>

          {/* Contact grid */}
          <div className="col-span-12 lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-ink-700 border border-ink-700">
              {contacts.map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="bg-ink-950 p-6 hover:bg-ink-900/80 transition-colors group"
                >
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-bone-500 mb-2">
                    {c.label}
                  </div>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noreferrer" : undefined}
                      className="text-bone-100 group-hover:text-ember transition-colors block break-all"
                    >
                      {c.value}
                    </a>
                  ) : (
                    <span className="text-bone-100 block">{c.value}</span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
