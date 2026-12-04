import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LEDGER — Business finance, on the record",
  description:
    "LEDGER brings bank feeds, invoices, and receipts into one record, sorts them, and closes the month in three working days with a bank-grade export.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
