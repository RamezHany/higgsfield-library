import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Archivo_Black, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* Industrial studio: condensed black display, Plex text/mono, copper on slate. */
const display = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const text = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-text",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PIXEL / FORGE — Independent Game Studio",
  description:
    "PIXEL / FORGE is a twelve-person studio building HOLLOW SIGNAL for a 2026 release on its own FORGE/1 engine. Three titles, one in-house engine, no publisher.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
