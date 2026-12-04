import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "STEEP / 12 — A tea house in Edinburgh",
  description:
    "STEEP / 12 keeps twelve single-estate tea blends. Water at 80°C, three minutes on the leaf, and the garden printed on every tin.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
