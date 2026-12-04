import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "TABLE / NINE — A Nine Course Tasting Room",
  description:
    "TABLE / NINE is a forty-two seat tasting room with two seatings nightly at 19:00 and 21:30. Nine courses, one room, and a seasonal menu rewritten every Tuesday.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
