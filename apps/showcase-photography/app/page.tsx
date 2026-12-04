import {
  ImageReveal,
  Parallax,
  Reveal,
  TextReveal,
} from "@higgsfield/motion";
import { SeriesWalk } from "./components/series-walk";
import { GalleryRail } from "./components/gallery-rail";

export default function Page() {
  return (
    <main className="site">
      <div className="shell">
        <header className="masthead">
          <a className="masthead__brand" href="#top" aria-label="STILL / HERE home">
            STILL<span> / </span>HERE
          </a>
          <div className="masthead__meta">
            <span className="eyebrow">Portfolio / Vol. 03</span>
            <span className="eyebrow">Lisbon · Copenhagen</span>
          </div>
        </header>
      </div>

      <section className="hero shell" id="top">
        <div className="hero__top">
          <span className="eyebrow">Silver gelatin / 2024—2026</span>
          <span className="eyebrow">24 prints / 3 series</span>
        </div>

        <TextReveal
          as="h1"
          className="hero__title"
          text="A PLACE, HELD STILL."
          split="words"
          mode="inView"
          stagger={75}
          duration={820}
        />

        <div className="hero__foot">
          <p className="hero__lead">
            Twenty-four prints made across two years: salt flats at first
            light, rooms measured by winter light, and the last buses in two
            cities. Every print is an edition of twelve, plus two artist
            proofs. Numbered and packed by hand.
          </p>
          <a className="button" href="#series">
            See the series <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero__cue">
          <span>Scroll to view the work</span>
          <span className="hero__cue-line" aria-hidden="true" />
        </div>
      </section>

      <div className="band shell">
        <span>24 PRINTS / 3 SERIES</span>
        <span>EDITION OF 12 + 2 AP</span>
        <span>HAND PRINTED / NUMBERED</span>
        <span>2024—2026</span>
      </div>

      <SeriesWalk />

      <section className="gallery" id="prints">
        <div className="shell">
          <div className="section-head section-head--split">
            <div>
              <span className="eyebrow">02 / The prints</span>
              <Reveal as="h2" className="section-title" variant="up" duration={800}>
                The frame is the evidence.
              </Reveal>
            </div>
            <p className="section-head__note">
              Nothing is composited. Eight frames per series, developed and
              printed in batches of four, with the border left visible so the
              edge of the negative stays part of the work.
            </p>
          </div>

          <GalleryRail />

          <div className="gallery__plates">
            <Parallax className="gallery__ghost" distance={140} axis="y" reverse>
              <span aria-hidden="true">HERE</span>
            </Parallax>

            <div className="print-grid">
              <ImageReveal
                className="print-wrap print-wrap--wide"
                direction="up"
                duration={900}
              >
                <article className="print print--tide">
                  <div className="print__field print__field--tide" aria-hidden="true">
                    {Array.from({ length: 6 }, (_, i) => (
                      <span key={i} />
                    ))}
                  </div>
                  <div className="print__caption">
                    <span className="print__index">PLATE 01</span>
                    <span className="print__title">LOW TIDE / CASCAIS</span>
                    <span className="print__meta">06:14 · 2024 · 40 × 50 CM</span>
                  </div>
                </article>
              </ImageReveal>

              <ImageReveal
                className="print-wrap"
                direction="right"
                delay={120}
                duration={900}
              >
                <article className="print print--window">
                  <div className="print__field print__field--window" aria-hidden="true">
                    {Array.from({ length: 8 }, (_, i) => (
                      <span key={i} />
                    ))}
                  </div>
                  <div className="print__caption">
                    <span className="print__index">PLATE 02</span>
                    <span className="print__title">NORTH WINDOW / COPENHAGEN</span>
                    <span className="print__meta">09:02 · 2025 · 60 × 75 CM</span>
                  </div>
                </article>
              </ImageReveal>

              <ImageReveal
                className="print-wrap"
                direction="left"
                delay={160}
                duration={900}
              >
                <article className="print print--transit">
                  <div className="print__field print__field--transit" aria-hidden="true">
                    {Array.from({ length: 16 }, (_, i) => (
                      <span key={i} />
                    ))}
                  </div>
                  <div className="print__caption">
                    <span className="print__index">PLATE 03</span>
                    <span className="print__title">NIGHT TRANSIT / LISBON</span>
                    <span className="print__meta">23:58 · 2026 · 40 × 50 CM</span>
                  </div>
                </article>
              </ImageReveal>

              <ImageReveal
                className="print-wrap print-wrap--wide"
                direction="up"
                delay={100}
                duration={900}
              >
                <article className="print print--last">
                  <div className="print__field print__field--last" aria-hidden="true">
                    {Array.from({ length: 10 }, (_, i) => (
                      <span key={i} />
                    ))}
                  </div>
                  <div className="print__caption">
                    <span className="print__index">PLATE 04</span>
                    <span className="print__title">NIGHT TRANSIT / BERLIN</span>
                    <span className="print__meta">01:15 · 2026 · 40 × 50 CM</span>
                  </div>
                </article>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="close" id="editions">
        <div className="shell">
          <div className="section-head section-head--split">
            <div>
              <span className="eyebrow">03 / Editions</span>
              <Reveal as="h2" className="section-title" variant="up">
                Made in small numbers.
              </Reveal>
            </div>
            <p className="section-head__note">
              Each sheet is printed, signed and numbered in the studio where
              the work was made. Nothing is printed to order in bulk.
            </p>
          </div>

          <table className="specs">
            <tbody>
              <tr>
                <th scope="row">Collection</th>
                <td>
                  24 prints: LOW TIDE 8, NORTH WINDOW 8, NIGHT TRANSIT 8.
                </td>
              </tr>
              <tr>
                <th scope="row">Edition</th>
                <td>
                  12 prints per image, plus 2 artist proofs. Signed and numbered
                  on the verso; certificate included.
                </td>
              </tr>
              <tr>
                <th scope="row">Material</th>
                <td>
                  308 gsm natural-white cotton rag, pigment inks, printed in
                  batches of four. 40 × 50 cm; NORTH WINDOW at 60 × 75 cm.
                </td>
              </tr>
              <tr>
                <th scope="row">Studios</th>
                <td>
                  Lisbon, Rua da Boavista 118 · Copenhagen, Refshalevej 163A.
                  Viewings by appointment, Thursday to Saturday.
                </td>
              </tr>
              <tr>
                <th scope="row">Commissions</th>
                <td>
                  Four slots open for Q1 2027: interiors and coastal work,
                  printed at 40 × 50 cm or larger.
                </td>
              </tr>
            </tbody>
          </table>

          <div className="close__foot">
            <a
              className="button button--accent"
              href="mailto:editions@stillhere.photo?subject=Edition%20list%20request"
            >
              Request the edition list <span aria-hidden="true">↗</span>
            </a>
            <span className="eyebrow">STILL / HERE — VOL. 03 / 2026</span>
          </div>
        </div>
      </section>

      <footer className="site-footer shell">
        <span>STILL / HERE · Lisbon · Copenhagen</span>
        <span>Made to be looked at slowly.</span>
      </footer>
    </main>
  );
}
