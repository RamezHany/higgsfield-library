import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Space_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import "@higgsfield/motion/styles.css";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const text = Manrope({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Higgsfield Motion",
  description: "Scroll-native motion primitives for the modern web.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>
        <SiteHeader />
        {children}
        <footer className="site-footer">
          <div className="site-footer__inner">
            <div className="site-footer__identity">
              <span className="site-footer__mark">Higgsfield Motion / v0.1.0</span>
              <a href="https://ramezhany.github.io/higgsfield-library/" target="_blank" rel="noreferrer">
                BACK TO THE MOTION INDEX ↗
              </a>
            </div>
            <nav className="site-footer__links" aria-label="Credits and source">
              <a href="https://github.com/RamezHany/higgsfield-library" target="_blank" rel="noreferrer">GITHUB ↗</a>
              <a href="https://github.com/sponsors/RamezHany" target="_blank" rel="noreferrer">SPONSOR ↗</a>
              <a href="https://github.com/RamezHany" target="_blank" rel="noreferrer">AUTHOR ↗</a>
              <a href="https://github.com/RamezHany/higgsfield-library#readme" target="_blank" rel="noreferrer" title="All code and vector art here are original; no third-party attribution is required.">
                ATTRIBUTION ↗
              </a>
            </nav>
            <p className="site-footer__note">
              Original code, copy and vector art. No borrowed images, icons or components — no third-party attribution required.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
