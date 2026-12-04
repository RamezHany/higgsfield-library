import { Reveal } from "@higgsfield/motion";
import { Hero } from "./components/hero";
import { Flip } from "./components/flip";
import { Spots } from "./components/spots";
import { Plates } from "./components/plates";

const SPECIFICATION = [
  { label: "Deck", value: "7-ply maple, 8.0 × 31.5 in" },
  { label: "Shape", value: "14 mm concave, medium kick" },
  { label: "Wheels", value: "52 mm, 99a" },
  { label: "Trucks", value: "139 mm, cast aluminium" },
  { label: "Team", value: "Six riders, four deck runs a year" },
  { label: "Tested on", value: "Ledges, stairs, and bowls" },
];

const ROSTER = [
  "I. Reyes",
  "M. Okafor",
  "T. Lind",
  "J. Park",
  "S. Vega",
  "D. Cole",
];

export default function Page() {
  return (
    <main>
      <Hero />
      <Flip />
      <Spots />
      <Plates />

      <section className="spec" id="spec">
        <div className="spec__head">
          <p className="eyebrow">04 / Specification</p>
          <Reveal variant="clip">
            <h2>
              ONE SHAPE.
              <br />
              SIX RIDERS.
            </h2>
          </Reveal>
          <p className="spec__intro">
            Four runs a year, drawn around the places we actually skate. Every
            shape is ridden by the team before it goes on sale. If it does not
            hold up at the ledge, it does not ship.
          </p>
        </div>

        <div className="spec__grid">
          <table className="spec-table">
            <tbody>
              {SPECIFICATION.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="spec__notes">
            <h3>Team of six</h3>
            <ol className="roster">
              {ROSTER.map((name, index) => (
                <li key={name}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {name}
                </li>
              ))}
            </ol>
            <dl className="spec__facts">
              <div>
                <dt>Deck</dt>
                <dd>€79</dd>
              </div>
              <div>
                <dt>Complete</dt>
                <dd>€189</dd>
              </div>
              <div>
                <dt>Ships</dt>
                <dd>Within 48 hours</dd>
              </div>
            </dl>
          </div>
        </div>

        <a className="cta cta--end" href="mailto:orders@curb.example">
          Shop the deck — €79 <span aria-hidden="true">↗</span>
        </a>

        <footer className="foot">
          <span>CURB — Skateboards / Bristol, UK</span>
          <span>7-ply maple. 52 mm wheels. Six riders.</span>
        </footer>
      </section>
    </main>
  );
}
