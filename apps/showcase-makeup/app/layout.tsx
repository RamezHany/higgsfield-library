import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "PIGMENT — Colour System",
  description:
    "PIGMENT is a colour system of 24 shades, 6 formulas and 02 finishes, packed in refillable compacts. Made in small runs, numbered and named.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
