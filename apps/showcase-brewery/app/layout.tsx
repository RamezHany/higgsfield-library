import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "YEAST / 4 — Craft Brewery",
  description:
    "A craft brewery with 4 core beers, an 18h ferment, 24 tanks and a taproom that opens at 16:00. Mash, boil, ferment, pour.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
