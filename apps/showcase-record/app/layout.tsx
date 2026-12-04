import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SIDE A — Eighteen records, one speed",
  description:
    "SIDE A is an independent record label in Chicago. Eighteen releases, all cut at 33⅓ rpm, pressed in runs of 500 at Lakeshore Press and sleeved by hand.",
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
