import {
  ImageReveal,
  Parallax,
  Reveal,
  TextReveal,
} from "@higgsfield/motion";
import { Turntable } from "./components/turntable";

export default function Page() {
  return (
    <main className="site">
      <div className="shell">
        <header className="masthead">
          <a className="masthead__brand" href="#top" aria-label="GROUNDWORK home">
            GROUND<span>WORK</span>
          </a>
          <div className="masthead__meta">
            <span className="eyebrow">GW/01 / Field Runner</span>
            <span className="eyebrow">Portland, OR · Est. 2016</span>
          </div>
        </header>
      </div>

      <section className="hero shell" id="top">
        <div className="hero__top">
          <span className="eyebrow">Release 03 / 14.11.2026</span>
          <span className="eyebrow">300 pairs / individually numbered</span>
        </div>

        <TextReveal
          as="h1"
          className="hero__title"
          text="BUILT FROM THE GROUND UP."
          split="words"
          mode="inView"
          stagger={70}
          duration={760}
        />

        <div className="hero__foot">
          <p className="hero__lead">
            The GW/01 Field Runner: a 68% recycled ripstop upper over a 42-lug
            outsole cut for wet pavement. 268 g in US 9. Made in one run of 300,
            with no restock.
          </p>
          <a className="button" href="#turntable">
            Inspect the silhouette <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="hero__cue">
          <span>Scroll to turn the shoe</span>
          <span className="hero__cue-line" aria-hidden="true" />
        </div>
      </section>

      <div className="band shell">
        <span>RIPSTOP / 68% RECYCLED</span>
        <span>42 LUGS / 4 MM</span>
        <span>268 G / US 9</span>
        <span>RUN OF 300</span>
      </div>

      <Turntable />

      <section className="story" id="material">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow">03 / Material</span>
            <Reveal as="h2" className="section-title" variant="up" duration={800}>
              No dead weight.
            </Reveal>
            <p className="section-head__note">
              The upper is cut from post-consumer ripstop and doubled at the toe
              where paving wears through. The outsole is one vulcanized block:
              42 lugs, 4 mm deep, placed where the foot loads. Nothing is there
              for decoration.
            </p>
          </div>

          <div className="story__plates">
            <Parallax className="story__ghost" distance={200} axis="y" reverse>
              <span aria-hidden="true">GW</span>
            </Parallax>

            <div className="plate-grid">
              <ImageReveal className="plate-wrap" direction="up" duration={900}>
                <article className="plate plate--upper">
                  <span className="plate__index">01 / Upper</span>
                  <span className="plate__glyph">R</span>
                  <div>
                    <p className="plate__spec">
                      68% post-consumer ripstop / bonded seams / doubled toe
                    </p>
                    <p className="plate__note">One pattern. Four panels. No lining foam.</p>
                  </div>
                </article>
              </ImageReveal>

              <ImageReveal
                className="plate-wrap"
                direction="right"
                delay={140}
                duration={900}
              >
                <article className="plate plate--outsole">
                  <span className="plate__index">02 / Outsole</span>
                  <div className="lugs" aria-hidden="true">
                    {Array.from({ length: 24 }, (_, i) => (
                      <span key={i} />
                    ))}
                  </div>
                  <div>
                    <p className="plate__spec">
                      42 lugs / 4 mm depth / vulcanized rubber
                    </p>
                    <p className="plate__note">Mapped to heel strike and forefoot push-off.</p>
                  </div>
                </article>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      <section className="close" id="drop">
        <div className="shell">
          <div className="section-head section-head--split">
            <div>
              <span className="eyebrow">04 / Release</span>
              <Reveal as="h2" className="section-title" variant="up">
                14 November. 10:00 PT.
              </Reveal>
            </div>
            <p className="section-head__note">
              Pairs 001–300 are numbered on the heel tab. Requests open 07
              November; unclaimed pairs move to the public list on 21 November.
            </p>
          </div>

          <table className="specs">
            <tbody>
              <tr>
                <th scope="row">Upper</th>
                <td>68% recycled ripstop, bonded seams, doubled toe</td>
              </tr>
              <tr>
                <th scope="row">Outsole</th>
                <td>42-lug vulcanized rubber, 4 mm depth</td>
              </tr>
              <tr>
                <th scope="row">Weight</th>
                <td>268 g / US 9</td>
              </tr>
              <tr>
                <th scope="row">Drop date</th>
                <td>14 November 2026, 10:00 PT — 300 pairs, no restock</td>
              </tr>
            </tbody>
          </table>

          <div className="close__foot">
            <a
              className="button button--accent"
              href="mailto:drops@groundwork.supply?subject=GW%2F01%20release"
            >
              Request a pair <span aria-hidden="true">↗</span>
            </a>
            <span className="eyebrow">GROUNDWORK / GW/01 / BATCH 03</span>
          </div>
        </div>
      </section>

      <footer className="site-footer shell">
        <span>GROUNDWORK · Portland, OR</span>
        <span>Built from the ground up.</span>
      </footer>
    </main>
  );
}
