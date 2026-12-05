import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

function WeaveArt() {
  return (
    <div className="weave" aria-hidden="true">
      {Array.from({ length: 64 }, (_, index) => (
        <span
          key={index}
          className={
            (Math.floor(index / 8) + (index % 8)) % 2 === 0
              ? "is-dark"
              : "is-light"
          }
        />
      ))}
    </div>
  );
}

function RipstopArt() {
  return (
    <div className="ripstop" aria-hidden="true">
      {Array.from({ length: 36 }, (_, index) => (
        <span key={index} className={index === 21 ? "is-accent" : undefined} />
      ))}
    </div>
  );
}

function HardwareArt() {
  return (
    <div className="hardware" aria-hidden="true">
      <div className="hardware__strap" />
      <div className="hardware__buckle">
        <span className="hardware__bar" />
      </div>
      <div className="hardware__pull" />
      <div className="hardware__rivets">
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

export function MaterialPlates() {
  return (
    <section className="plates" id="material">
      <div className="shell">
        <div className="plates__head">
          <span className="eyebrow">04 / The materials</span>
          <Reveal as="h2" className="section-title" variant="up">
            Nothing decorative.
          </Reveal>
          <p>
            Every surface has a job. The shell resists abrasion, the lining
            stops a tear, and the hardware takes the load. If a panel does not
            do one of those things, it is not on the 04.
          </p>
        </div>

        <div className="plates__stage">
          <Parallax className="plates__ghost" distance={90} axis="y" reverse>
            <span aria-hidden="true">SPEC</span>
          </Parallax>

          <div className="plates__grid">
            <ImageReveal className="plates__wrap" direction="up" duration={900}>
              <article className="plate">
                <span className="plate__cat">SHELL / 1680 D</span>
                <WeaveArt />
                <div className="plate__text">
                  <span className="plate__title">Ballistic weave.</span>
                  <span className="plate__sub">
                    Woven tight, coated twice, rated to 1,200 mm.
                  </span>
                </div>
              </article>
            </ImageReveal>

            <ImageReveal
              className="plates__wrap"
              direction="right"
              delay={130}
              duration={900}
            >
              <article className="plate">
                <span className="plate__cat">LINING / RIPSTOP</span>
                <RipstopArt />
                <div className="plate__text">
                  <span className="plate__title">Tear stops here.</span>
                  <span className="plate__sub">
                    A 5 mm grid keeps a snag from becoming a rip.
                  </span>
                </div>
              </article>
            </ImageReveal>

            <ImageReveal
              className="plates__wrap"
              direction="up"
              delay={260}
              duration={900}
            >
              <article className="plate">
                <span className="plate__cat">HARDWARE / ALLOY</span>
                <HardwareArt />
                <div className="plate__text">
                  <span className="plate__title">Metal where it matters.</span>
                  <span className="plate__sub">
                    Six buckles, one zip, no plastic clips.
                  </span>
                </div>
              </article>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
