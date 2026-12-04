import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CRUMB / 06 — Six loaves, every morning",
  description:
    "CRUMB / 06 bakes six loaves a day from a 24-hour starter. First bake at 06:30. Sold at the counter until they are gone.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
