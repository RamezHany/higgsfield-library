import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Fraunces, Space_Mono } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = DM_Sans({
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
  title: "STEEP / 12 — A tea house in Edinburgh",
  description:
    "STEEP / 12 keeps twelve single-estate tea blends. Water at 80°C, three minutes on the leaf, and the garden printed on every tin.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
