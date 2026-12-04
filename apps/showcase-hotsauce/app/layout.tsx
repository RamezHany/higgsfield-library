import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "HEAT / 8 — Eight blends, fourteen days in the jar",
  description:
    "HEAT / 8 makes eight small-batch hot sauces. Fourteen-day ferment, lab-measured Scoville ratings, no extracts.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
