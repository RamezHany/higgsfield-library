import { Reveal, TextReveal } from "@higgsfield/motion";
import { RepCounter } from "./components/rep-counter";
import { SetSequence } from "./components/set-sequence";
import { FloorPlates } from "./components/floor-plates";

export default function Page() {
  return (
    <main className="site">
      <div className="shell">
        <header className="masthead">
          <a className="masthead__brand" href="#top" aria-label="REP / 01 home">
            REP<span className="masthead__slash"> / </span>01
          </a>
          <div className="masthead__meta">
            <span className="eyebrow">Brooklyn, NY · Est. 2021</span>
            <span className="eyebrow">Doors 07:00, seven days</span>
          </div>
        </header>
      </div>

      <section className="hero shell" id="top">
        <div className="hero__top">
          <span className="eyebrow">Strength room / One session length</span>
          <span className="eyebrow">45 min · 8 stations · 6 coaches</span>
        </div>

        <TextReveal
          as="h1"
          className="hero__title"
          text="FORTY-FIVE MINUTES. NOTHING WASTED."
          split="words"
          mode="inView"
          stagger={85}
          duration={800}
        />

        <div className="hero__foot">
          <p className="hero__lead">
            REP / 01 is a strength room in Brooklyn. One session length, eight
            stations, six coaches on the floor. Doors open at 07:00 and the last
            slot starts at 19:30. No machines, no mirrors, no filler.
          </p>
          <div className="hero__actions">
            <a className="button" href="#reps">
              Walk the floor <span aria-hidden="true">↓</span>
            </a>
            <a
              className="text-link"
              href="mailto:desk@repzero.one?subject=REP%2F01%2007%3A00%20session"
            >
              Book 07:00 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="hero__cue">
          <span>Scroll / count the work</span>
          <span className="hero__cue-line" aria-hidden="true" />
        </div>
      </section>

      <div className="ticker shell" aria-label="Gym facts">
        <span>45 MIN</span>
        <span>8 STATIONS</span>
        <span>6 COACHES</span>
        <span>07:00 DOORS</span>
      </div>

      <RepCounter />
      <SetSequence />
      <FloorPlates />

      <section className="details shell" id="details">
        <div className="details__head">
          <div>
            <span className="eyebrow">05 / particulars</span>
            <Reveal as="h2" className="section-title" variant="up">
              Show up at seven.
            </Reveal>
          </div>
          <p className="details__note">
            Twelve people per session, one coach for every two. The room opens
            forty-five minutes at a time; the rest of the day is for recovery
            and the next set of numbers.
          </p>
        </div>

        <table className="details__table">
          <tbody>
            <tr>
              <th scope="row">Session</th>
              <td>45 minutes, start to finish</td>
            </tr>
            <tr>
              <th scope="row">Stations</th>
              <td>
                8 — sled, barbell, kettlebell, rower, rim, box, carry, finisher
              </td>
            </tr>
            <tr>
              <th scope="row">Coaches</th>
              <td>6 on the floor for every session</td>
            </tr>
            <tr>
              <th scope="row">Opening</th>
              <td>07:00 daily · last slot 19:30 · 12 members per slot</td>
            </tr>
            <tr>
              <th scope="row">Address</th>
              <td>74 Kent Avenue, Brooklyn, NY 11249</td>
            </tr>
          </tbody>
        </table>

        <div className="details__foot">
          <a
            className="button button--accent"
            href="mailto:desk@repzero.one?subject=REP%2F01%20session"
          >
            Reserve a session <span aria-hidden="true">↗</span>
          </a>
          <span className="eyebrow">Brooklyn · 07:00 · 45 minutes</span>
        </div>
      </section>

      <footer className="site-footer shell">
        <span>REP / 01 · Brooklyn, NY</span>
        <span>Do the work.</span>
      </footer>
    </main>
  );
}
