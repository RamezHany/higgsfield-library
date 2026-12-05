import type { Metadata } from "next";
import { Bodoni_Moda, IBM_Plex_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* Parfumerie pairing: Bodoni display, Manrope text, Plex Mono labels. */
const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Manrope({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOIR / 07 — Perfume House",
  description:
    "Noir / 07 compounds perfume in batches of 200. Bergamot, iris and cedar at 22% concentration, filled by hand in 50 ml flacons.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
