# Barco Global Logistics website

Next.js 16 · TypeScript · Tailwind CSS 4. Built by Paralox Media.

## Status

| | |
|---|---|
| Build | **Review version.** Draft services, sectors and page copy are shown so BGL can approve them. A dark "Review version" bar appears on every page and search engines are blocked. |
| Enquiry delivery | **Not configured.** The form validates fully (client and server) but labels itself a demonstration and never shows "sent" until a delivery channel is set up. |
| Launch-ready? | **No.** Run `npm run launch-check` — it lists every blocker. See `BGL-CONFIRMATION-CHECKLIST.md`. |

## Run it

```bash
npm install
cp .env.example .env.local      # then fill in values
npm run dev                     # http://localhost:3000
npm run build && npm start      # production
```

Requires Node 20+.

## Where to edit

Everything visitors read lives in **`src/content/site.ts`** — copy, services, sectors, contact details, images and the privacy notice. Components never hold copy.

- Each service, sector and page block has `status: 'draft' | 'confirmed'`. Drafts show only in review mode. Change to `'confirmed'` once BGL approves the wording.
- `contact` — phone, email, WhatsApp, address. Empty values stay hidden; click-to-call, email and WhatsApp links appear automatically once filled.
- `insights` — add reviewed articles here; the home section, `/insights` and article pages appear only when the list has entries.
- `privacy.approved` — set to `true` once BGL approves the notice (the live site hides `/privacy` until then).
- Logo files are in `public/brand/` — the supplied master artwork, never retyped.
- Photos are in `public/images/` (WebP, 1600 px). Replace a file and update its `alt` in `images`.

## Going live

1. Confirm content in `src/content/site.ts` (see checklist).
2. Set environment variables on the host:
   - `NEXT_PUBLIC_SITE_MODE` — live by default; set to `review` only for a review build
   - `NEXT_PUBLIC_SITE_URL` — the final domain, e.g. `https://barco.lk` (defaults to the Vercel production domain)
   - **Delivery — one or both:**
     - Email via Resend: `RESEND_API_KEY`, `ENQUIRY_FROM` (a verified sender on BGL's domain), `ENQUIRY_TO` (comma-separated inboxes)
     - CRM/automation webhook: `ENQUIRY_WEBHOOK_URL` (+ optional `ENQUIRY_WEBHOOK_SECRET`, sent as `X-BGL-Signature`). Receives `{ source, receivedAt, enquiry }` as JSON — works with HubSpot, Zoho, Make, Zapier or n8n.
   - Optional spam challenge: `NEXT_PUBLIC_TURNSTILE_SITE_KEY` + `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile).
3. `npm run launch-check` must pass.
4. Deploy (Vercel recommended: import the repo, add the variables, deploy). Any Node host running `npm run build && npm start` works.
5. Send one real test enquiry of each type and confirm it arrives.

Secrets are server-only. Never prefix them with `NEXT_PUBLIC_`.

## How the enquiry form works

- Three types: quote, general, partnership. Each shows only its relevant fields; no shipment-tracking field.
- `/contact?type=quote&service=air-freight` preselects the type and service — every service page links this way.
- Validation rules live in `src/lib/enquiry.ts`, shared by the form and the server (`src/app/api/enquiry/route.ts`).
- Spam protection: hidden honeypot field, minimum fill time (3 s), per-IP rate limit (5 per 10 min, per server instance — on multi-instance hosting add a WAF or shared limiter), payload size cap, optional Turnstile.
- Success is shown **only** after the server confirms every configured channel accepted the enquiry. Failures keep the visitor's details in the form.
- The form asks the server whether delivery is configured, so adding credentials after a build takes effect without code changes.

## Static review preview

`npm run build:preview` produces a static copy in `out/` (no server; the form runs as a labelled demonstration). `node scripts/prepare-artifact.mjs` adapts it for the Claude artifact host. This is for review only — the real site needs the Node server for enquiries.

## Accessibility and performance

Skip link, visible focus on every control, keyboard-operable mobile menu (Escape closes, focus trapped and returned), labelled form fields with linked error messages and an error summary, reduced-motion support, 44 px+ touch targets, descriptive alt text. Images are WebP with reserved dimensions and lazy loading below the fold; fonts are self-hosted. Page metadata, canonical URLs, sitemap, robots and organisation structured data (verified fields only) are generated automatically.
