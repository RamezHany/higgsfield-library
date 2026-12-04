import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMALL / 01 — The first year in one size system",
  description:
    "SMALL / 01 makes organic cotton layette in a three-stage size system covering 0 to 24 months. Grown without synthetic pesticides, sewn to be handed on.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
