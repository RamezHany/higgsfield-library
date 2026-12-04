# SPOKE

A Next.js 16 App Router showcase for a bicycle brand, built on `@higgsfield/motion`.

All code, copy, and art direction in this app are original. The layout, type system, wording, and CSS-only visuals were written for this showcase. No components, images, fonts, or design ideas were borrowed from anywhere, so no source links are needed.

## What is here

- An oversized character-split hero statement with `TextReveal` over a CSS-only side-profile bicycle.
- A `ScrollScrub` section that turns scroll position into 0–360° of wheel rotation, with a live degree readout and distance/cassette figures.
- A pinned frame / drive / trail chapter sequence where `PinnedSection` passes progress to a render function that swaps three CSS scenes.
- Product plates drawn entirely with CSS clip paths and uncovered with `ImageReveal`, behind a `Parallax` ghost wordmark.
- A specification table with the real numbers: 6061 aluminium, 11 kg, 22 speeds, and 2026 geometry.

No external images, fonts, video, or assets are used. Every visual is built from flat CSS solids, rules, and shapes.

## Run

```bash
npm run dev -w @higgsfield/showcase-bicycle
```

Other scripts: `build`, `start`, `typecheck`.
