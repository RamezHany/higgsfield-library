import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Barlow, Bebas_Neue, Space_Mono } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const display = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const text = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
  title: "GROUNDWORK — GW/01 Field Runner",
  description:
    "GROUNDWORK builds the GW/01 Field Runner in runs of 300: 68% recycled ripstop upper, 42-lug outsole, 268 g. Release 03 lands 14 November 2026.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
