import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "CURB — Skateboards built for the ledge",
  description:
    "CURB is a skateboard brand making 7-ply maple decks with 52 mm wheels and a team of six riders. Built for ledges, stairs, and bowls.",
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
