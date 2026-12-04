import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROOM / 07 — Interior studio, seven rooms a year",
  description:
    "ROOM / 07 is an interior studio delivering 07 rooms a year, each shaped in a 4-week concept, built with local makers, and published in the 2026 portfolio.",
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
