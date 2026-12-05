import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Serif_Display, Manrope, Space_Mono } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* Optical atelier: serif display, quiet sans body, measured mono labels. */
const display = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const text = Manrope({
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
  title: "FRAME / 02 — Eyewear made around the eye",
  description:
    "FRAME / 02 is a two-piece acetate frame cut from 9 mm block, ground to 42 mm lenses, and finished at 22 grams. Collection 02, made in runs of 600.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
