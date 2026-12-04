import { Reveal, TextReveal } from "@higgsfield/motion";
import { ServiceScene } from "./components/service-scene";
import { MenuCards } from "./components/menu-cards";
import { ServiceLedger } from "./components/service-ledger";

export default function Page() {
  return (
    <main className="site" id="top">
      <section className="hero">
        <header className="hero__bar">
          <a className="mark" href="#top" aria-label="TABLE / NINE, home">
            <span className="mark__glyph" aria-hidden="true" />
            <span>TABLE / NINE</span>
          </a>
          <span className="hero__meta">Nine courses · One room</span>
          <span className="hero__meta">19:00 / 21:30 · Tue—Sat</span>
        </header>

        <div className="hero__body">
          <h1 className="hero__title">
            <TextReveal as="span" className="hero__line" text="NINE" split="chars" stagger={60} />
            <TextReveal as="span" className="hero__line" text="COURSES." split="chars" stagger={42} />
            <TextReveal
              as="span"
              className="hero__line hero__line--accent"
              text="ONE ROOM."
              split="chars"
              stagger={30}
            />
          </h1>

          <div className="hero__foot">
            <p className="hero__lead">
              One sitting per service. The menu is rewritten every Tuesday to follow what arrives;
              the room, the pass, and the forty-two seats stay exactly where they are.
            </p>
            <a className="button" href="#menu">
              Read the menu <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="hero__cue">
          <span>Scroll / Cocktail → First → Main → Dessert</span>
          <span className="hero__cue-rule" aria-hidden="true" />
        </div>
      </section>

      <section className="room" id="room">
        <span className="eyebrow">01 / The room</span>
        <div className="room__body">
          <h2>
            Forty-two
            <br />
            seats. No
            <br />
            second sitting.
          </h2>
          <div className="room__columns">
            <Reveal as="p" variant="up" delay={80}>
              One counter, twelve tables, an open pass. Service begins at 19:00 and again at 21:30.
              Everyone eats the same nine courses, in the same order, from the same kitchen.
            </Reveal>
            <Reveal as="div" className="room__note" variant="left" delay={180}>
              <span>SEASONAL / WRITTEN TUESDAY</span>
              <span>KITCHEN OPEN / 17:30</span>
              <span>NO À LA CARTE</span>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceScene />

      <section className="menu" id="menu">
        <header className="menu__head">
          <span className="eyebrow">02 / The menu</span>
          <h2>
            Four movements.
            <br />
            Nine courses.
          </h2>
          <p>
            A service has a shape: something cold, something from the fire, something sweet at the
            end. The ingredients change. The order does not.
          </p>
        </header>
        <MenuCards />
      </section>

      <ServiceLedger />

      <section className="endcap" id="reserve">
        <Reveal as="div" className="endcap__inner" variant="up">
          <span className="eyebrow">04 / Reserve</span>
          <h2>
            Two sittings.
            <br />
            One room.
          </h2>
          <p>
            Reservations open on the first of each month for the month after. Forty-two seats,
            twelve tables, one counter. No exceptions.
          </p>
          <a className="button button--solid" href="mailto:reservations@tablenine.example">
            Reserve a table <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
        <footer className="footer">
          <span>TABLE / NINE — Nine course tasting room</span>
          <span>Tuesday—Saturday · 19:00 &amp; 21:30 · Seasonal menu</span>
        </footer>
      </section>
    </main>
  );
}
