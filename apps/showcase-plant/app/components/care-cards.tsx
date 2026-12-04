import { Reveal } from "@higgsfield/motion";

const cards = [
  ["01", "Light", "Bright, indirect, a hand-width back from the glass. Turn the pot a quarter each Sunday."],
  ["02", "Water", "Finger to the second knuckle. Weekly in summer, every ten days in winter, never on a schedule."],
  ["03", "Soil", "Free-draining mix with a third perlite. The saucer is emptied twenty minutes after watering."],
  ["04", "Repot", "Every spring, one pot size up. Roots circling the drain hole are the signal, not the calendar."],
];

export function CareCards() {
  return (
    <section className="care" id="care">
      <div className="care__head">
        <span className="eyebrow">04 / The care card</span>
        <Reveal as="h2" variant="up">
          Four lines you keep.
        </Reveal>
      </div>
      <div className="care__grid">
        {cards.map(([number, title, copy], index) => (
          <Reveal as="article" className="care__card" variant="up" delay={index * 80} key={number}>
            <span className="care__index">{number} / 04</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
