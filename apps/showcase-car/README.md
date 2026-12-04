# VOLT / 01

A Next.js 16 App Router showcase for an electric car company, built on `@higgsfield/motion`.

All code and art direction in this app are original. The layout, copy, type system, and CSS-only visuals were written for this showcase. No components, images, fonts, or design ideas were borrowed from anywhere, so no source links are needed.

## What is here

- A character-split hero statement with `TextReveal` over a CSS-only car silhouette.
- A `ScrollScrub` section that turns scroll position into a speed readout, a range readout, and a driven line.
- A pinned chapter sequence — city, coast, night — where `PinnedSection` passes progress to a render function that crossfades three CSS scenes.
- Product plates built from CSS shapes and uncovered with `ImageReveal`, with a `Parallax` ghost wordmark behind them.
- A specification table with the real numbers: 3.4s to 100 km/h, 620 km range, 18 min 10–80%, 480 hp.

No external images, fonts, video, or assets are used. Every visual is built from flat CSS solids, rules, and shapes.

## Run

```bash
npm run dev -w @higgsfield/showcase-car
```

Other scripts: `build`, `start`, `typecheck`.
