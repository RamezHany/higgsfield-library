"use client";

import { ImageReveal, Parallax, Reveal } from "@higgsfield/motion";

const BARS = [2, 1, 3, 1, 2, 4, 1, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 2, 1, 3, 4, 1, 2, 1, 3, 2];
const SCANS = [
  { code: "RTM", time: "04:40", note: "Loaded / seal 8821" },
  { code: "LYS", time: "09:15", note: "Cross-dock / bay 07" },
  { code: "MIL", time: "16:05", note: "Line release / seal intact" },
  { code: "BRI", time: "18:42", note: "Delivered / name on file" },
];

type Document = "note" | "manifest" | "delivery";

const DOCUMENTS: {
  n: string;
  title: string;
  spec: string;
  note: string;
  document: Document;
  direction: "up" | "left";
}[] = [
  {
    n: "01",
    title: "Consignment note",
    spec: "Issued at origin / one page",
    note: "The number is printed once and travels with the box. Every scan after that refers back to it, so there is only one record to read.",
    document: "note",
    direction: "left",
  },
  {
    n: "02",
    title: "Hub manifest",
    spec: "Sorted by lane / four scans",
    note: "A hub manifest lists what is on the trailer in departure order. It is closed at seal time and never edited at the next stop.",
    document: "manifest",
    direction: "up",
  },
  {
    n: "03",
    title: "Proof of delivery",
    spec: "Two-hour slot / name captured",
    note: "Signed at the door, timestamped, and held with the scan history for 24 hours. No delivery is closed from a driver's note.",
    document: "delivery",
    direction: "up",
  },
];

function DocumentArt({ document }: { document: Document }) {
  if (document === "note") {
    return (
      <div className="doc doc--note" aria-hidden="true">
        <div className="doc__stamp">R / 01</div>
        <div className="doc__field">
          <span>CONSIGNMENT</span>
          <strong>R01-2026-0148</strong>
        </div>
        <div className="doc__field">
          <span>LANE</span>
          <strong>RTM → BRI</strong>
        </div>
        <div className="barcode">
          {BARS.map((width, index) => (
            <span className="barcode__bar" key={index} style={{ width: `${width}px` }} />
          ))}
        </div>
      </div>
    );
  }

  if (document === "manifest") {
    return (
      <div className="doc doc--manifest" aria-hidden="true">
        <div className="doc__stamp">HUB / 04</div>
        {SCANS.map((scan) => (
          <div className="scan" key={scan.code}>
            <strong>{scan.code}</strong>
            <span>{scan.time}</span>
            <span className="scan__note">{scan.note}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="doc doc--delivery" aria-hidden="true">
      <div className="doc__stamp">POD / 18:42</div>
      <div className="doc__field">
        <span>DELIVERED TO</span>
        <strong>A. Moretti / Bari</strong>
      </div>
      <div className="doc__field">
        <span>SLOT</span>
        <strong>16:00 — 18:00</strong>
      </div>
      <div className="signature" aria-hidden="true">
        <span className="signature__a" />
        <span className="signature__b" />
        <span className="signature__c" />
      </div>
      <span className="doc__foot">SIGNATURE CAPTURED AT DOOR</span>
    </div>
  );
}

export function Manifests() {
  return (
    <section className="manifests" id="documents">
      <div className="manifests__head">
        <div>
          <p className="eyebrow">04 / The paperwork</p>
          <Reveal variant="clip">
            <h2>
              Paper that
              <br />
              matches the truck.
            </h2>
          </Reveal>
        </div>
        <p>
          A consignment is only as good as its record. These are the three
          documents that travel with every box, in the same order, on every
          lane we run.
        </p>
      </div>

      <Parallax distance={70} className="manifests__pull">
        <p>If it isn&apos;t scanned, it didn&apos;t move.</p>
      </Parallax>

      <div className="manifests__grid">
        {DOCUMENTS.map((item, index) => (
          <article className="document" key={item.n}>
            <ImageReveal
              className="document__visual"
              direction={item.direction}
              duration={1000}
              delay={index * 90}
            >
              <DocumentArt document={item.document} />
            </ImageReveal>
            <div className="document__meta">
              <span className="document__n">{item.n}</span>
              <span>{item.spec}</span>
            </div>
            <h3 className="document__title">{item.title}</h3>
            <p className="document__note">{item.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
