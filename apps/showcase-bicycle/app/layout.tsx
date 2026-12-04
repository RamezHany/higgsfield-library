import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "SPOKE — Less bike. More road.",
  description:
    "SPOKE makes one bicycle: 6061 aluminium, 11 kg, 22 speeds and 2026 geometry. One specification, built for the long way round.",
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
