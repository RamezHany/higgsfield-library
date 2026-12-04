# HABITAT

A Next.js 16 App Router showcase for a smart home company, built on `@higgsfield/motion`.

All code, copy, and art direction in this app are original. The layout, type system, product names, device list, and CSS-only room drawings were written for this showcase. No components, images, fonts, or design ideas were borrowed from anywhere, so no source links are needed.

## What is here

- A word-split hero statement with `TextReveal` and ruled `Reveal` blocks, plus a CSS house elevation with three rooms and one mesh node.
- A pinned day cycle: `PinnedSection` holds the stage while MORNING / EVENING / AWAY layers cross-fade, the sun rises, the lamp opens, and a scene clock advances with progress.
- A device story: `ImageReveal` uncovers three CSS device plates while `Parallax` drifts an outlined scene numeral behind them.
- A local-control scrub: `ScrollScrub` links twelve named devices to a Thread mesh and counts the nodes as they join.
- A specification table carrying the real copy: 12 devices, 03 scenes, local control, 2.4 GHz Thread.

No external images, fonts, video, or assets are used. Every visual is built from flat CSS solids, rules, and shapes. The palette is off-white, black, and a single cobalt accent; there are no gradients, glows, or shadows.

## Run

```bash
npm run dev -w @higgsfield/showcase-smarthome
```

Other scripts: `build`, `start`, `typecheck`.
