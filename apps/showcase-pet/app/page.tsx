import { Hero } from "./components/hero";
import { LeashScene } from "./components/leash-scrub";
import { Chapters } from "./components/chapters";
import { Plates } from "./components/plates";
import { Details } from "./components/details";

export default function Page() {
  return (
    <main>
      <Hero />
      <LeashScene />
      <Chapters />
      <Plates />
      <Details />
      <footer className="footer">
        <div className="wrap footer__inner">
          <span className="wordmark">
            PAW <span className="wordmark__slash">/</span> 03
          </span>
          <span>Walk · Feed · Rest</span>
          <span>© 2026 PAW Supply Co.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
