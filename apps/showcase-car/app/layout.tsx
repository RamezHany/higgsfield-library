import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "VOLT / 01 — Silence has teeth",
  description:
    "VOLT / 01 is a dual-motor electric grand tourer: 480 hp, 620 km of range, 0–100 in 3.4 seconds, and 10–80% charging in 18 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
