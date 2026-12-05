import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Space_Mono, Unbounded } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* Risograph poster system: condensed display, geometric text, measured mono. */
const display = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FREQUENCY 07 — 19 July 2026",
  description:
    "FREQUENCY 07: eighteen acts across three stages, 18:00 to 04:00, at Maasvlakte Pier 3 in Rotterdam. See the stage lineup and full set times.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
