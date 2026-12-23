# PitAI website

Landing page for PitAI, the AI race engineer for F1 25 — currently
in development. The page tells that story and collects beta signups
by email. English, dark motorsport design: near-black, teal accent,
radical calm.

Built with Next.js (App Router), TypeScript and Tailwind CSS v4.
Animated telemetry hero, an interactive quali RUN? calculator demo,
scroll-triggered visuals — all respecting `prefers-reduced-motion`.
Analytics: Umami (privacy-friendly, no cookies).

Live: https://pitai.sampolak.nl (pushes to `main` auto-deploy)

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
2. In [Resend API keys](https://resend.com/api-keys), create a
   dedicated API key with full access (adding contacts to an
   audience needs more than sending access).
3. In Vercel (project `pitai-website` → Settings → Environment
   Variables), set:
   - `RESEND_API_KEY` — the API key
   - `RESEND_AUDIENCE_ID` — the audience ID
   - `RESEND_FROM_EMAIL` — welcome-email sender on the verified
     domain, e.g. `PitAI <beta@pitai.sampolak.nl>`
4. Redeploy (Vercel → Deployments → ⋯ → Redeploy, or push any commit).

Signups then appear under Resend → Audiences → PitAI beta. The route
validates emails server-side, has a honeypot field and a basic
in-memory rate limit (5 attempts / 10 min / IP, per serverless
instance).

## Email templates

`src/lib/email-templates.mjs` holds the Resend templates — dark
motorsport design matching the site, table layout with inline CSS,
no images, plain-text part always included:

- `welcomeEmail()` — transactional, sent automatically on signup
  (wired into `src/lib/beta-core.mjs`). No unsubscribe placeholder.
- `betaLaunchEmail({ ctaUrl, version })` — for the beta-open
  announcement as a Resend Broadcast.
- `devUpdateEmail({ headline, intro, bullets })` — short update
  broadcast. Keep these rare; the list was promised no newsletter.

Preview any of them by opening `emails/preview-welcome.html`,
`emails/preview-beta-launch.html` or `emails/preview-dev-update.html`
in a browser. Regenerate after editing the templates:

```sh
node -e "import('./src/lib/email-templates.mjs').then(async m => { const fs = await import('node:fs'); fs.writeFileSync('emails/preview-welcome.html', m.welcomeEmail().html); fs.writeFileSync('emails/preview-beta-launch.html', m.betaLaunchEmail().html); })"
```

To send the beta-launch mail: Resend → Broadcasts → Create, pick the
PitAI beta audience, paste the HTML from
`emails/preview-beta-launch.html` into the editor (or use the
template function's output), set the subject to "The PitAI beta is
open" and the sender to `PitAI <beta@pitai.sampolak.nl>`. The footer
contains `{{{RESEND_UNSUBSCRIBE_URL}}}`, which Resend replaces with
a per-contact unsubscribe link — do not remove it, and never put it
in the transactional welcome mail.

Deliverability notes: links only ever point to pitai.sampolak.nl,
there are no images or shorteners, and subject lines stay honest.
If mail lands in spam, check the domain's DKIM/SPF/DMARC status in
Resend first — authentication beats template tweaks.

## Analytics (Umami)

Umami tracks pageviews and a few events: `beta-signup` (with
`location`: hero/footer), `beta-signup-error`, `cta-klik`,
`nav-klik`, `github-klik` and `quali-demo-interactie`. No email
addresses or other PII ever go into an event.

The tracker loads through our own domain: `/stats/script.js` rewrites
to Umami Cloud, and events post to `/stats/api/send`, a route handler
that forwards the visitor IP so geolocation shows the visitor, not
Vercel. The website ID for pitai.sampolak.nl is the default in
`src/app/layout.tsx` (it is not a secret; it sits in public HTML), so
tracking works out of the box after deploy. Override with
`NEXT_PUBLIC_UMAMI_WEBSITE_ID` in Vercel to point at another Umami
website, or set it empty locally to disable tracking.

Check it live: open the Umami dashboard, pick the pitai.sampolak.nl
website, and watch Realtime while visiting the site — your visit and
any beta-signup/CTA events appear within seconds.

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
- `src/lib/email-templates.mjs` — Resend email templates
- `emails/` — browser previews of the email templates
- `src/app/layout.tsx` — SEO/Open Graph metadata
- `src/app/opengraph-image.tsx` — generated social card

PitAI is an independent project and is not affiliated with
Formula 1, the FIA, EA or Codemasters.
