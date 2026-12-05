import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bodoni_Moda, IBM_Plex_Mono, Manrope } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
  title: "CUT / 11 — Hair Salon",
  description:
    "CUT / 11 is a salon with 11 stylists, a 45min cut, 06 days a week and walk-in Saturdays. One standard, eleven hands.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
