import { Reveal, TextReveal } from "@higgsfield/motion";
import { CloseProcess } from "./components/close-process";
import { LedgerPlates } from "./components/ledger-plates";
import { LedgerScrub } from "./components/ledger-scrub";

const facts = [
  {
    number: "01",
    name: "Reconcile",
    detail: "First bank feed to signed period in three working days, with the exceptions listed by name.",
  },
  {
    number: "02",
    name: "Currencies",
    detail: "140 currencies held and settled at one published daily rate, no spreadsheet conversions.",
  },
  {
    number: "03",
    name: "Export",
    detail: "Bank-grade CSV and PDF: 14 columns, attributed adjustments, and a verifiable file digest.",
  },
  {
    number: "04",
    name: "Audit",
    detail: "Every edit keeps its author, timestamp, and the source document that justified it.",
  },
];

export default function Page() {
  return (
    <main className="site">
      <section className="hero" id="top">
        <header className="hero__bar">
          <a className="mark" href="#top" aria-label="LEDGER, home">
            <span className="mark__glyph" aria-hidden="true" />
            <span>LEDGER</span>
          </a>
          <span className="hero__meta">Business finance / on the record</span>
          <span className="hero__meta">Close in 3 days · 140 currencies</span>
        </header>

        <div className="hero__body">
          <h1 className="hero__title">
            <TextReveal as="span" className="hero__line" text="KNOW" split="chars" stagger={48} />
            <TextReveal as="span" className="hero__line" text="WHERE" split="chars" stagger={44} />
            <TextReveal
              as="span"
              className="hero__line hero__line--accent"
              text="IT WENT."
              split="chars"
              stagger={48}
            />
          </h1>

          <div className="hero__foot">
            <p className="hero__lead">
              LEDGER pulls bank feeds, invoices, and receipts into one record. It sorts them,
              matches them, and closes the month in three working days — with the paperwork
              already attached.
            </p>
            <a className="button" href="#method">
              See how it closes <span aria-hidden="true">↘</span>
            </a>
          </div>
        </div>

        <div className="hero__cue">
          <span>Scroll / Capture → Categorise → Close</span>
          <span className="hero__cue-rule" aria-hidden="true" />
        </div>
      </section>

      <section className="intro" id="record">
        <Reveal className="intro__eyebrow" variant="up">
          <span className="eyebrow">01 / The record</span>
        </Reveal>
        <div>
          <h2>One entry.<br />Every answer.</h2>
          <p>
            A ledger should read like a document, not a dashboard. Every movement carries a
            date, a source, a category, and a human decision — so the number can be defended
            long after the month has turned.
          </p>
        </div>
      </section>

      <section className="method" id="method">
        <div className="method__head">
          <span className="eyebrow">02 / The method</span>
          <h2>Three movements,<br />one period.</h2>
          <p>
            The work does not disappear. It just happens in order, in one place, with nothing
            left to chase at the end.
          </p>
        </div>
        <CloseProcess />
      </section>

      <section className="draw" id="draw">
        <div className="draw__head">
          <span className="eyebrow">03 / The draw</span>
          <h2>A month,<br />in black and orange.</h2>
          <p>
            Scroll the month. Each bar is a day of matched value; the orange mark is the line
            currently being closed.
          </p>
        </div>
        <LedgerScrub />
      </section>

      <section className="plates-section" id="plates">
        <div className="plates__head">
          <span className="eyebrow">04 / The artefacts</span>
          <h2>What you hand over.</h2>
          <p>
            A statement a person can read, an export a bank will accept, and a rate card that
            explains every foreign line.
          </p>
        </div>
        <LedgerPlates />
      </section>

      <section className="facts" id="facts">
        <div className="facts__head">
          <span className="eyebrow">05 / The particulars</span>
          <h2>Small print,<br />in large type.</h2>
        </div>
        <ul className="facts__list">
          {facts.map((fact) => (
            <Reveal as="li" className="fact" key={fact.number} variant="up">
              <span className="fact__number">{fact.number}</span>
              <span className="fact__name">{fact.name}</span>
              <span className="fact__detail">{fact.detail}</span>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="endcap" id="start">
        <h2>Your month is already written.<br />Close it.</h2>
        <a className="button button--solid" href="mailto:hello@ledger.example">
          Start a ledger <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="footer">
        <span>LEDGER / Business finance, on the record</span>
        <span>3-day reconciliation · 140 currencies · Bank-grade export</span>
      </footer>
    </main>
  );
}
