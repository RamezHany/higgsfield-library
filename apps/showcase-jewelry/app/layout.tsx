import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, IBM_Plex_Mono, Outfit } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* Atelier pairing: Garamond display, Outfit text, measured mono labels. */
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
});

const text = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-text",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AUREL — Made-to-order jewellery studio",
  description:
    "AUREL makes made-to-order rings in recycled gold with traced stones. A 0.82ct solitaire setting, drawn in 48 hours and finished on day 14.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
