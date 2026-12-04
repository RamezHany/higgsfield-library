import type { Metadata } from "next";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "HABITAT — A home that knows the hour",
  description:
    "HABITAT runs twelve devices, three scenes, and local control on a 2.4 GHz Thread mesh. Scenes run in the home, without an account or a cloud.",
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
