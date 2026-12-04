# INSTITUTE

A Next.js App Router showcase for a fictional independent design school in Copenhagen. The page reads like a prospectus in motion: a typed opening statement, a pinned walk through three curriculum stages, a scroll-scrubbed term counter, three work sheets drawn from type and rules, and a practical application ledger.

Everything visible is drawn in CSS. The curriculum scene, the count display and the work sheets use type, 1px rules and solid blocks only. No external images, fonts, video or other assets are loaded.

## Run

From the workspace root:

```sh
npm run dev -w @higgsfield/showcase-university
npm run build -w @higgsfield/showcase-university
npm run typecheck -w @higgsfield/showcase-university
```

## Motion

Built with `@higgsfield/motion`: `TextReveal` and `Reveal` for the statements, `PinnedSection` for the foundations / studio / thesis stages, `ScrollScrub` for the term and week counter, `ImageReveal` for the work sheets, and `Parallax` for the oversized year. Progress drives the scene directly through render props and CSS variables, with no animation runtime. All effects honour `prefers-reduced-motion`.

## Originality

All code, copy, and art direction in this app are original and were written for this showcase. No borrowed components or ideas are used, so no source links or attributions are needed.
