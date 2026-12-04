import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "TEMPO — Six thirty, every time",
  description:
    "TEMPO is a London running club with three groups, 06:30 starts, a 12-week plan, and 400 members. Meet at the east gate, run the route, come back next week.",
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
