# TEMPO

A Next.js App Router showcase for a London running club. The page is a route in scroll form: an oversized 06:30 statement, a scroll-scrubbed pace panel and CSS route line, pinned mile markers at 01 / 05 / 10, three CSS-drawn plates, and a particulars table.

No images, fonts, video, or external assets are loaded. The track, route map, elevation trace, bib, street grid, and twelve-week plan are CSS and markup.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-running
npm run build -w @higgsfield/showcase-running
npm run typecheck -w @higgsfield/showcase-running
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the typed statement and headings, `ScrollScrub` with a progress render prop for the pace and route line, `PinnedSection` for the three mile markers, `ImageReveal` for the plates, and `Parallax` for the oversized week count. All effects honor `prefers-reduced-motion`.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
