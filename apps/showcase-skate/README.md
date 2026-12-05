# CURB

A Next.js 16 App Router showcase for a skateboard brand. Seven-ply maple decks, 52 mm wheels, and a team of six, tested on ledges, stairs, and bowls.

All code and art direction in this app are original. No components, images, ideas, or assets were borrowed from another source, so no source links or attribution are needed. Every visual is built from filled SVG drawings, CSS solids, rules, and type. Type is self-hosted through `next/font/google` (Archivo Black, Barlow, Space Mono).

## Run

```bash
npm run dev -w @higgsfield/showcase-skate
npm run typecheck -w @higgsfield/showcase-skate
```

The page composes `Reveal`, `TextReveal`, `ScrollScrub`, `PinnedSection`, `ImageReveal`, and `Parallax` from `@higgsfield/motion`. Effects honor `prefers-reduced-motion`.
