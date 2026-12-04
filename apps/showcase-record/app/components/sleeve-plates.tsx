import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

export function SleevePlates() {
  return (
    <section className="plates" id="sleeves">
      <div className="shell">
        <div className="plates__head">
          <span className="eyebrow">04 / Sleeves</span>
          <Reveal as="h2" className="section-title" variant="up">
            Marks for the crate.
          </Reveal>
          <p>
            Two-colour silkscreen on 300 g board, no photography and no borrowed
            type. One mark per release, printed large enough to find flat in a
            drawer of sleeves.
          </p>
        </div>

        <div className="plates__stage">
          <Parallax className="plates__ghost" distance={220} axis="y" reverse>
            <span aria-hidden="true">018</span>
          </Parallax>

          <div className="plates__grid">
            <ImageReveal
              className="plates__wrap"
              direction="up"
              duration={900}
            >
              <article className="plate plate--one">
                <span className="plate__cat">SA—018 / 2026</span>
                <div className="plate__art" aria-hidden="true">
                  <span className="plate__disc" />
                  <span className="plate__cut" />
                </div>
                <div className="plate__text">
                  <span className="plate__title">Half Light</span>
                  <span className="plate__artist">Noor &amp; The Shift</span>
                </div>
              </article>
            </ImageReveal>

            <ImageReveal
              className="plates__wrap"
              direction="right"
              delay={120}
              duration={900}
            >
              <article className="plate plate--two">
                <span className="plate__cat">SA—011 / 2025</span>
                <div className="plate__art" aria-hidden="true">
                  <span className="plate__num">011</span>
                  <span className="plate__rule" />
                </div>
                <div className="plate__text">
                  <span className="plate__title">Low Room</span>
                  <span className="plate__artist">Dusk Transit</span>
                </div>
              </article>
            </ImageReveal>

            <ImageReveal
              className="plates__wrap"
              direction="up"
              delay={240}
              duration={900}
            >
              <article className="plate plate--three">
                <span className="plate__cat">SA—015 / 2026</span>
                <div className="plate__art" aria-hidden="true">
                  <span className="plate__bars">
                    <i />
                    <i />
                    <i />
                  </span>
                </div>
                <div className="plate__text">
                  <span className="plate__title">Tape Hiss</span>
                  <span className="plate__artist">Velvet Static</span>
                </div>
              </article>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
