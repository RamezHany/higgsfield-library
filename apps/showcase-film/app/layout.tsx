import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "FRAME / 24 — Film studio",
  description:
    "FRAME / 24 is a film studio with twelve crews across documentary, narrative and branded work. 24 fps, three formats, and a 2026 slate built to hold up.",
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
