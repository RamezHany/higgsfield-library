import { Reveal } from "@higgsfield/motion";
import { Hero } from "./components/hero";
import { Phases } from "./components/phases";
import { Plates } from "./components/plates";

const SPECIFICATION = [
  { label: "Nib", value: "14k gold, iridium point, fine (0.6 mm)" },
  { label: "Body", value: "Cast acrylic, matte black, brass threads" },
  { label: "Weight", value: "21 g uncapped / 27 g posted" },
  { label: "Ink", value: "Cartridge or converter, 1.1 ml" },
];

export default function Page() {
  return (
    <main>
      <Hero />
      <Phases />
      <Plates />

      <section className="spec" id="spec">
        <div className="spec__head">
          <p className="eyebrow">04 / Specification</p>
          <Reveal variant="clip">
            <h2>
              SERIES 01.
              <br />
              NUMBERED 001–400.
            </h2>
          </Reveal>
          <p className="spec__intro">
            Each pen is assembled, written with, and numbered by hand. The nib
            is ground to a fine point and the feed is adjusted before the cap
            is fitted.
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
            <h3>Materials &amp; finish</h3>
            <p>
              The acrylic is cast, turned, and polished to a matte finish. The
              cap band is deep red; the clip is spring brass with the same
              finish. Nothing is plated.
            </p>
            <dl className="spec__facts">
              <div>
                <dt>Edition</dt>
                <dd>400 numbered pens per run</dd>
              </div>
              <div>
                <dt>Ships</dt>
                <dd>Within 72 hours</dd>
              </div>
              <div>
                <dt>Included</dt>
                <dd>Pen, converter, two cartridges</dd>
              </div>
            </dl>
          </div>
        </div>

        <a className="cta cta--end" href="mailto:orders@nib01.com">
          Order — 180 EUR <span aria-hidden="true">↗</span>
        </a>

        <footer className="foot">
          <span>NIB / 01 — Series 01</span>
          <span>Nib geometry, ink flow, balance.</span>
        </footer>
      </section>
    </main>
  );
}
