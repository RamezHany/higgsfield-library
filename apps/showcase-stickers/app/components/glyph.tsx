export type GlyphKind =
  | "moth"
  | "toast"
  | "dog"
  | "pear"
  | "cat"
  | "teapot"
  | "frog"
  | "sun"
  | "bike"
  | "axolotl";

export type GlyphTone = "ink" | "orange" | "paper";

export interface GlyphProps {
  kind: GlyphKind;
  tone?: GlyphTone;
  className?: string;
}

/** A character drawn entirely with flat CSS shapes. */
export function Glyph({ kind, tone = "ink", className }: GlyphProps) {
  return (
    <span
      className={["glyph", `glyph--${kind}`, className].filter(Boolean).join(" ")}
      data-tone={tone}
      aria-hidden="true"
    >
      <span className="glyph__eye glyph__eye--left" />
      <span className="glyph__eye glyph__eye--right" />
      <span className="glyph__mouth" />
    </span>
  );
}
