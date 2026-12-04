# TABLE / NINE

A Next.js App Router showcase for a nine-course tasting room. The page follows one service: an opening statement, a pinned sequence through cocktail, first, main, and dessert, four menu cards, and a short service ledger.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-restaurant
npm run build -w @higgsfield/showcase-restaurant
npm run typecheck -w @higgsfield/showcase-restaurant
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the opening, `PinnedSection` for the four-part service, `ImageReveal` for the menu cards, `Parallax` for the card numbers, and `useScrollProgress` for the service rail. Every plate is drawn in CSS. No images, fonts, video, or external assets are loaded.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
