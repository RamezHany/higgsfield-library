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
| `@higgsfield/showcase-marketing` | Marketing studio | `npm run dev -w @higgsfield/showcase-marketing` |
| `@higgsfield/showcase-pen` | Pen brand | `npm run dev -w @higgsfield/showcase-pen` |
| `@higgsfield/showcase-clothing` | Clothing brand | `npm run dev -w @higgsfield/showcase-clothing` |
| `@higgsfield/showcase-stickers` | Sticker brand | `npm run dev -w @higgsfield/showcase-stickers` |
| `@higgsfield/showcase-architecture` | Architecture studio | `npm run dev -w @higgsfield/showcase-architecture` |
| `@higgsfield/showcase-coffee` | Coffee roaster | `npm run dev -w @higgsfield/showcase-coffee` |
| `@higgsfield/showcase-sneaker` | Sneaker label | `npm run dev -w @higgsfield/showcase-sneaker` |
| `@higgsfield/showcase-festival` | Music festival | `npm run dev -w @higgsfield/showcase-festival` |
| `@higgsfield/showcase-realestate` | Real estate studio | `npm run dev -w @higgsfield/showcase-realestate` |
| `@higgsfield/showcase-restaurant` | Restaurant | `npm run dev -w @higgsfield/showcase-restaurant` |
| `@higgsfield/showcase-perfume` | Perfume house | `npm run dev -w @higgsfield/showcase-perfume` |
| `@higgsfield/showcase-skincare` | Skincare lab | `npm run dev -w @higgsfield/showcase-skincare` |
| `@higgsfield/showcase-fintech` | Fintech app | `npm run dev -w @higgsfield/showcase-fintech` |
| `@higgsfield/showcase-travel` | Travel agency | `npm run dev -w @higgsfield/showcase-travel` |
| `@higgsfield/showcase-eyewear` | Eyewear maker | `npm run dev -w @higgsfield/showcase-eyewear` |
| `@higgsfield/showcase-headphones` | Headphones | `npm run dev -w @higgsfield/showcase-headphones` |
| `@higgsfield/showcase-furniture` | Furniture maker | `npm run dev -w @higgsfield/showcase-furniture` |
| `@higgsfield/showcase-skate` | Skate brand | `npm run dev -w @higgsfield/showcase-skate` |
| `@higgsfield/showcase-watch` | Watch brand | `npm run dev -w @higgsfield/showcase-watch` |
| `@higgsfield/showcase-car` | Electric car | `npm run dev -w @higgsfield/showcase-car` |
| `@higgsfield/showcase-bakery` | Bakery | `npm run dev -w @higgsfield/showcase-bakery` |
| `@higgsfield/showcase-jewelry` | Jewelry studio | `npm run dev -w @higgsfield/showcase-jewelry` |
| `@higgsfield/showcase-gaming` | Gaming studio | `npm run dev -w @higgsfield/showcase-gaming` |
| `@higgsfield/showcase-photography` | Photography portfolio | `npm run dev -w @higgsfield/showcase-photography` |
| `@higgsfield/showcase-record` | Record label | `npm run dev -w @higgsfield/showcase-record` |
| `@higgsfield/showcase-fitness` | Fitness gym | `npm run dev -w @higgsfield/showcase-fitness` |
| `@higgsfield/showcase-designstudio` | Design studio | `npm run dev -w @higgsfield/showcase-designstudio` |
| `@higgsfield/showcase-magazine` | Architecture magazine | `npm run dev -w @higgsfield/showcase-magazine` |
| `@higgsfield/showcase-florist` | Florist | `npm run dev -w @higgsfield/showcase-florist` |
| `@higgsfield/showcase-juice` | Juice brand | `npm run dev -w @higgsfield/showcase-juice` |
| `@higgsfield/showcase-tea` | Tea house | `npm run dev -w @higgsfield/showcase-tea` |
| `@higgsfield/showcase-bookstore` | Bookstore | `npm run dev -w @higgsfield/showcase-bookstore` |
| `@higgsfield/showcase-brewery` | Craft brewery | `npm run dev -w @higgsfield/showcase-brewery` |
| `@higgsfield/showcase-spirits` | Distillery | `npm run dev -w @higgsfield/showcase-spirits` |
| `@higgsfield/showcase-backpack` | Backpack maker | `npm run dev -w @higgsfield/showcase-backpack` |
| `@higgsfield/showcase-running` | Running club | `npm run dev -w @higgsfield/showcase-running` |
| `@higgsfield/showcase-interior` | Interior studio | `npm run dev -w @higgsfield/showcase-interior` |
| `@higgsfield/showcase-logistics` | Security company | `npm run dev -w @higgsfield/showcase-logistics` |
| `@higgsfield/showcase-cybersecurity` | Film studio | `npm run dev -w @higgsfield/showcase-cybersecurity` |
| `@higgsfield/showcase-film` | Makeup brand | `npm run dev -w @higgsfield/showcase-film` |
| `@higgsfield/showcase-makeup` | Hair salon | `npm run dev -w @higgsfield/showcase-makeup` |
| `@higgsfield/showcase-salon` | Pet brand | `npm run dev -w @higgsfield/showcase-salon` |
| `@higgsfield/showcase-pet` | Baby brand | `npm run dev -w @higgsfield/showcase-pet` |
| `@higgsfield/showcase-baby` | Candle studio | `npm run dev -w @higgsfield/showcase-baby` |
| `@higgsfield/showcase-candle` | Ceramics studio | `npm run dev -w @higgsfield/showcase-candle` |
| `@higgsfield/showcase-ceramics` | Plant shop | `npm run dev -w @higgsfield/showcase-ceramics` |
| `@higgsfield/showcase-plant` | Chocolate maker | `npm run dev -w @higgsfield/showcase-plant` |
| `@higgsfield/showcase-chocolate` | Ice cream brand | `npm run dev -w @higgsfield/showcase-chocolate` |
| `@higgsfield/showcase-icecream` | Hot sauce maker | `npm run dev -w @higgsfield/showcase-icecream` |
| `@higgsfield/showcase-hotsauce` | Camera maker | `npm run dev -w @higgsfield/showcase-hotsauce` |
| `@higgsfield/showcase-camera` | Smart home | `npm run dev -w @higgsfield/showcase-camera` |
| `@higgsfield/showcase-smarthome` | Design museum | `npm run dev -w @higgsfield/showcase-smarthome` |
| `@higgsfield/showcase-museum` | Design school | `npm run dev -w @higgsfield/showcase-museum` |
| `@higgsfield/showcase-university` | Bicycle brand | `npm run dev -w @higgsfield/showcase-university` |
| `@higgsfield/showcase-bicycle` | Outdoor gear | `npm run dev -w @higgsfield/showcase-bicycle` |
| `@higgsfield/showcase-outdoor` | Logistics company | `npm run dev -w @higgsfield/showcase-outdoor` |

Use `npm run dev:all` to start every app, or `npm run build` to build all workspaces. Every showcase uses CSS-only visuals; no external images, fonts, or video assets.

Do not use the restricted brand name anywhere in the library, docs, showcases, repo description, or UI.

## Workflow

Work in small pull requests, one concern per pull request. Merge each when it is ready so the branch stays clean. Do not publish or deploy without saying so in the session.
