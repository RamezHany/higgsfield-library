import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROUTE / 01 — One freight network, fourteen hubs",
  description:
    "ROUTE / 01 runs 01 network across 14 hubs with 98% on-time delivery and 24h tracking. Linehaul, cross-dock, and last mile on a single published schedule.",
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
