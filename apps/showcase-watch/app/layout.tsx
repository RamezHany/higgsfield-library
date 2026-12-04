import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "MERIDIAN / 01 — Time, made visible",
  description:
    "MERIDIAN / 01 is a 39mm automatic with a 72-hour reserve, a 28,800 vph escapement and a 100m case. Assembled in numbered runs of 250.",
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
