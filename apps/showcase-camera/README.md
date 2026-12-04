# LENS / 35

A Next.js 16 App Router showcase for a camera maker, built on `@higgsfield/motion`.

All code, copy, and art direction in this app are original. The layout, type system, product numbers, and CSS-only drawings were written for this showcase. No components, images, fonts, or design ideas were borrowed from anywhere, so no source links are needed.

## What is here

- A word-split hero statement with `TextReveal` and ruled `Reveal` blocks, plus a CSS camera drawing with shell, prism, dial, grip, mount, and glass.
- A scroll-scrubbed aperture: `ScrollScrub` closes eight CSS iris leaves from f/1.4 to f/16, twists the leaves, and steps the relative-light readout through every stop.
- A pinned teardown: `PinnedSection` holds the stage while the BODY / GLASS / GRIP chapters advance a progress rail and move the cutaway drawing.
- A bench story: `ImageReveal` uncovers three CSS plates while `Parallax` drifts an outlined series numeral behind them.
- A specification table carrying the real copy: 35 mm sensor, 24 MP, 05 primes, 620 g body.

No external images, fonts, video, or assets are used. Every visual is built from flat CSS solids, rules, and shapes. The palette is black, ivory, and a single amber accent; there are no gradients, glows, or shadows.

## Run

```bash
npm run dev -w @higgsfield/showcase-camera
```

Other scripts: `build`, `start`, `typecheck`.
