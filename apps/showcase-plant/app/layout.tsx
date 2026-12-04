import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEAF / 02 — Houseplants, potted by hand",
  description:
    "LEAF / 02 is a Bristol plant shop with two ranges, four local nurseries, care cards for every plant, and one delivery round every Tuesday.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
