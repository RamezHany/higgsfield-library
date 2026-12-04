import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FIELD / 12 — Carry less. Stay out.",
  description:
    "FIELD / 12 is a twelve-piece outdoor kit built around a 40 L pack, a three-season rating, and a repair programme that keeps gear in use.",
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
