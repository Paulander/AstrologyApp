# Astrology Match

A complete local MVP for a no-account astrology compatibility micro-SaaS. Users create a match, receive a deterministic compatibility score, moon phase visualization, synastry-style table, vertical 9:16 share card, optional premium themes, and an optional PDF report.

The app is entertainment-only. It uses a deterministic pseudo-astrology engine that can later be swapped for a real ephemeris.

## Features

- Free unlimited local matches with score, verdict, moon visualization, and synastry table
- Fallback mode when exact birth data is missing
- Watermarked 9:16 SVG share card download
- AI Art Studio with 8 hardcoded provider-ready prompt scenarios and local deterministic art generation
- One-time Stripe Checkout hooks for:
  - Celestial Customization Pack, $1.99
  - Sacred Mirror Synastry Report, $4.99
- Demo unlocks when Stripe env vars are absent
- Premium card themes and unwatermarked card after customization unlock
- Downloadable PDF report after report unlock
- Local persistence in `.data/matches.json`
- Data deletion form and route
- Privacy, terms, and disclaimer pages
- Adapter seams for social/profile resolution and background/image generation

## Setup

```bash
npm install
cp .env.example .env.local
npm run db:push
npm run dev
```

Open http://localhost:3000.

## Environment

The app works without API keys. If Stripe is not configured, checkout buttons route to demo unlocks.

Optional Stripe variables:

```bash
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
STRIPE_CUSTOMIZATION_PRICE_ID=
STRIPE_REPORT_PRICE_ID=
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SHARE_CTA=cosmicmatch.app
OPENAI_API_KEY=
GEMINI_API_KEY=
IMAGE_PROVIDER=local
```

Stripe webhook endpoint:

```text
/api/stripe/webhook
```

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run test
npm run db:push
```

`db:push` and `db:migrate` prepare the local `.data` directory. This MVP uses file-backed JSON persistence to avoid blocking the demo on a hosted database or native SQLite dependency.

## Architecture

- `src/lib/astrology/engine.ts`: deterministic pseudo-astrology engine
- `src/lib/storage.ts`: local persistence and minimal data retention
- `src/lib/payments.ts`: Stripe Checkout plus demo-mode fallback
- `src/lib/share-card.ts`: server-rendered 9:16 SVG card
- `src/lib/ai-art.ts`: AI-art scenario catalog, prompt builder, and local SVG background generator
- `src/lib/report.ts`: local PDF generation with `pdf-lib`
- `src/lib/social/resolvers.ts`: manual and mock profile resolver adapters
- `src/lib/backgrounds.ts`: deterministic local background adapter and external stub

## Privacy Notes

Profile or bio text is used only for initial calculation and is not stored. Stored records include submitted names/handles, optional birth data, optional avatar URLs, generated result JSON, and unlock flags. Use `/delete` to remove a local match record.

## AI Art Studio

The result page includes an AI Art Studio dropdown with 8 scenario prompts: Lunar Noir, Cosmic Receipts, Twin Moon Oracle, Velvet Observatory, Synastry Lab, Eclipse Afterparty, Astral Minimal, and Mythic Gold Chart. In local demo mode the card art is generated deterministically as SVG so the app works without API keys. The generated prompt can be copied into OpenAI, Gemini/Nano Banana, Replicate, Stability, or a future provider adapter.

## Share Card Export

The MVP exports SVG cards. PNG export is the intended next step, either via server-side SVG rasterization or a browser-side canvas pipeline.
