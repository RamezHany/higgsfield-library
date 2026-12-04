import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FREQUENCY 07 — 19 July 2026",
  description:
    "FREQUENCY 07: eighteen acts across three stages, 18:00 to 04:00, at Maasvlakte Pier 3 in Rotterdam. See the stage lineup and full set times.",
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
