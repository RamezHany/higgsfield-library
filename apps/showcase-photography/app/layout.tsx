import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "STILL / HERE — Photography Portfolio",
  description:
    "STILL / HERE is a photography portfolio of twenty-four prints in three series: LOW TIDE, NORTH WINDOW and NIGHT TRANSIT. Each print is an edition of twelve plus two artist proofs.",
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
