"use client";

import { PinnedSection, clamp, lerp } from "@higgsfield/motion";

const chapters = [
  {
    label: "COCKTAIL",
    courses: "00",
    note: "Before the room is seated",
    copy:
      "Rye, poached pear, a pinch of smoked salt. Served standing at the counter with the first oyster while the kitchen is still quiet.",
    kind: "cocktail",
  },
  {
    label: "FIRST",
    courses: "01—03",
    note: "Three cold courses",
    copy:
      "Oyster and green apple. Beetroot with horseradish. Seaweed butter on sourdough. Bright, cold, and quick — the first third of the service.",
    kind: "first",
  },
  {
    label: "MAIN",
    courses: "04—08",
    note: "Five hot courses",
    copy:
      "Aged duck with turnip and black garlic. Turbot in brown butter. Then aged cheese and quince. The pass sends each plate out in silence.",
    kind: "main",
  },
  {
    label: "DESSERT",
    courses: "09",
    note: "The last course",
    copy:
      "Buckwheat, cultured cream, sour cherry. Nothing follows it but the door and the night air. The whole service takes about one hundred and ten minutes.",
    kind: "dessert",
  },
];

function phase(progress: number, start: number, end: number) {
  return clamp((progress - start) / (end - start), 0, 1);
}

function Dish({ kind }: { kind: string }) {
  if (kind === "cocktail") {
    return (
      <div className="dish__art dish__art--cocktail" aria-hidden="true">
        <span className="dish__rim" />
        <span className="dish__glass" />
        <span className="dish__stem" />
        <span className="dish__foot" />
        <span className="dish__fruit" />
      </div>
    );
  }

  if (kind === "first") {
    return (
      <div className="dish__art dish__art--first" aria-hidden="true">
        <span className="dish__dot dish__dot--a" />
        <span className="dish__dot dish__dot--b" />
        <span className="dish__dot dish__dot--c" />
        <span className="dish__line dish__line--a" />
        <span className="dish__line dish__line--b" />
      </div>
    );
  }

  if (kind === "main") {
    return (
      <div className="dish__art dish__art--main" aria-hidden="true">
        <span className="dish__cut" />
        <span className="dish__line dish__line--a" />
        <span className="dish__line dish__line--b" />
        <span className="dish__dot dish__dot--a" />
      </div>
    );
  }

  return (
    <div className="dish__art dish__art--dessert" aria-hidden="true">
      <span className="dish__mound" />
      <span className="dish__dot dish__dot--a" />
      <span className="dish__dot dish__dot--b" />
      <span className="dish__dot dish__dot--c" />
      <span className="dish__line dish__line--a" />
    </div>
  );
}

/** One service, held in place while four courses replace one another on the plate. */
export function ServiceScene() {
  return (
    <PinnedSection className="service" stageClassName="service__stage" length="240vh">
      {(progress) => {
        const p = clamp(progress);
        const active = p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : 3;
        const chapter = chapters[active];
        const within = phase(p, active * 0.25, (active + 1) * 0.25);
        const reveal = `inset(0 ${(1 - within) * 100}% 0 0)`;

        return (
          <div className="service__frame">
            <div className="service__top">
              <span className="eyebrow">TABLE / NINE — SERVICE 19:00</span>
              <span className="service__counter">{String(Math.round(p * 100)).padStart(3, "0")}</span>
            </div>

            <div className="service__board">
              <div className="dish" style={{ clipPath: reveal }} key={chapter.kind}>
                <div className="dish__plate" aria-hidden="true">
                  <span className="dish__inner" />
                  <Dish kind={chapter.kind} />
                </div>
              </div>

              <div className="service__clock" aria-hidden="true">
                <span className="service__ring" />
                <span
                  className="service__hand"
                  style={{ transform: `rotate(${lerp(-125, 235, p)}deg)` }}
                />
                <span className="service__clock-label">COURSE {chapter.courses} / 09</span>
              </div>

              <span className="service__stamp">SEASONAL / WRITTEN TUESDAY</span>
            </div>

            <div className="service__bottom">
              <div className="service__note" key={chapter.note}>
                <span className="eyebrow">
                  {chapter.courses} / {chapter.note}
                </span>
                <p>{chapter.copy}</p>
              </div>
              <div className="service__chapters">
                {chapters.map((item, index) => (
                  <span
                    key={item.label}
                    className={index === active ? "service__chapter is-active" : "service__chapter"}
                  >
                    0{index + 1} {item.label}
                  </span>
                ))}
              </div>
              <div className="service__progress" aria-hidden="true">
                <span style={{ width: `${p * 100}%` }} />
              </div>
            </div>
          </div>
        );
      }}
    </PinnedSection>
  );
}
