import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FIELDWORK — Brand systems in motion",
  description:
    "FIELDWORK is a six-studio brand practice building identity systems, launch campaigns, and motion rules for twelve markets.",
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
