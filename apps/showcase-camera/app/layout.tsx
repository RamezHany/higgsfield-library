import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LENS / 35 — A camera built around light",
  description:
    "LENS / 35 is a 35 mm camera with a 24 MP sensor, five matched primes, an eight-blade aperture, and a 620 g magnesium body.",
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
