import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SLOW BURN — Single-Origin Coffee Roaster",
  description:
    "SLOW BURN buys single-origin lots, roasts in 12 kg batches, and publishes the roast profile and brew guide for every bag.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
