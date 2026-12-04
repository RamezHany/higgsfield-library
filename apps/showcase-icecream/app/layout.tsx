import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "COLD / 5 — Five flavours, churned twice daily",
  description:
    "COLD / 5 churns five flavours at four per cent butterfat. Made twice a day, sold from three neighbourhood shops.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
