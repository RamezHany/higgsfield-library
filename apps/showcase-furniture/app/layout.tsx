import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "JOIN / 03 — Solid ash furniture, joined by hand",
  description:
    "JOIN / 03 is a Bristol furniture maker. Collection 03 is cut from solid ash and held together with mortise-and-tenon joints, made to order with a six-week lead time.",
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
