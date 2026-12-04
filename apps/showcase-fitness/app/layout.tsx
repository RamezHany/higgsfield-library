import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "REP / 01 — Forty-five minutes, every rep",
  description:
    "REP / 01 is a training gym in Brooklyn: 45-minute sessions, eight stations, six coaches on the floor, and doors open at 07:00. No machines, no mirrors, no filler.",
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
