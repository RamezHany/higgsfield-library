# REP / 01

A Next.js App Router showcase for a Brooklyn training gym. The page is a session in scroll form: an oversized statement, a rep counter that fills an eight-station bar path, a pinned clock that moves from warm-up to work to conditioning, three drawn plates from the floor, and a particulars table.

Everything visible is drawn in CSS — the bar path, station map, coach grid, and session clock. No images, fonts, video, or external assets are loaded.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-fitness
npm run build -w @higgsfield/showcase-fitness
npm run typecheck -w @higgsfield/showcase-fitness
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the typed opening and headings, `ScrollScrub` for the rep count, `PinnedSection` for the three-phase set sequence, `ImageReveal` for the floor plates, and `Parallax` for the oversized floor number. All effects honor `prefers-reduced-motion`.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
