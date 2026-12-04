# SIDE A

A Next.js App Router showcase for a Chicago record label. The page is a sleeve-note in motion: an oversized statement, a pinned turntable that turns and flips from side A to side B, a scroll-scrubbed running order, three drawn sleeves, and a catalogue ledger.

Everything visible is drawn in CSS — the platter, groove rings, tonearm, waveform, and sleeve artwork. No images, fonts, video, or external assets are loaded.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-record
npm run build -w @higgsfield/showcase-record
npm run typecheck -w @higgsfield/showcase-record
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the typed opening and headings, `PinnedSection` for the turntable chapter, `ScrollScrub` for the track timeline, `ImageReveal` for the sleeve plates, and `Parallax` for the oversized catalogue numeral. All effects honor `prefers-reduced-motion`.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
