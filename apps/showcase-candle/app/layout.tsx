import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono, Libre_Baskerville } from "next/font/google";
import type { ReactNode } from "react";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const display = Libre_Baskerville({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-libre",
  display: "swap",
});

const text = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WICK / 06 — Candle Studio",
  description:
    "Wick / 06 pours six soy blend scents by hand in small batches. Cotton wicks, a ten-day cure, and a measured 45-hour burn.",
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
