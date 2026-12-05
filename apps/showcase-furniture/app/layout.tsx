import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, Fraunces, IBM_Plex_Mono } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* Workshop drawing style: soft serif display, quiet sans text, measured mono. */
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

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "JOIN / 03 — Solid ash furniture, joined by hand",
  description:
    "JOIN / 03 is a Bristol furniture maker. Collection 03 is cut from solid ash and held together with mortise-and-tenon joints, made to order with a six-week lead time.",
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
