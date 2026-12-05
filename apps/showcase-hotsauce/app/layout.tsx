import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Anton, Archivo, Space_Mono } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HEAT / 8 — Eight blends, fourteen days in the jar",
  description:
    "HEAT / 8 makes eight small-batch hot sauces. Fourteen-day ferment, lab-measured Scoville ratings, no extracts.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${archivo.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
