import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "NIB / 01 — A fountain pen built around balance",
  description:
    "NIB / 01 is a numbered fountain pen with a 14k gold nib, a cast-acrylic body, and an ebonite feed tuned for an even line.",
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
