import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "STEM / 05 — Flowers, cut to order",
  description:
    "STEM / 05 is a Portland floral studio building five arrangements a day from twelve local growers, with same-day delivery before 11:00.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
