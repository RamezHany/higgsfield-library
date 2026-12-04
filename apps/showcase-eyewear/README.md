# FRAME / 02

A Next.js 16 App Router showcase for an eyewear maker, built on `@higgsfield/motion`.

All code and art direction in this app are original. The layout, copy, type system, and CSS-only visuals were written for this showcase. No components, images, fonts, or design ideas were borrowed from anywhere, so no source links are needed.

## What is here

- A word-split hero statement with `TextReveal`, supported by hard-ruled `Reveal` blocks and a CSS frame front.
- A scroll-scrubbed turntable: `ScrollScrub` rotates a flat CSS frame silhouette through front, three-quarter, and profile angles with a live degree readout.
- A pinned acetate / lens / fit chapter: `PinnedSection` drives three specs, a progress rail, and the active chapter copy.
- A temple story: `ImageReveal` uncovers three CSS plates while `Parallax` drifts an outlined collection numeral behind them.
- A specification table with the real numbers: 9 mm acetate, 42 mm lens, 22 g, collection 02.

No external images, fonts, video, or assets are used. Every visual is built from flat CSS solids, rules, and shapes; the only accent is cobalt blue.

## Run

```bash
npm run dev -w @higgsfield/showcase-eyewear
```

Other scripts: `build`, `start`, `typecheck`.
