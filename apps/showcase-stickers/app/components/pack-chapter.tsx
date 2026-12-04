"use client";

import type { CSSProperties } from "react";
import { PinnedSection } from "@higgsfield/motion";
import { sheets } from "./data";
import { Glyph } from "./glyph";

export function PackChapter() {
  return (
    <section id="pack" className="pack">
      <PinnedSection length="400vh" stageClassName="pack__stage">
        {(progress) => {
          const index = Math.min(sheets.length - 1, Math.floor(progress * sheets.length));
          const sheet = sheets[index];

          return (
            <>
              <div className="pack__head">
                <span>Counting the pack</span>
                <span>
                  {sheet.no} / {String(sheets.length).padStart(2, "0")}
                </span>
              </div>

              <div className="pack__body">
                <div className="pack__count">
                  <span className="pack__count-label">Sheet</span>
                  <span
                    className="pack__number"
                    key={sheet.no}
                    style={{ "--shift": `${(index - 4.5) * 2}px` } as CSSProperties}
                  >
                    {sheet.no}
                  </span>
                  <h2 className="pack__name" key={sheet.name}>
                    {sheet.name}
                  </h2>
                  <p className="pack__meta">Die-cut / {sheet.size} / waterproof vinyl</p>
                </div>

                <div className="pack__card" key={sheet.no}>
                  <Glyph kind={sheet.kind} tone={sheet.tone} />
                  <span className="pack__card-no">{sheet.no}</span>
                </div>
              </div>

              <div className="pack__foot">
                <div className="pack__ticks">
                  {sheets.map((item, i) => (
                    <span
                      key={item.no}
                      className="pack__tick"
                      data-active={i <= index}
                    />
                  ))}
                </div>
                <span className="pack__pct">
                  {String(Math.round(progress * 100)).padStart(3, "0")}%
                </span>
              </div>
            </>
          );
        }}
      </PinnedSection>
    </section>
  );
}
