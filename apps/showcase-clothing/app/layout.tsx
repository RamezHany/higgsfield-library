import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORM & SEAM — Pattern first. Nothing wasted.",
  description:
    "Small-run garments cut, sewn and finished in Bristol. Graded patterns, traceable cloth, numbered pieces.",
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
