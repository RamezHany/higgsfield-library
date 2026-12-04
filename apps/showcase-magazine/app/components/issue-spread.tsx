"use client";

import { PinnedSection, clamp, lerp } from "@higgsfield/motion";

const views = [
  {
    key: "PLAN",
    number: "01",
    label: "ARRIVAL / THRESHOLD / ROUTE",
    title: "The ground is the first room.",
    copy: "We start at the pavement: where the door actually is, which way people turn, and what the building asks them to ignore.",
  },
  {
    key: "ELEVATION",
    number: "02",
    label: "FACE / MATERIAL / WEATHER",
    title: "A facade is a promise.",
    copy: "Drawings show the day the photo was taken. We record the other nine months — rain, repair, repainting, wear.",
  },
  {
    key: "SECTION",
    number: "03",
    label: "CUT / FLOOR / LIGHT",
    title: "The cut tells the truth.",
    copy: "Floor to floor, light to light. The section shows the decisions a finished building has learned to hide.",
  },
];

function SpreadArt({ kind, progress }: { kind: string; progress: number }) {
  if (kind === "PLAN") {
    return (
      <div className="drawing drawing--plan" aria-hidden="true">
        <div className="drawing__cells">
          {Array.from({ length: 30 }, (_, index) => (
            <span key={index} className={index === 12 ? "is-marked" : undefined} />
          ))}
        </div>
        <span className="plan__route" style={{ transform: `rotate(${lerp(-34, -18, progress)}deg)` }} />
        <span className="plan__north">N ↑</span>
      </div>
    );
  }

  if (kind === "ELEVATION") {
    return (
      <div className="drawing drawing--elevation" aria-hidden="true">
        {Array.from({ length: 6 }, (_, index) => (
          <span
            key={index}
            className={index === 3 ? "elevation__bay is-marked" : "elevation__bay"}
            style={{ height: `${lerp(28, 86, progress)}%` }}
          />
        ))}
        <span className="elevation__datum" />
      </div>
    );
  }

  return (
    <div className="drawing drawing--section" aria-hidden="true">
      {[0, 1, 2, 3].map((floor) => (
        <span
          key={floor}
          className="section__slab"
          style={{ width: `${lerp(58, 94 - floor * 6, progress)}%` }}
        />
      ))}
      <span className="section__cut" />
    </div>
  );
}

/** A single issue opens across three ruled columns while the stage is pinned. */
export function IssueSpread() {
  return (
    <PinnedSection className="spread" stageClassName="spread__stage" length="260vh">
      {(progress) => {
        const p = clamp(progress);
        const active = p < 0.34 ? 0 : p < 0.68 ? 1 : 2;
        const gap = lerp(0, 5.5, p);

        return (
          <div className="spread__inner">
            <div className="spread__head">
              <span className="eyebrow">ISSUE 21 / THE GROUND FLOOR — SPREAD 01</span>
              <span className="spread__counter">
                {String(Math.round(p * 100)).padStart(3, "0")} / 100
              </span>
            </div>

            <div className="spread__columns" style={{ gap: `${gap}vw` }}>
              {views.map((view, index) => (
                <article
                  className="spread__column"
                  key={view.key}
                  style={{
                    transform: `translateY(${lerp(14 - index * 14, 0, p)}px)`,
                    opacity: lerp(0.62, 1, p),
                  }}
                >
                  <div className="spread__colhead">
                    <span>{view.number}</span>
                    <span>{view.key}</span>
                  </div>

                  <SpreadArt kind={view.key} progress={p} />

                  <div className="spread__caption">
                    <span className="spread__label">{view.label}</span>
                    <h3>{view.title}</h3>
                    <p>{view.copy}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="spread__foot">
              <div className="spread__tabs" aria-label="Drawing types">
                {views.map((view, index) => (
                  <span
                    key={view.key}
                    className={index === active ? "spread__tab is-active" : "spread__tab"}
                  >
                    {view.number} / {view.key}
                  </span>
                ))}
              </div>
              <div className="spread__track" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
