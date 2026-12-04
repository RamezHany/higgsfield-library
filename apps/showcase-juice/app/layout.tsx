import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "PULP / 3 — Cold-pressed juice, three blends",
  description:
    "PULP / 3 presses three blends from 100% fruit and roots in small batches. Cold-pressed, bottled within the hour, and kept for 48 hours.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
