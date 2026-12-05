import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Source_Sans_3, IBM_Plex_Mono } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const text = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CRUMB / 06 — Six loaves, every morning",
  description:
    "CRUMB / 06 bakes six loaves a day from a 24-hour starter. First bake at 06:30. Sold at the counter until they are gone.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
