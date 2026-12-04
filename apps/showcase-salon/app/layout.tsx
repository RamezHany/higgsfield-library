import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CUT / 11 — Hair Salon",
  description:
    "CUT / 11 is a salon with 11 stylists, a 45min cut, 06 days a week and walk-in Saturdays. One standard, eleven hands.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
