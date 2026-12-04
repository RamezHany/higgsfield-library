import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "PACK OF TEN — Ten sheets. No repeats.",
  description:
    "Ten A6 sticker sheets per pack. Waterproof vinyl, matte laminate, drawn characters, screened and packed in Leeds.",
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
