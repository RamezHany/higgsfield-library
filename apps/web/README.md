# Higgsfield Motion — web app

The documentation site and showcase index for `@higgsfield/motion`.

## Art and attribution

All code, copy, illustration and art direction in this app are original. The
showcase thumbnails are generated in code as inline SVG (`components/showcase-thumbnail.tsx`)
from each brand's own wordmark, category and accent colour. The live demos draw their
own art locally. No screenshots, stock images, icon sets, fonts or component libraries
were copied from another source, so there is no third-party attribution to make.

Type is self-hosted at build time with `next/font/google`: Space Grotesk (display),
Inter (text) and IBM Plex Mono (labels and code). The site is a static export and keeps
the `/higgsfield-library` base path used by GitHub Pages.

## Commands

- `npm run dev -w @higgsfield/web`
- `npm run typecheck -w @higgsfield/web`
- `npm run build -w @higgsfield/web`
