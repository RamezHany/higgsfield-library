import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LOCK / 02 — Monitoring and response",
  description:
    "LOCK / 02 runs 24/7 monitoring and on-site response across 140 countries. Two standing teams, ninety seconds to triage, one named owner for every alert.",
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
