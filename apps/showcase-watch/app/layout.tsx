import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo, IBM_Plex_Mono, Source_Serif_4 } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* Swiss-tooling display + editorial serif — loaded, not system Arial/Georgia. */
const display = Archivo({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-archivo",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-source-serif",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MERIDIAN / 01 — Time, made visible",
  description:
    "MERIDIAN / 01 is a 39mm automatic with a 72-hour reserve, a 28,800 vph escapement and a 100m case. Assembled in numbered runs of 250.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
