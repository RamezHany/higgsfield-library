import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CARRY / 04 — Everything, in its place",
  description:
    "CARRY / 04 is a 22-litre backpack in 1680D ballistic weave with an 18-litre laptop sleeve and four carry modes. Built for the long way, down to the last seam.",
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
