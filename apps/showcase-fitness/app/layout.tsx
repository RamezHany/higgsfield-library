import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo_Black, Barlow_Condensed, Space_Mono } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* REP / 01 — Archivo Black for the shout, Barlow Condensed for reading, Space Mono for labels. */
const display = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-archivo",
  display: "swap",
});

const text = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const mono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "REP / 01 — Forty-five minutes, every rep",
  description:
    "REP / 01 is a training gym in Brooklyn: 45-minute sessions, eight stations, six coaches on the floor, and doors open at 07:00. No machines, no mirrors, no filler.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
