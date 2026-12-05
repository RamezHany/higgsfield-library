"use client";

import { ImageReveal, Parallax } from "@higgsfield/motion";

const lots = [
  {
    index: "01",
    name: "KIENI",
    origin: "NYERI, KENYA",
    process: "WASHED / SL28, SL34",
    altitude: "1,800 M",
    date: "ROASTED 18.04",
    line: "BLACKCURRANT / CANE SUGAR",
    variant: "light",
  },
  {
    index: "02",
    name: "LA SOLEDAD",
    origin: "HUILA, COLOMBIA",
    process: "HONEY / CATURRA",
    altitude: "1,750 M",
    date: "ROASTED 21.04",
    line: "RED APPLE / CACAO NIB",
    variant: "dark",
  },
  {
    index: "03",
    name: "GUJI HALO",
    origin: "GUJI, ETHIOPIA",
    process: "NATURAL / 74110, 74112",
    altitude: "2,050 M",
    date: "ROASTED 24.04",
    line: "BLUEBERRY / DARK HONEY",
    variant: "rust",
  },
] as const;

/** Original bag study: gusset, crimp, degassing valve, bean cluster and lot grid. */
function BagArt({ variant }: { variant: (typeof lots)[number]["variant"] }) {
  return (
    <div className="bag__art" aria-hidden="true">
      <svg viewBox="0 0 240 150" fill="none" stroke="currentColor">
        <g strokeWidth="1" strokeOpacity="0.75">
          <path d="M14 14h212v122H14z" strokeDasharray="3 5" />
          <path d="M24 24h192v102H24z" />
          <path d="M24 24l14 14v74l-14 14M216 24l-14 14v74l14 14" />
          <path d="M60 24v102M180 24v102" strokeDasharray="4 5" />
          {/* lot grid */}
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d={`M${32 + i * 22} 100v18`} strokeOpacity="0.5" />
          ))}
          {Array.from({ length: 4 }, (_, i) => (
            <path key={i} d={`M32 ${104 + i * 5}h176`} strokeOpacity="0.35" />
          ))}
          {/* dimension line */}
          <path d="M32 40h176M32 36v8M208 36v8" />
          <path d="M32 40l6-3v6l-6-3zM208 40l-6-3v6l-6-3z" fill="currentColor" stroke="none" />
        </g>
        {/* degassing valve */}
        <g strokeWidth="1.5">
          <circle cx="120" cy="62" r="14" />
          <circle cx="120" cy="62" r="8" />
          <path d="M114 62h12M120 56v12" />
        </g>
        {/* bean cluster */}
        <g fill="currentColor" stroke="none">
          {[
            [72, 66, -24],
            [96, 76, 18],
            [150, 72, -12],
            [174, 62, 26],
            [84, 88, 12],
            [160, 90, -20],
          ].map(([cx, cy, angle], i) => (
            <g key={i} transform={`rotate(${angle} ${cx} ${cy})`}>
              <ellipse cx={cx} cy={cy} rx="9" ry="6" opacity={variant === "dark" ? 0.9 : 0.7} />
              <path d={`M${cx} ${cy - 5}c-3 3-3 7 0 10`} stroke={variant === "dark" ? "#241a14" : "#f3ecdf"} strokeOpacity="0.8" strokeWidth="1" fill="none" />
            </g>
          ))}
        </g>
        <text
          x="26"
          y="134"
          fill="currentColor"
          style={{ fontFamily: "var(--font-mono)", fontSize: 8, letterSpacing: "0.14em" }}
        >
          {variant === "light" ? "LOT 01 / WASHED" : variant === "dark" ? "LOT 02 / HONEY" : "LOT 03 / NATURAL"}
        </text>
      </svg>
    </div>
  );
}

export function LotPlates() {
  return (
    <div className="lots__grid">
      {lots.map((lot) => (
        <article className="lot" key={lot.index}>
          <Parallax distance={48} className="lot__index">
            <span aria-hidden="true">{lot.index}</span>
          </Parallax>

          <ImageReveal direction="right" className="lot__reveal" duration={950}>
            <div className={`bag bag--${lot.variant}`}>
              <span className="bag__fold" aria-hidden="true" />
              <BagArt variant={lot.variant} />
              <div className="bag__label">
                <span className="bag__brand">SLOW BURN</span>
                <span className="bag__name">{lot.name}</span>
                <span className="bag__origin">{lot.origin}</span>
                <span className="bag__process">{lot.process}</span>
                <span className="bag__band" aria-hidden="true" />
                <span className="bag__alt">{lot.altitude}</span>
                <span className="bag__date">{lot.date}</span>
              </div>
            </div>
          </ImageReveal>

          <p className="lot__line">{lot.line}</p>
        </article>
      ))}
    </div>
  );
}
