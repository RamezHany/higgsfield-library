"use client";

import { PinnedSection } from "@higgsfield/motion";

const worlds = [
  {
    id: "01",
    name: "THE QUARRY",
    tag: "OPEN BASIN / BASALT / 4 KM²",
    note: "A cut basalt basin with a fixed sun angle and no map. Routes you carve stay carved for the rest of the run.",
  },
  {
    id: "02",
    name: "THE HOLLOW",
    tag: "SUBSURFACE / −240 M / CABLE RUNS",
    note: "Service tunnels under the quarry. Light is a resource you carry, and every door you open stays open.",
  },
  {
    id: "03",
    name: "THE SPIRE",
    tag: "VERTICAL / +1,800 M / SIGNAL",
    note: "The source sits at the top of a dead relay tower. The climb is the last hour of the game, and it is all on foot.",
  },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function Worlds() {
  return (
    <section className="worlds" id="worlds">
      <PinnedSection
        length="240vh"
        className="worlds__pin"
        stageClassName="worlds__stage"
      >
        {(progress) => {
          const band = clamp01(progress) * worlds.length;
          const active = Math.min(worlds.length - 1, Math.floor(band));

          return (
            <>
              <div className="worlds__head shell">
                <div>
                  <span className="eyebrow">01 / The worlds</span>
                  <h2>Three places. One signal.</h2>
                </div>
                <span className="eyebrow">HOLLOW SIGNAL / 2026</span>
              </div>

              <div className="worlds__viewport">
                {worlds.map((world, index) => {
                  const weight = clamp01(1 - Math.abs(band - index));
                  const offset = (1 - weight) * (index <= active ? -30 : 30);
                  return (
                    <article
                      key={world.id}
                      className={`world world--${index + 1}`}
                      aria-hidden={weight < 0.5}
                      style={{
                        opacity: weight,
                        transform: `translate3d(0, ${offset}px, 0)`,
                        zIndex: weight > 0.5 ? 2 : 1,
                        pointerEvents: weight > 0.5 ? "auto" : "none",
                      }}
                    >
                      <div className="world__scene" aria-hidden="true">
                        <div className="world__blocks">
                          {Array.from({ length: 48 }, (_, i) => (
                            <span
                              key={i}
                              className="world__block"
                              data-tone={
                                (i + index * 5) % 13 === 0
                                  ? "accent"
                                  : (i + index * 3) % 7 === 0
                                    ? "open"
                                    : "solid"
                              }
                            />
                          ))}
                        </div>
                        <div className="world__horizon" />
                        <span className="world__stamp" aria-hidden="true">
                          {world.id}
                        </span>
                      </div>
                      <div className="world__copy">
                        <span className="eyebrow">
                          WORLD {world.id} / 03 — {world.tag}
                        </span>
                        <h3>{world.name}</h3>
                        <p>{world.note}</p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="worlds__readout shell">
                <div className="worlds__count">
                  {worlds[active].id}
                  <span>/ 03</span>
                </div>
                <div className="worlds__name">
                  <strong>{worlds[active].name}</strong>
                  <span className="eyebrow">CURRENT SECTOR</span>
                </div>
                <div className="worlds__meter">
                  <span className="eyebrow">TRAVERSE</span>
                  <div className="worlds__rail">
                    <span style={{ width: `${clamp01(progress) * 100}%` }} />
                  </div>
                  <span className="worlds__percent">
                    {Math.round(clamp01(progress) * 100)}%
                  </span>
                </div>
              </div>
            </>
          );
        }}
      </PinnedSection>
    </section>
  );
}
