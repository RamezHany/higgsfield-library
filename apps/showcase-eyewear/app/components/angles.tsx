"use client";

import { clamp, lerp, ScrollScrub } from "@higgsfield/motion";

const VIEWS = [
  { label: "01 / FRONT", angle: -34, note: "42 mm lens / 18 mm bridge" },
  { label: "02 / THREE-QUARTER", angle: 0, note: "9 mm acetate, cut then tumbled" },
  { label: "03 / PROFILE", angle: 34, note: "145 mm temple, 22 g total" },
];

export function Angles() {
  return (
    <section className="angles" id="angles">
      <ScrollScrub className="angles__scrub" start="top" end="bottom">
        {(progress) => {
          const p = clamp(progress);
          const angle = lerp(VIEWS[0].angle, VIEWS[2].angle, p);
          const active = Math.min(VIEWS.length - 1, Math.floor(p * VIEWS.length));

          return (
            <div className="angles__stage">
              <div className="angles__head">
                <span className="eyebrow">02 / Three angles</span>
                <h2>One object, read three ways.</h2>
              </div>

              <div className="angles__scene">
                <span className="angles__guide angles__guide--h" aria-hidden="true" />
                <span className="angles__guide angles__guide--v" aria-hidden="true" />
                <span className="angles__baseline" aria-hidden="true" />

                <div
                  className="frame-silhouette"
                  role="img"
                  aria-label={`FRAME / 02 at ${Math.round(angle)} degrees, ${VIEWS[active].label} view`}
                  style={{
                    transform: `perspective(1100px) rotateY(${angle.toFixed(2)}deg) rotateZ(${(angle * 0.1).toFixed(2)}deg)`,
                  }}
                >
                  <span className="frame-silhouette__lens frame-silhouette__lens--left" />
                  <span className="frame-silhouette__lens frame-silhouette__lens--right" />
                  <span className="frame-silhouette__bridge" />
                  <span className="frame-silhouette__arm frame-silhouette__arm--left" />
                  <span className="frame-silhouette__arm frame-silhouette__arm--right" />
                </div>
              </div>

              <div className="angles__foot">
                <ol className="angles__views">
                  {VIEWS.map((view, index) => (
                    <li key={view.label} className={index === active ? "is-active" : undefined}>
                      {view.label}
                    </li>
                  ))}
                </ol>
                <div className="angles__meta">
                  <span className="angles__angle">
                    {Math.round(angle)}<small>°</small>
                  </span>
                  <span>{VIEWS[active].note}</span>
                </div>
              </div>

              <div className="angles__rail" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
