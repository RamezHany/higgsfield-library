import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand" aria-label="Higgsfield Motion home">
          <span className="brand__mark">HF</span>
          <span className="brand__name">MOTION LIBRARY</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <Link href="/">Showcase</Link>
          <Link href="/docs">Docs</Link>
          <a href="https://github.com/RamezHany/higgsfield-library" target="_blank" rel="noreferrer">
            Source
          </a>
        </nav>
        <span className="site-header__version">v0.1.0</span>
      </div>
    </header>
  );
}
