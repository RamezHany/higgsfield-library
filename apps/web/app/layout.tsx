import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import "@higgsfield/motion/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Higgsfield Motion",
  description: "Scroll-native motion primitives for the modern web.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="site-footer__inner">
            <span>Higgsfield Motion / v0.1.0</span>
            <span>Built from techniques, not copied code</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
