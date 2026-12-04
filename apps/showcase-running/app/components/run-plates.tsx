import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

const blockHeights = [42, 50, 46, 58, 66, 62, 78, 84, 80, 52, 44, 36];

function KitArt() {
  return (
    <div className="kit" aria-hidden="true">
      <span className="kit__strap kit__strap--left" />
      <span className="kit__strap kit__strap--right" />
      <div className="kit__body">
        <span className="kit__bib">400</span>
      </div>
      <div className="kit__hem" />
    </div>
  );
}

function MapArt() {
  return (
    <div className="streetmap" aria-hidden="true">
      {Array.from({ length: 25 }, (_, index) => (
        <span
          key={index}
          className={[2, 7, 8, 13, 18, 19].includes(index) ? "is-route" : undefined}
        />
      ))}
      <div className="streetmap__pin" />
    </div>
  );
}

function PlanArt() {
  return (
    <div className="plan" aria-hidden="true">
      {blockHeights.map((height, index) => (
        <div className="plan__bar" key={index}>
          <span
            className={index >= 6 && index <= 8 ? "is-peak" : undefined}
            style={{ height: `${height}%` }}
          />
        </div>
      ))}
      <div className="plan__blocks">
        <span>01</span>
        <span>02</span>
        <span>03</span>
        <span>04</span>
      </div>
    </div>
  );
}

export function RunPlates() {
  return (
    <section className="plates" id="plan">
      <div className="shell">
        <div className="plates__head">
          <span className="eyebrow">04 / What you bring</span>
          <Reveal as="h2" className="section-title" variant="up">
            Bring shoes.
          </Reveal>
          <p>
            The rest is already arranged: three groups, a marked route, a lead
            who waits at every turn, and a plan that starts again every twelve
            weeks.
          </p>
        </div>

        <div className="plates__stage">
          <Parallax className="plates__ghost" distance={190} axis="y" reverse>
            <span aria-hidden="true">12</span>
          </Parallax>

          <div className="plates__grid">
            <ImageReveal className="plates__wrap" direction="up" duration={900}>
              <article className="plate">
                <span className="plate__cat">KIT / ONE BIB</span>
                <KitArt />
                <div className="plate__text">
                  <span className="plate__title">A number, not a list.</span>
                  <span className="plate__sub">
                    Singlet, shorts, shoes. The bib says 400.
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
                <span className="plate__cat">MAP / TWO TURNS</span>
                <MapArt />
                <div className="plate__text">
                  <span className="plate__title">Two turns and a straight.</span>
                  <span className="plate__sub">
                    Park path, canal towpath, Hampton Wick straight.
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
                <span className="plate__cat">PLAN / TWELVE WEEKS</span>
                <PlanArt />
                <div className="plate__text">
                  <span className="plate__title">Four blocks of three.</span>
                  <span className="plate__sub">
                    Base, hills, threshold, taper. Then again.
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
