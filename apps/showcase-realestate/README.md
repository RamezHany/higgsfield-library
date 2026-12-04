# PLAN / 01

A Next.js App Router showcase for a real estate studio. The page is a drawn argument: an oversized statement, a pinned drawing that moves from site to section to elevation, three measured plates, and a short particulars ledger.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-realestate
npm run build -w @higgsfield/showcase-realestate
npm run typecheck -w @higgsfield/showcase-realestate
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the typed opening, `PinnedSection` for the drawing sequence, `ImageReveal` for the plates, `Parallax` for the sheet numbers, and `useScrollProgress` for the particulars rail. All visuals are CSS. No images, fonts, video, or external assets are loaded.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
