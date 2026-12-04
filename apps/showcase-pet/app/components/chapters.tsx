"use client";

import { PinnedSection } from "@higgsfield/motion";

const CHAPTERS = [
  {
    no: "01",
    name: "Leash",
    heading: "The walk.",
    body: "1.8 m of cotton webbing, a padded handle, and a swivel clasp rated to 120 kg static load. Cut in 42 sizes, from toy to giant, so the line falls where your hand expects it.",
    meta: ["Cotton webbing", "120 kg clasp", "1.8 m"],
    art: "leash",
  },
  {
    no: "02",
    name: "Bowl",
    heading: "The bowl.",
    body: "Stoneware in 18 cm and 24 cm, seated on a cork ring that holds the base on a kitchen floor. The matt glaze keeps the water line readable at a glance.",
    meta: ["Stoneware", "Cork base", "2 volumes"],
    art: "bowl",
  },
  {
    no: "03",
    name: "Bed",
    heading: "The bed.",
    body: "A quilted bed with a zip-off cover. Wash the cover cold, hang it to dry, and the base keeps its shape through two hundred cycles.",
    meta: ["Washable cover", "200 wash cycles", "3 footprints"],
    art: "bed",
  },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function ChapterArt({ kind }: { kind: string }) {
  if (kind === "leash") {
    return (
      <div className="figure figure--leash" aria-hidden="true">
        <span className="figure__ring figure__ring--outer" />
        <span className="figure__ring figure__ring--inner" />
        <span className="figure__strap" />
        <span className="figure__clasp" />
      </div>
    );
  }
  if (kind === "bowl") {
    return (
      <div className="figure figure--bowl" aria-hidden="true">
        <span className="figure__rim" />
        <span className="figure__bowl" />
        <span className="figure__crumb figure__crumb--a" />
        <span className="figure__crumb figure__crumb--b" />
      </div>
    );
  }
  return (
    <div className="figure figure--bed" aria-hidden="true">
      <span className="figure__bed" />
      <span className="figure__cushion" />
      <span className="figure__seam" />
    </div>
  );
}

export function Chapters() {
  return (
    <section className="chapters" id="chapters">
      <PinnedSection
        className="chapters__pin"
        stageClassName="chapters__stage"
        length="240vh"
        start="top"
        end="bottom"
      >
        {(raw) => {
          const p = clamp01(raw);
          const segment = 1 / CHAPTERS.length;
          const active = Math.min(CHAPTERS.length - 1, Math.floor(p * CHAPTERS.length));

          return (
            <>
              <div className="chapters__head">
                <span className="eyebrow">02 / Three chapters</span>
                <span className="chapters__counter">
                  <b>{CHAPTERS[active].no}</b> / 03
                </span>
              </div>

              <div className="chapters__panels">
                {CHAPTERS.map((chapter, index) => {
                  const enter = clamp01((p - (index * segment - segment * 0.35)) / (segment * 0.35));
                  const exit = clamp01(
                    ((index + 1) * segment + segment * 0.35 - p) / (segment * 0.35),
                  );
                  const opacity = Math.min(enter, exit);

                  return (
                    <article
                      className="chapter"
                      key={chapter.no}
                      style={{
                        opacity,
                        transform: `translate3d(0, ${(1 - opacity) * 36}px, 0)`,
                      }}
                      aria-hidden={opacity < 0.05}
                    >
                      <div className="chapter__art">
                        <ChapterArt kind={chapter.art} />
                      </div>
                      <div className="chapter__copy">
                        <span className="chapter__name">{chapter.name}</span>
                        <h2 className="chapter__heading">{chapter.heading}</h2>
                        <p className="chapter__body">{chapter.body}</p>
                        <ul className="chapter__meta">
                          {chapter.meta.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="chapters__track" aria-hidden="true">
                <span className="chapters__fill" style={{ transform: `scaleX(${p})` }} />
                <span className="chapters__marker" style={{ left: `${p * 100}%` }} />
              </div>
              <div className="chapters__labels">
                {CHAPTERS.map((chapter, index) => (
                  <span className={index === active ? "is-active" : ""} key={chapter.no}>
                    {chapter.name}
                  </span>
                ))}
              </div>
            </>
          );
        }}
      </PinnedSection>
    </section>
  );
}
