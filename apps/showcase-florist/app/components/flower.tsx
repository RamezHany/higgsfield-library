import type { CSSProperties } from "react";

type Tone = "paper" | "ink" | "accent" | "outline";

const toneFill: Record<Tone, string> = {
  paper: "var(--paper)",
  ink: "var(--ink)",
  accent: "var(--accent)",
  outline: "transparent",
};

type FlowerProps = {
  tone?: Tone;
  petals?: number;
  className?: string;
  style?: CSSProperties;
};

/** A flat, CSS-only bloom. Each petal is a solid shape rotated around one center. */
export function Flower({ tone = "paper", petals = 6, className, style }: FlowerProps) {
  return (
    <div
      className={["flower", `flower--${tone}`, className].filter(Boolean).join(" ")}
      style={{ "--tone-fill": toneFill[tone], ...style } as CSSProperties}
      aria-hidden="true"
    >
      {Array.from({ length: petals }, (_, index) => (
        <span
          className="flower__petal"
          key={index}
          style={{ "--a": `${(360 / petals) * index}deg` } as CSSProperties}
        />
      ))}
      <span className="flower__core" />
    </div>
  );
}
