# PitAI website

Landing page for PitAI, the AI race engineer for F1 25 — currently
in development. The page tells that story and collects beta signups
by email. English, dark motorsport design: near-black, teal accent,
radical calm.

Built with Next.js (App Router), TypeScript and Tailwind CSS v4.
Animated telemetry hero, an interactive quali RUN? calculator demo,
scroll-triggered visuals — all respecting `prefers-reduced-motion`.
No analytics, no tracking.

Live: https://pitai-website.vercel.app (pushes to `main` auto-deploy)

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
npm test           # beta-signup logic tests (node --test)
```

## Beta signup (Resend)

The form posts to `POST /api/beta`, which creates a contact in a
Resend Audience. Until the env vars below are set, the route returns
an honest 503 and the form tells visitors signup is not open yet —
it never fakes success.

To activate:

1. In [Resend](https://resend.com/audiences), create an **Audience**
   (e.g. "PitAI beta") and copy its ID.
2. In [Resend API keys](https://resend.com/api-keys), create an API
   key with sending access.
3. In Vercel (project `pitai-website` → Settings → Environment
   Variables), set:
   - `RESEND_API_KEY` — the API key
   - `RESEND_AUDIENCE_ID` — the audience ID
   - `RESEND_FROM_EMAIL` — optional welcome-email sender, requires a
     verified domain in Resend, e.g. `PitAI <beta@yourdomain.com>`
4. Redeploy (Vercel → Deployments → ⋯ → Redeploy, or push any commit).

Signups then appear under Resend → Audiences → PitAI beta. The route
validates emails server-side, has a honeypot field and a basic
in-memory rate limit (5 attempts / 10 min / IP, per serverless
instance).

## Deploy on Vercel

Already linked: every push to `main` ships automatically. Optional:
set `NEXT_PUBLIC_SITE_URL` to the production URL (see
`.env.example`) so canonical/Open Graph metadata resolve correctly.

## Structure

- `src/app/page.tsx` — the landing page (hero, features, demo,
  how it works, roadmap, FAQ, beta CTA)
- `src/components/TelemetryHero.tsx` — animated telemetry traces +
  engineer-call ticker
- `src/components/QualiDemo.tsx` — interactive RUN? slack calculator
  (simplified demo, assumed constants labelled)
- `src/components/BetaForm.tsx` — beta signup form
- `src/components/Visuals.tsx` — scroll-triggered tyre bars, gap
  chart, circuit line, reveal wrapper
- `src/app/api/beta/route.ts` — signup endpoint (thin wrapper)
- `src/lib/beta-core.mjs` — testable signup logic
- `src/app/layout.tsx` — SEO/Open Graph metadata
- `src/app/opengraph-image.tsx` — generated social card

PitAI is an independent project and is not affiliated with
Formula 1, the FIA, EA or Codemasters.
