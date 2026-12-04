import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CACAO / 70 — Single origin, nine days, twelve bars",
  description:
    "CACAO / 70 makes 70% single-origin chocolate from Huila, Colombia: nine days in the conche and twelve bars in every batch.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
