import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "GRID / 08 — Independent Design Studio",
  description:
    "GRID / 08 is an independent design studio in Copenhagen. Eight people, four disciplines, one twelve-week engagement at a time.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
