import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Mono, Newsreader, Source_Sans_3 } from "next/font/google";
import "@motion-commons/motion/styles.css";
import "./globals.css";

/* LEDGER: Newsreader for figures, Source Sans for body, Plex Mono for the books. */
const display = Newsreader({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-newsreader",
  display: "swap",
});

const text = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LEDGER — Business finance, on the record",
  description:
    "LEDGER brings bank feeds, invoices, and receipts into one record, sorts them, and closes the month in three working days with a bank-grade export.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
