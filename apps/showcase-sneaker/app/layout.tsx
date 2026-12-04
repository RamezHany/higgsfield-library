import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "GROUNDWORK — GW/01 Field Runner",
  description:
    "GROUNDWORK builds the GW/01 Field Runner in runs of 300: 68% recycled ripstop upper, 42-lug outsole, 268 g. Release 03 lands 14 November 2026.",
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
