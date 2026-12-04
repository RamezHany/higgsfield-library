import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAW / 03 — Equipment for the everyday animal",
  description:
    "PAW / 03 makes three collections of walk, feed, and rest equipment in 42 sizes. The 2026 line has washable covers and a two-day dispatch.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
