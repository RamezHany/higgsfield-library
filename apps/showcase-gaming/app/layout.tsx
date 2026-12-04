import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "PIXEL / FORGE — Independent Game Studio",
  description:
    "PIXEL / FORGE is a twelve-person studio building HOLLOW SIGNAL for a 2026 release on its own FORGE/1 engine. Three titles, one in-house engine, no publisher.",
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
