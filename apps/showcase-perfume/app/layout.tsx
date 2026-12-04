import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOIR / 07 — Perfume House",
  description:
    "Noir / 07 compounds perfume in batches of 200. Bergamot, iris and cedar at 22% concentration, filled by hand in 50 ml flacons.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
