"use client";

import { ScrollScrub, useReducedMotion } from "@higgsfield/motion";
import type { CSSProperties } from "react";

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/** A sticky study: scroll folds the dough panel and traces the hydration curve. */
export function FoldStudy() {
  const reduced = useReducedMotion();

  return (
    <section className="fold" id="method" aria-labelledby="method-title">
      <ScrollScrub className="fold__scroll" start="top" end="bottom">
        {(progress) => {
          const p = reduced ? 1 : clamp01(progress);
          const foldCount = Math.min(4, Math.floor(p * 4) + 1);
          const hydration = Math.round(62 + p * 16);
          const stageStyle = { "--fold-p": p } as CSSProperties;

          return (
            <div className="fold__stage" style={stageStyle}>
              <div className="fold__scene">
                <span className="fold__frame" aria-hidden="true" />
                <span className="fold__surface" aria-hidden="true" />
                <div className="fold__dough" aria-hidden="true">
                  <span className="fold__half fold__half--back" />
                  <span className="fold__half fold__half--front" />
                  <span className="fold__crease" />
                </div>
                <p className="fold__scene-note">
                  LAMINATION / {String(Math.round(p * 100)).padStart(3, "0")}%
                </p>
              </div>

              <div className="fold__readout">
                <p className="kicker">02 / THE METHOD</p>
                <h2 className="fold__title" id="method-title">
                  Fold, then wait.
                </h2>
                <p className="fold__copy">
                  The dough is stretched and folded four times, thirty minutes apart. Between folds
                  it rests. Nothing is rushed to meet a shelf life.
                </p>
                <div className="fold__meter">
                  <span className="fold__figure">
                    {hydration}
                    <small>%</small>
                  </span>
                  <span className="fold__label">HYDRATION / TARGET 78%</span>
                </div>
                <div className="fold__ticks" aria-hidden="true">
                  {[0, 1, 2, 3].map((tick) => (
                    <span
                      className="fold__tick"
                      key={tick}
                      data-on={p * 4 > tick ? "true" : "false"}
                    />
                  ))}
                </div>
                <p className="fold__step">
                  FOLD {String(foldCount).padStart(2, "0")} / 04 &nbsp;·&nbsp; 30 MIN APART
                </p>
              </div>
            </div>
          );
        }}
      </ScrollScrub>
    </section>
  );
}
