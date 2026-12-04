import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NORTH / SOUTH — Twelve trips, eight seats",
  description:
    "NORTH / SOUTH runs twelve small-group trips a year with no more than eight people. Routes, dates, and group sizes for 2026 are published in full.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
