import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "MARGIN — Independent booksellers, Glasgow",
  description:
    "MARGIN is an independent bookshop in Glasgow: 4,200 titles across three rooms, events twice a week, and open until 22:00.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
