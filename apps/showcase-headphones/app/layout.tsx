import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "AURAL / 9 — Headphones built around quiet",
  description:
    "AURAL / 9 is a closed-back headphone with a 9 mm driver, 40 hours of battery, a 250 g frame, and active noise cancellation measured at -32 dB.",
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
