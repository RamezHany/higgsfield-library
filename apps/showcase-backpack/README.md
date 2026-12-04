# CARRY / 04

A Next.js App Router showcase for a small backpack workshop. The page is a product manual in scroll form: an oversized opening statement, a pinned section that opens the main, laptop, and pocket compartments in sequence, three material plates drawn entirely in CSS, and a particulars table.

No images, fonts, video, or external assets are loaded. The pack elevation, weave, ripstop grid, buckle, and compartment diagrams are CSS and markup.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-backpack
npm run build -w @higgsfield/showcase-backpack
npm run typecheck -w @higgsfield/showcase-backpack
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the typed statement and headings, `PinnedSection` with a progress render prop for the three-compartment opening study, `ImageReveal` for the material plates, and `Parallax` for the oversized edition number. All effects honor `prefers-reduced-motion`.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
