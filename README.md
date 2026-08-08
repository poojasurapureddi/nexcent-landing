# Nexcent Landing Page

A pixel-close recreation of the "Nexcent" Figma landing page, built as a
production-style Next.js application.

## Stack

- **Framework:** Next.js 14 (App Router, Server Components)
- **Language:** TypeScript
- **UI:** React 18
- **Styling:** Tailwind CSS

## Architecture

- `app/` — routing, root layout, and the page composition. `page.tsx`
  only assembles section components; it holds no copy.
- `components/layout/` — `Header` and `Footer`, shared across the page.
- `components/sections/` — one component per landing-page section
  (`Hero`, `Clients`, `Community`, `FeatureSplit`, `Stats`,
  `Testimonial`, `Blog`). `FeatureSplit` is reused for both
  image/text story sections since they share one layout.
- `components/ui/` — small reusable primitives (`Button`, `Logo`).
- `data/*.json` — all page content (headings, copy, links, stats,
  icons, image paths). Components import their JSON and render it;
  no text is hardcoded inside a component.
- `lib/types.ts` — TypeScript interfaces describing the shape of each
  JSON content file, so content and components stay in sync.
- `lib/icon-map.ts` — maps icon name strings from JSON to `lucide-react`
  components, keeping data files framework-agnostic.
- `public/illustrations/` — placeholder SVG illustrations standing in
  for the Figma artwork/exports. Swap these files for real exported
  assets from Figma (same filenames) to match the design exactly.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Notes for reviewers

- Every section is a **server component** — no `"use client"` is used,
  so the whole page is SSR/RSC by default. The only client-side
  interaction (mobile nav) uses a native `<details>` disclosure, so it
  needs no JavaScript hook-up.
- Responsive breakpoints follow Tailwind's default scale (`sm`, `lg`)
  and were checked at mobile, tablet, and desktop widths.
- Illustrations are placeholders (see above) — everything else
  (copy, structure, colors, spacing) follows the provided Figma
  screenshots.
