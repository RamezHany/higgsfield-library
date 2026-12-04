# ARCHIVE

A Next.js App Router showcase for a fictional design museum in Rotterdam. The page is built as an exhibition visit: a typed opening statement, a pinned walk through galleries 01/02/03, three catalogue plates drawn from type and rules, and a practical visit ledger.

Everything visible is drawn in CSS. The objects in the galleries and on the plates are compositions of borders, solid blocks and type. No external images, fonts, video or other assets are loaded.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-museum
npm run build -w @higgsfield/showcase-museum
npm run typecheck -w @higgsfield/showcase-museum
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the editorial type, `PinnedSection` for the walk through the three halls, `ImageReveal` for the artefact plates, and `Parallax` for the oversized catalogue numeral. Scroll progress drives the corridor travel, the hall readout and the progress rail directly, without an animation runtime. All effects honour `prefers-reduced-motion`.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
