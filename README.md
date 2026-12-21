# PitAI website

Landing page for [PitAI](https://github.com/polekkieee/f1-strategy-app),
the AI race-engineer dash for F1 25. English, dark motorsport design
matching the dash: near-black, teal accent, radical calm.

Built with Next.js (App Router), TypeScript and Tailwind CSS v4.
No CMS, no analytics, no tracking — one static page with a built-in
dash mockup.

## Local development

```sh
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```sh
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

## Deploy on Vercel

1. Import this repository in Vercel (framework preset: Next.js,
   no build settings to change).
2. Optional: set `NEXT_PUBLIC_SITE_URL` to the production URL
   (see `.env.example`) so canonical/Open Graph metadata resolve
   to the right domain.
3. Deploy. Every push to `main` ships automatically.

## Structure

- `src/app/page.tsx` — the whole landing page (hero, features,
  how it works, roadmap, FAQ, CTA)
- `src/components/DashMockup.tsx` — animated dash mockup
  (respects `prefers-reduced-motion`)
- `src/app/layout.tsx` — SEO/Open Graph metadata
- `src/app/opengraph-image.tsx` — generated social card
- `src/app/icon.svg` — favicon

PitAI is an independent fan project and is not affiliated with
Formula 1, the FIA, EA or Codemasters.
