import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CLAY / 09 — Ceramics Studio",
  description:
    "Clay / 09 throws nine stoneware forms on the wheel in small batches. Each firing takes two weeks from loading to the cooled shelf.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
