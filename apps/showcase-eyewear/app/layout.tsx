import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FRAME / 02 — Eyewear made around the eye",
  description:
    "FRAME / 02 is a two-piece acetate frame cut from 9 mm block, ground to 42 mm lenses, and finished at 22 grams. Collection 02, made in runs of 600.",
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
