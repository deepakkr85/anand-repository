import type { Metadata } from "next";
import { Fraunces, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Anand Kumar — Mechanical Engineer · Thermal Power",
  description:
    "Seven years engineering large-scale coal-fired thermal power plants. Boiler & turbine erection, critical piping, commissioning. 2x660 MW and 3x660 MW projects.",
  keywords: [
    "Mechanical Engineer",
    "Thermal Power Plant",
    "Boiler Erection",
    "Turbine Erection",
    "Critical Piping",
    "Commissioning",
    "Anand Kumar",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
