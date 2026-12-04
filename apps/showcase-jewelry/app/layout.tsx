import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "AUREL — Made-to-order jewellery studio",
  description:
    "AUREL makes made-to-order rings in recycled gold with traced stones. A 0.82ct solitaire setting, drawn in 48 hours and finished on day 14.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
