import type { Metadata } from "next";
import { Archivo_Black, Barlow, Space_Mono } from "next/font/google";
import type { ReactNode } from "react";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const display = Archivo_Black({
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
  title: "TEMPO — Six thirty, every time",
  description:
    "TEMPO is a London running club with three groups, 06:30 starts, a 12-week plan, and 400 members. Meet at the east gate, run the route, come back next week.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
