import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0a0908",
          900: "#14110f",
          850: "#1a1614",
          800: "#221d1a",
          700: "#2a2522",
          600: "#3a342f",
        },
        bone: {
          100: "#f5f1ea",
          200: "#e8e0d2",
          300: "#c4bbab",
          400: "#a8a097",
          500: "#6b635c",
        },
        ember: {
          DEFAULT: "#ff4d1f",
          400: "#ff6a3f",
          500: "#ff4d1f",
          600: "#e63a0e",
          700: "#b8290a",
        },
        copper: {
          DEFAULT: "#c89265",
          400: "#d6a37b",
          500: "#c89265",
          600: "#a8744a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
      },
    },
  },
  plugins: [],
};

export default config;
