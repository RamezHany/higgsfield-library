![Higgsfield Motion library banner](.github/assets/banner.svg)

[![License: MIT](https://img.shields.io/badge/license-MIT-ff4b1f?style=flat-square)](https://opensource.org/licenses/MIT) [![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square)](https://nextjs.org/) [![Live demo](https://img.shields.io/badge/live-demo-ff4b1f?style=flat-square)](https://ramezhany.github.io/higgsfield-library/) [![Sponsor](https://img.shields.io/badge/sponsor-support-ff4b1f?style=flat-square)](https://github.com/sponsors/RamezHany)

# Motion library

Our own animation library and showcase sites, built from techniques in the sites we collected. No code, images, or assets are copied wholesale.

## Attribution

Any component taken from someone else must include a link to that component's original source, next to the component in the docs and in the code comments.

Version 0.1 contains only original implementations. No component, image, or asset was borrowed. The links under "Techniques studied" point to documentation of ideas and visual patterns; they are not sources of copied code.

## Source catalog

- `references/higgsfield-library-review.csv` — 43 repos of sites and games built with or using Higgsfield.
- `references/higgsfield-kits-and-clones.csv` — 12 kits, skills, and alternatives.
- `references/higgsfield-worthy-repos.csv` — same 43 repos without the library-pick column.

The review file and the worthy file contain the same repo data. The library-pick column is empty. Nothing was marked yet. The kits file lists generators and prompt packs, not sites to imitate.

## Packages

| Path | What it is |
| --- | --- |
| `packages/higgsfield-motion` | `@higgsfield/motion` — reusable hooks, effects, and stylesheet |
| `apps/web` | Live docs at `/docs` and the showcase index at `/` |

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run typecheck
npm test
npm run build
```

The library is linked into the web app through npm workspaces. It is not published to a registry. Do not publish or deploy without saying so in the session.

## Use in another Next.js site

After the package is published:

```bash
npm install @higgsfield/motion
```

```tsx
// app/layout.tsx
import "@higgsfield/motion/styles.css";
```

```tsx
// app/page.tsx
import { Reveal, TextReveal, PinnedSection } from "@higgsfield/motion";

<Reveal as="h1" variant="up">Built to move</Reveal>
<TextReveal text="Every frame earns its place" split="chars" stagger={30} />
<PinnedSection length="150vh">
  {(progress) => <h2>{(progress * 100).toFixed(0)}%</h2>}
</PinnedSection>
```

Every effect is a client component. Hooks and effects are SSR-safe and honor `prefers-reduced-motion`.

## API

| API | Kind | What it does |
| --- | --- | --- |
| `useScrollProgress` | hook | 0–1 progress of an element through the viewport |
| `useInView` | hook | viewport entry with threshold and once options |
| `useReducedMotion` | hook | live reduced-motion preference |
| `clamp`, `lerp`, `mapRange`, `progressBetween`, `easeOutCubic` | utilities | numeric helpers used by the effects |
| `ScrollScrub` | component | headless progress via render prop and `--hf-progress` |
| `Reveal` | component | directional, scale, blur, or clip reveal on entry |
| `Parallax` | component | x/y offset driven by scroll |
| `PinnedSection` | component | sticky full-viewport stage with progress |
| `TextReveal` | component | word or character staging, on entry or on scroll |
| `ImageReveal` | component | clip-edge reveal with slight scale |
| `VideoScrub` | component | scroll position drives a video playhead |
| `FrameSequence` | component | canvas image-sequence scrub |

Full props, code samples, and live demos: `/docs`.

## Techniques studied

| Technique | Our implementation | Reference documentation |
| --- | --- | --- |
| Scroll-scrub video with matched first frame and frequent keyframes | `VideoScrub` | [Arko build notes](https://github.com/midudev/mcp-higgsfield-landing), [Flight build notes](https://github.com/Moh4696/How-I-built-Flight-Website), [Comet design notes](https://github.com/ankitstage21/comet-to-the-moon) |
| Canvas frame sequence for the "3D scroll" look | `FrameSequence` | [Comet design notes](https://github.com/ankitstage21/comet-to-the-moon), [gb-website](https://github.com/adi26nova12/gb-website) |
| Pinned cinematic chapters and lift-off handoff | `PinnedSection` | [Ferrow detail sheet](https://sam1983aing.github.io/ferrow-3d-landing/detail-sheet/), [CERAMM](https://github.com/nadergerges/ceramm_website) |
| Scroll reveal and staged copy | `Reveal`, `TextReveal` | [Ferrow detail sheet](https://sam1983aing.github.io/ferrow-3d-landing/detail-sheet/), [Arko](https://github.com/midudev/mcp-higgsfield-landing) |
| Two-layer parallax | `Parallax` | [MontsViet](https://github.com/MichelPogossian/MontsViet) |
| Clip-edge product reveal | `ImageReveal` | [Comet](https://github.com/ankitstage21/comet-to-the-moon), [Shehwaz transport](https://github.com/Shehwaz81/shehwaz-transport) |
| Reduced-motion and poster fallbacks | all effects | [Arko](https://github.com/midudev/mcp-higgsfield-landing), [Comet](https://github.com/ankitstage21/comet-to-the-moon) |

The kits and prompt packs in `references/higgsfield-kits-and-clones.csv` generate sites. They are tooling notes, not design references.

## Visual direction

The showcase index takes its structure from the [GSAP homepage](https://gsap.com/): oversized headline, a tools grid, and a showcase wall. Our treatment uses a near-black canvas, one signal accent, hard rules, and short factual copy. No generic gradients, glow, purple SaaS styling, or filler text.

## Planned showcases (Next.js, Vercel)

This topic is a trend. The brands below are examples, not a limit. Add more showcases freely, especially trending brand and site types.

Examples:

1. Marketing company
2. Pen brand
3. Clothing brand
4. Stickers brand

The current index previews eight directions: marketing studio, pen brand, clothing brand, sticker brand, architecture studio, coffee roaster, sneaker label, and music festival.

Each showcase can be its own repo. Target feel: the GSAP site, scroll-driven cinematic motion, polished and not generic.

## Running the showcases

Every showcase is a Next.js app in this workspace so each one imports the library directly. They can be split into separate repos under RamezHany later without changing their code.

| App | Brand | Run |
| --- | --- | --- |
| `@higgsfield/showcase-marketing` | FIELDWORK | `npm run dev -w @higgsfield/showcase-marketing` |
| `@higgsfield/showcase-pen` | NIB / 01 | `npm run dev -w @higgsfield/showcase-pen` |
| `@higgsfield/showcase-clothing` | FORM & SEAM | `npm run dev -w @higgsfield/showcase-clothing` |
| `@higgsfield/showcase-stickers` | PACK OF TEN | `npm run dev -w @higgsfield/showcase-stickers` |
| `@higgsfield/showcase-architecture` | AXIS | `npm run dev -w @higgsfield/showcase-architecture` |
| `@higgsfield/showcase-coffee` | SLOW BURN | `npm run dev -w @higgsfield/showcase-coffee` |
| `@higgsfield/showcase-sneaker` | GROUNDWORK | `npm run dev -w @higgsfield/showcase-sneaker` |
| `@higgsfield/showcase-festival` | FREQUENCY | `npm run dev -w @higgsfield/showcase-festival` |
| `@higgsfield/showcase-perfume` | NOIR / 07 | `npm run dev -w @higgsfield/showcase-perfume` |
| `@higgsfield/showcase-skincare` | SKIN / 04 | `npm run dev -w @higgsfield/showcase-skincare` |
| `@higgsfield/showcase-watch` | MERIDIAN | `npm run dev -w @higgsfield/showcase-watch` |
| `@higgsfield/showcase-car` | VOLT / 01 | `npm run dev -w @higgsfield/showcase-car` |
| `@higgsfield/showcase-fintech` | LEDGER | `npm run dev -w @higgsfield/showcase-fintech` |
| `@higgsfield/showcase-travel` | NORTH / SOUTH | `npm run dev -w @higgsfield/showcase-travel` |
| `@higgsfield/showcase-realestate` | PLAN / 01 | `npm run dev -w @higgsfield/showcase-realestate` |
| `@higgsfield/showcase-restaurant` | TABLE / NINE | `npm run dev -w @higgsfield/showcase-restaurant` |
| `@higgsfield/showcase-bakery` | CRUMB / 06 | `npm run dev -w @higgsfield/showcase-bakery` |
| `@higgsfield/showcase-jewelry` | AUREL | `npm run dev -w @higgsfield/showcase-jewelry` |
| `@higgsfield/showcase-furniture` | JOIN / 03 | `npm run dev -w @higgsfield/showcase-furniture` |
| `@higgsfield/showcase-skate` | CURB | `npm run dev -w @higgsfield/showcase-skate` |
| `@higgsfield/showcase-gaming` | PIXEL / FORGE | `npm run dev -w @higgsfield/showcase-gaming` |
| `@higgsfield/showcase-photography` | STILL / HERE | `npm run dev -w @higgsfield/showcase-photography` |
| `@higgsfield/showcase-record` | SIDE A | `npm run dev -w @higgsfield/showcase-record` |
| `@higgsfield/showcase-fitness` | REP / 01 | `npm run dev -w @higgsfield/showcase-fitness` |
| `@higgsfield/showcase-tea` | STEEP / 12 | `npm run dev -w @higgsfield/showcase-tea` |
| `@higgsfield/showcase-bookstore` | MARGIN | `npm run dev -w @higgsfield/showcase-bookstore` |
| `@higgsfield/showcase-eyewear` | FRAME / 02 | `npm run dev -w @higgsfield/showcase-eyewear` |
| `@higgsfield/showcase-headphones` | AURAL / 9 | `npm run dev -w @higgsfield/showcase-headphones` |
| `@higgsfield/showcase-florist` | STEM / 05 | `npm run dev -w @higgsfield/showcase-florist` |
| `@higgsfield/showcase-juice` | PULP / 3 | `npm run dev -w @higgsfield/showcase-juice` |
| `@higgsfield/showcase-designstudio` | GRID / 08 | `npm run dev -w @higgsfield/showcase-designstudio` |
| `@higgsfield/showcase-magazine` | SECTION | `npm run dev -w @higgsfield/showcase-magazine` |

Use `npm run dev:all` to start every app, or `npm run build` to build all workspaces. Every showcase uses CSS-only visuals; no external images, fonts, or video assets.

Do not use the restricted brand name anywhere in the library, docs, showcases, repo description, or UI.

## Workflow

Work in small pull requests, one concern per pull request. Merge each when it is ready so the branch stays clean. Do not publish or deploy without saying so in the session.
