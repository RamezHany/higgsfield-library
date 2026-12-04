import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "DISTIL / 03 — Distillery",
  description:
    "A distillery with 03 expressions, an 8-year cask, a 120L still and bottles at 46% ABV. No dilution, no filtration, no shortcuts.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
