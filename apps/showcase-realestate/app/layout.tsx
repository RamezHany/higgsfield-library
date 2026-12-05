import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, IBM_Plex_Sans, Libre_Franklin } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const display = Libre_Franklin({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-franklin",
  display: "swap",
});

const text = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PLAN / 01 — A Real Estate Studio",
  description:
    "PLAN / 01 is a real estate studio working across fourteen addresses. Measured floor plates, retained structures, and homes with an average area of 112 square metres, all delivered in 2026.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
