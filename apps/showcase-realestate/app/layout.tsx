import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "PLAN / 01 — A Real Estate Studio",
  description:
    "PLAN / 01 is a real estate studio working across fourteen addresses. Measured floor plates, retained structures, and homes with an average area of 112 square metres, all delivered in 2026.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
