import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

const coachInitials = ["MO", "JR", "TB", "LF", "AM", "DP"];

export function FloorPlates() {
  return (
    <section className="floor" id="room">
      <div className="shell">
        <div className="floor__head">
          <span className="eyebrow">04 / The room</span>
          <Reveal as="h2" className="section-title" variant="up">
            A room with eight jobs.
          </Reveal>
          <p>
            Twelve people, six coaches, one clock. The floor is marked in eight
            bays; each bay has one job and one weight. Nothing is parked in the
            middle of the room.
          </p>
        </div>

        <div className="floor__stage">
          <Parallax className="floor__ghost" distance={200} axis="y" reverse>
            <span aria-hidden="true">01</span>
          </Parallax>

          <div className="floor__grid">
            <ImageReveal className="floor__wrap" direction="up" duration={900}>
              <article className="floor-plate floor-plate--map">
                <span className="floor-plate__cat">PLAN / 08 BAYS</span>
                <div className="station-map" aria-hidden="true">
                  {Array.from({ length: 8 }, (_, index) => (
                    <span
                      key={index}
                      className={index === 3 ? "is-accent" : ""}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  ))}
                </div>
                <div className="floor-plate__text">
                  <span className="floor-plate__title">The floor</span>
                  <span className="floor-plate__sub">One pass, clockwise</span>
                </div>
              </article>
            </ImageReveal>

            <ImageReveal
              className="floor__wrap"
              direction="right"
              delay={120}
              duration={900}
            >
              <article className="floor-plate floor-plate--crew">
                <span className="floor-plate__cat">STAFF / 06 COACHES</span>
                <div className="crew-grid" aria-hidden="true">
                  {coachInitials.map((initials) => (
                    <span key={initials}>{initials}</span>
                  ))}
                </div>
                <div className="floor-plate__text">
                  <span className="floor-plate__title">The crew</span>
                  <span className="floor-plate__sub">One coach per two people</span>
                </div>
              </article>
            </ImageReveal>

            <ImageReveal
              className="floor__wrap"
              direction="up"
              delay={240}
              duration={900}
            >
              <article className="floor-plate floor-plate--clock">
                <span className="floor-plate__cat">LENGTH / 45 MINUTES</span>
                <div className="clock-mark" aria-hidden="true">
                  <span>45</span>
                  <i />
                </div>
                <div className="floor-plate__text">
                  <span className="floor-plate__title">The clock</span>
                  <span className="floor-plate__sub">No extensions</span>
                </div>
              </article>
            </ImageReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
