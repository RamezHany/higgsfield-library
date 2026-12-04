import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SKIN / 04 — Skincare Lab",
  description:
    "Skin / 04 is a three-step routine built around 10% niacinamide, 5% panthenol and a pH of 5.2. Thirty days per supply.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
