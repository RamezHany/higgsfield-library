"use client";

/** Flat CSS drawings used in the hero and in the pinned chapters. */

export function Chili({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={["chili", className].filter(Boolean).join(" ")}>
      <span className="chili__body" />
      <span className="chili__stem" />
    </span>
  );
}

export function FermentJar({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={["jar", className].filter(Boolean).join(" ")}>
      <span className="jar__lid" />
      <span className="jar__glass">
        <span className="jar__liquid" />
        <span className="jar__bubble jar__bubble--a" />
        <span className="jar__bubble jar__bubble--b" />
        <span className="jar__bubble jar__bubble--c" />
      </span>
      <span className="jar__stamp">DAY 14</span>
    </span>
  );
}

export function SauceBottle({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={["bottle", className].filter(Boolean).join(" ")}>
      <span className="bottle__cap" />
      <span className="bottle__neck" />
      <span className="bottle__body">
        <span className="bottle__label">
          <span className="bottle__brand">HEAT / 8</span>
          <span className="bottle__shu">1,000,000 SHU</span>
        </span>
      </span>
    </span>
  );
}
