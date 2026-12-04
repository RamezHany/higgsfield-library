import { Reveal, TextReveal } from "@higgsfield/motion";
import { RoastCurve } from "./components/roast-curve";
import { LotPlates } from "./components/lot-plates";

const notes = [
  {
    number: "01",
    name: "Kieni",
    origin: "Nyeri, Kenya",
    detail: "SL28, SL34 · washed · 1,800 m",
    taste: "Blackcurrant, cane sugar, bergamot peel.",
    roast: "Light / drop 202°C",
  },
  {
    number: "02",
    name: "La Soledad",
    origin: "Huila, Colombia",
    detail: "Caturra · honey · 1,750 m",
    taste: "Red apple, panela, cacao nib.",
    roast: "Medium / drop 208°C",
  },
  {
    number: "03",
    name: "Guji Halo",
    origin: "Guji, Ethiopia",
    detail: "74110, 74112 · natural · 2,050 m",
    taste: "Blueberry, rose, dark honey.",
    roast: "Light / drop 199°C",
  },
];

export default function Page() {
  return (
    <main className="site">
      <section className="hero" id="top">
        <header className="hero__bar">
          <a className="mark" href="#top" aria-label="SLOW BURN, home">
            <span className="mark__glyph" aria-hidden="true" />
            <span>SLOW BURN</span>
          </a>
          <span className="hero__meta">Single origin / 12 kg batches</span>
          <span className="hero__meta">Portland · Since 2014</span>
        </header>

        <div className="hero__body">
          <h1 className="hero__title">
            <TextReveal as="span" className="hero__line" text="SLOW" split="chars" stagger={55} />
            <TextReveal as="span" className="hero__line" text="IS THE" split="chars" stagger={45} />
            <TextReveal
              as="span"
              className="hero__line hero__line--accent"
              text="POINT."
              split="chars"
              stagger={55}
            />
          </h1>

          <div className="hero__foot">
            <p className="hero__lead">
              We buy single lots, roast in 12 kg batches, and print the profile on every
              bag. A brew guide ships with the beans — ratios, water temperature, and all.
            </p>
            <a className="button" href="#lots">
              See current lots <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <div className="hero__cue">
          <span>Scroll / Bean → Roast → Brew</span>
          <span className="hero__cue-rule" aria-hidden="true" />
        </div>
      </section>

      <section className="intro" id="approach">
        <span className="eyebrow">01 / Approach</span>
        <div>
          <h2>One lot.<br />One profile.</h2>
          <p>
            Each coffee is bought on its own terms. We roast it once, write down the
            curve, and stop when the cup says stop — not when the clock does.
          </p>
        </div>
      </section>

      <section className="roast-section" id="roast">
        <header className="roast-section__head">
          <span className="eyebrow">02 / Roast Log</span>
          <h2>Heat, over time.</h2>
          <p>
            Scroll the curve: charge to drop in 11 minutes 30 seconds, on a 12 kg drum
            roaster.
          </p>
        </header>
        <RoastCurve />
      </section>

      <section className="lots" id="lots">
        <header className="lots__head">
          <span className="eyebrow">03 / Current Lots</span>
          <h2>Three bags.<br />Three answers.</h2>
          <p>
            Roasted to order, dated by hand. Every label carries the lot, the process,
            and the altitude it grew at.
          </p>
        </header>
        <LotPlates />
      </section>

      <section className="notes" id="notes">
        <div className="notes__head">
          <span className="eyebrow">04 / Tasting Notes</span>
          <h2>What's in the cup.</h2>
        </div>

        <ul className="notes__list">
          {notes.map((note) => (
            <Reveal as="li" className="note" key={note.number} variant="up">
              <span className="note__number">{note.number}</span>
              <span className="note__name">{note.name}</span>
              <span className="note__origin">{note.origin}</span>
              <span className="note__detail">{note.detail}</span>
              <span className="note__taste">{note.taste}</span>
              <span className="note__roast">{note.roast}</span>
            </Reveal>
          ))}
        </ul>

        <div className="data">
          <span>BATCH 12 KG</span>
          <span>DRUM ROASTER</span>
          <span>DEVELOPMENT 3:20—3:50</span>
          <span>REST 5 DAYS</span>
          <span>BREW 1:16 / 93°C</span>
        </div>

        <div className="endcap">
          <h2>Want the next roast before it sells out?</h2>
          <a className="button button--solid" href="mailto:beans@slowburn.example">
            Join the roast list <span aria-hidden="true">↗</span>
          </a>
        </div>

        <footer className="footer">
          <span>SLOW BURN / Single-origin coffee, roasted slowly</span>
          <span>Roast profiles · Brew guides · Dated by hand</span>
        </footer>
      </section>
    </main>
  );
}
