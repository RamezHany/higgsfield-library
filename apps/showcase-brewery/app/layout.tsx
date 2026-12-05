import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Barlow, Libre_Baskerville } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

const sans = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YEAST / 4 — Craft Brewery",
  description:
    "A craft brewery with 4 core beers, an 18h ferment, 24 tanks and a taproom that opens at 16:00. Mash, boil, ferment, pour.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
