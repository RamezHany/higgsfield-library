"use client";

import { PinnedSection } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const chapters = [
  { tag: "01", name: "ROAST", detail: "145°C · 22 MIN" },
  { tag: "02", name: "GRIND", detail: "400 MICRONS · 9 ROLLS" },
  { tag: "03", name: "MOULD", detail: "12 CAVITIES · 27°C" },
];

function between(progress: number, start: number, end: number) {
  return Math.min(1, Math.max(0, (progress - start) / (end - start)));
}

function easeOut(value: number) {
  return 1 - Math.pow(1 - value, 3);
}

function RoastScene({ local }: { local: number }) {
  const turn = easeOut(local) * 190;
  return (
    <div className="scene scene--roast">
      <span className="scene__tag">DRUM / 145°C</span>
      <div className="drum" style={{ transform: `rotate(${turn}deg)` }}>
        {Array.from({ length: 12 }, (_, index) => (
          <span
            className="drum__bean"
            key={index}
            style={{ "--a": `${index * 30}deg` } as CSSProperties}
          />
        ))}
        {Array.from({ length: 8 }, (_, index) => (
          <span
            className="drum__vent"
            key={`vent-${index}`}
            style={{ "--a": `${index * 45 + 22}deg` } as CSSProperties}
          />
        ))}
        <span className="drum__ring" />
        <span className="drum__core" />
      </div>
      <span className="scene__gauge" aria-hidden="true">
        {Array.from({ length: 11 }, (_, index) => (
          <span key={index} />
        ))}
      </span>
      <span className="scene__reading">
        {String(Math.round(local * 22)).padStart(2, "0")} MIN / 145°C / 12 KG
      </span>
    </div>
  );
}

function GrindScene({ local }: { local: number }) {
  return (
    <div className="scene scene--grind">
      <span className="scene__tag">MILL / 400 MICRONS</span>
      <div className="hopper" />
      <div className="hopper__scale" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <div className="mill__rollers" aria-hidden="true">
        <span className="mill__roller" />
        <span className="mill__roller" />
      </div>
      {Array.from({ length: 18 }, (_, index) => {
        const fall = (easeOut(local) * 240 + index * 13) % 240;
        return (
          <span
            className="grind__grit"
            key={index}
            style={
              {
                left: `${16 + ((index * 37) % 68)}%`,
                transform: `translate3d(0, ${fall}px, 0)`,
                opacity: local > 0.02 ? 0.9 : 0,
              } as CSSProperties
            }
          />
        );
      })}
      <div className="grind__bed" />
      <span className="scene__reading">09 ROLLS / 400 MICRONS / 72 HOURS</span>
    </div>
  );
}

function MouldScene({ local }: { local: number }) {
  const filled = Math.round(easeOut(local) * 12);
  return (
    <div className="scene scene--mould">
      <span className="scene__tag">MOULD / 12 CAVITIES</span>
      <div className="mould__press" aria-hidden="true">
        <span>HYDRAULIC PRESS / 12 CAVITIES / 27°C</span>
        {Array.from({ length: 12 }, (_, index) => (
          <span className="mould__press-tick" key={index} />
        ))}
      </div>
      <div className="mould">
        {Array.from({ length: 12 }, (_, index) => (
          <span
            className={`mould__bar${index < filled ? " is-filled" : ""}`}
            key={index}
          >
            <span className="mould__score" />
          </span>
        ))}
      </div>
      <span className="scene__reading">
        {String(filled).padStart(2, "0")} / 12 POURED AT 27°C
      </span>
    </div>
  );
}

export function MakingChapters() {
  return (
    <section className="making" id="making" aria-labelledby="making-heading">
      <PinnedSection
        className="making__pin"
        stageClassName="making__stage"
        length="260vh"
      >
        {(progress) => {
          const active = Math.min(2, Math.floor(progress * 3));
          const roast = between(progress, 0, 1 / 3);
          const grind = between(progress, 1 / 3, 2 / 3);
          const mould = between(progress, 2 / 3, 1);
          const scenes = [
            <RoastScene key="roast" local={roast} />,
            <GrindScene key="grind" local={grind} />,
            <MouldScene key="mould" local={mould} />,
          ];

          return (
            <div className="making__grid">
              <div className="making__top">
                <span className="eyebrow">03 / The making</span>
                <span className="making__counter">
                  CHAPTER {String(active + 1).padStart(2, "0")} / 03
                </span>
              </div>

              <div className="making__copy">
                <h2 id="making-heading" className="making__heading">
                  Roast.
                  <br />
                  Grind.
                  <br />
                  <em>Mould.</em>
                </h2>
                <p className="making__body">
                  Twelve kilos of Huila beans go into the drum at 145°C for twenty-two
                  minutes. Nine rolls bring the mass to 400 microns. It rests, tempers, and
                  goes into twelve cavities at twenty-seven degrees.
                </p>
                <ol className="making__ledger">
                  {chapters.map((chapter, index) => (
                    <li
                      className={index === active ? "is-active" : undefined}
                      key={chapter.name}
                    >
                      <span>{chapter.tag}</span>
                      <span>{chapter.name}</span>
                      <span>{chapter.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="making__stagearea" aria-hidden="true">
                {chapters.map((chapter, index) => {
                  /* Hard swap: the outgoing scene is gone on the frame the next mounts. */
                  const isActive = index === active;
                  return (
                    <div
                      className={`making__scene making__scene--${index + 1}`}
                      data-active={isActive}
                      key={chapter.name}
                      style={{ opacity: isActive ? 1 : 0 } as CSSProperties}
                    >
                      {isActive ? (
                        <div className="making__art-in" key={active}>
                          {scenes[index]}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
                <span className="making__progress">
                  <span style={{ width: `${(progress * 100).toFixed(2)}%` }} />
                </span>
              </div>

              <div className="making__foot">
                <span>HUILA, COLOMBIA · 70% · 9-DAY CONCHE</span>
                <span aria-hidden="true">SCROLL THROUGH THE BATCH ↑</span>
              </div>
            </div>
          );
        }}
      </PinnedSection>
    </section>
  );
}
