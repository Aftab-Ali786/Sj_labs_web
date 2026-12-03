# SJ AI Labs — website

Next.js 14 (App Router) · TypeScript · Tailwind CSS. AI-native, global by design, built from India.

> **Status:** written without network access, so `npm install`, `typecheck`, `build` and browser testing have **not** been run yet. Run the quick start below and fix anything the compiler reports before deploying.

## Quick start

```bash
npm install
cp .env.example .env.local     # fill in what you need; everything is optional locally
npm run dev                    # http://localhost:3000
npm run typecheck && npm run lint && npm run build
```

In development, submitted forms are logged (metadata only) by the console adapter. **In production, forms return an honest "couldn't submit" error unless at least one delivery channel is configured** (see Forms).

## Pages

`/` · `/services` · `/services/[slug]` · `/ai-discovery` (primary conversion) · `/industries` · `/industries/[slug]` · `/global` · `/talent` · `/ai-lab` · `/case-studies` · `/technology` · `/process` · `/trust` · `/responsible-ai` · `/security` · `/about` · `/careers` · `/partners` · `/blog` · `/blog/[slug]` · `/blog/category/[category]` · `/resources` · `/contact` · `/book` · `/roadmap` · `/legal/[slug]` (7 documents) · `/sitemap.xml` · `/robots.txt` · `/opengraph-image`

## Structure

```
app/            routes, API handlers (contact, careers, newsletter), sitemap/robots/manifest/OG image
components/     Navbar, Footer, StickyCta, ui primitives, forms/, analytics/, sections/ (Hero, AgentShowcase,
                Services, ServiceCard, Process, GlobalSection, TalentVision, AILab, Roadmap, Technology,
                Industries, Engagements, FinalCta …)
content/en/     ALL copy as typed data: services, industries, lab, company (process/roadmap/values/trust/security…),
                blog, careers, resources, legal
lib/            site config, seo helpers, validation (zod), guard (CSRF/rate limit/spam), leads/ (delivery adapters)
```

Page-level components for About, Careers, Blog and Contact live in their route files (`app/about`, `app/careers`, …) and reuse the shared sections and forms.

## Changing content (CMS-ready)

Edit files in `content/en/`. Adding a service, industry, lab prototype or blog post is adding an object to an array; routes, sitemap and structured data pick it up automatically. When you outgrow files, replace the array exports with a fetch from a headless CMS (Sanity, Contentlayer/MDX, Payload, Strapi) while keeping the same types in `content/types.ts`.

## Honesty rules built into the code

- No clients, logos, testimonials, offices, headcount, funding, certifications, statistics or awards appear anywhere. Trust signals are process-based (`/trust`).
- Capabilities not yet mature (AI Security & Governance, Managed Services) carry an **In development** badge. The talent programme carries **Long-term vision**. Roadmap has no dates.
- Industries are framed as "AI opportunities we can explore"; regulated fields (fintech, healthtech) add an explicit no-established-expertise notice.
- AI Lab items are labelled **Prototype / Internal Demonstration** and show **Demo in progress** until you set `built: true` and a `demoUrl` in `content/en/lab.ts`. **Only keep prototypes you have actually built or are actively building.**
- Case studies show the "will appear as we work with our first customers" message. Blog posts are marked **Demo draft**, `noindex`, and excluded from the sitemap.
- Founder: only "Aftab Ali — Founder" is stated. Add a bio in `app/about/page.tsx` using facts you supply.
- Legal pages are outlines marked as requiring review by a qualified professional; they are `noindex` and disallowed in robots.txt until you replace them.
- Social links show "(soon)" until you set the env variables. No booking or newsletter UI is faked.

## Environment variables

See `.env.example` (every variable documented). Key ones:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Only place the domain is set** (canonicals, sitemap, OG, schema). Domain availability (`sjailabs.com/.ai/.in`) is unchecked. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on site if set; hidden if empty. |
| `NEXT_PUBLIC_SOCIAL_*` | LinkedIn / GitHub / X / YouTube URLs. |
| `NEXT_PUBLIC_BOOKING_URL`, `NEXT_PUBLIC_BOOKING_MODE` | Scheduler link (Cal.com, Calendly…); `link` or `embed`. |
| `NEXT_PUBLIC_ANALYTICS_PROVIDER` | `none` (default), `plausible` (cookieless), `ga4` (consent banner; loads only after opt-in). |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile spam protection. If you set the secret you **must** set the site key. |
| `RESEND_API_KEY`, `LEADS_FROM_EMAIL`, `LEADS_TO_EMAIL` | Email delivery of leads (server only). |
| `LEADS_WEBHOOK_URL`, `LEADS_WEBHOOK_SECRET` | Signed JSON webhook for CRM/automation. |
| `NEXT_PUBLIC_NEWSLETTER_ENABLED` | Keep `false` until an email provider handles double opt-in and unsubscribe. |

Only `NEXT_PUBLIC_*` values reach the browser. Everything else stays on the server.

## Forms and lead delivery

Contact, Careers (with résumé upload) and Newsletter share one accessible client form (`components/forms/LeadForm.tsx`) and one server pipeline:

1. `lib/guard.ts`: Origin check (CSRF), size cap, per-IP rate limit.
2. Honeypot, minimum fill time, optional Turnstile.
3. `lib/validation.ts`: zod schemas, control-character stripping, length limits. Résumés: type, size and magic-byte checks.
4. `lib/leads/deliver.ts`: fan-out to adapters. Email (Resend) and webhook exist; add HubSpot/Zoho/Salesforce/DB by writing one file implementing `DeliveryAdapter` in `lib/leads/adapters/`. Failure returns 503, never a false success.

Logs are structured and contain no message bodies or full email addresses.

## Security notes

- Headers set in `next.config.mjs`: CSP, HSTS (prod), X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP. CSP is built from your env (analytics/Turnstile/booking origins).
- **CSP limitation:** `script-src` includes `'unsafe-inline'` because Next.js emits inline bootstrap scripts. Moving to nonces (middleware + dynamic rendering) is the stricter upgrade.
- **Rate limiting is in-memory.** Fine for one Node process; on serverless or multiple instances, swap `lib/rate-limit.ts` for Upstash/Redis.
- Résumés are emailed as attachments, not stored. Add object storage + malware scanning before persisting.
- No admin UI yet. The `LeadStore` note in `lib/leads/types.ts` marks where to add a database and dashboard (leads, applications, blog, analytics).
- No security/compliance certification is claimed; `/security` says so explicitly.

## SEO

Per-page metadata, canonical URLs, Open Graph/Twitter cards, generated OG image, `sitemap.xml`, `robots.txt` (blocks indexing on localhost), JSON-LD (Organization, WebSite, Service, FAQPage, BreadcrumbList, Article for non-draft posts), semantic HTML with one `h1` per page, internal linking through shared sections. Organization schema publishes no address, headcount or founding date.

## Accessibility & performance

Skip link, visible focus, keyboard-operable nav (Esc closes), labelled fields with `aria-invalid`/`aria-describedby`, live-region form status, reduced-motion support (hero animation is CSS-only and switches off), 48px touch targets, AA-checked palette. Performance: server components by default (client JS only for nav, forms, sticky CTA, analytics), self-hosted fonts via `next/font`, no images to optimise yet, static generation for all content routes.

## Internationalisation

Launch is English. Copy is isolated in `content/en/`. To add Hindi: create `content/hi/` mirroring `en`, register it in `content/index.ts`, switch page imports from `@/content/en/...` to `getContent(locale)`, and move routes under `app/[locale]` (or add `next-intl`). Add `alternates.languages` in `lib/seo.ts`.

## Deployment

**Vercel:** import the repo, add env vars, set `NEXT_PUBLIC_SITE_URL` to the production domain, deploy. Use Upstash for rate limiting if you expect traffic.
**Docker/self-host:** `docker build --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain -t sj-ai-labs .` then run with your server env vars behind TLS.
**Before launch:** legal review of `/legal/*`; configure lead delivery and Turnstile; submit a real test through each form; set the domain; confirm Lab items and copy match reality; add a founder bio; run Lighthouse on mobile.

## Persona check (spec §48): what a review of the code found

Done by reading the design against each persona, not by user testing. Verify in a browser.
- *Customer / SME / founder:* hero, narrative, services, process, `/ai-discovery` cover what/who/how/why/contact.
- *Security engineer:* secrets are server-only; forms validated server-side; see limitations above.
- *SEO:* structured data and sitemap present; needs real content and a live domain to be assessed.
- *Young engineer:* `/talent` and `/careers` state clearly that programmes are a long-term vision.
- *Mobile:* single-column layouts, sticky CTA, full-screen menu. Needs device testing.
#   S j _ l a b s _ w e b  
 