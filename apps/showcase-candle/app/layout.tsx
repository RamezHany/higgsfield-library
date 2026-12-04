import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "WICK / 06 — Candle Studio",
  description:
    "Wick / 06 pours six soy blend scents by hand in small batches. Cotton wicks, a ten-day cure, and a measured 45-hour burn.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
