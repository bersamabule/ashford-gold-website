# Ashford Gold — Prestige Brand Website

Next.js 14 + Tailwind + TypeScript scaffold implementing the **"Black-Gold Proof"** design system, gated invitation funnels, and proof flows per the MASTER PROMPT (updated 2025-08-12).

## Quickstart
```bash
npm install
npm run dev
# open http://localhost:3000
```
Copy `.env.sample` to `.env.local` and set `AG_DOWNLOAD_TOKEN_SECRET`.

## What’s Included
- App Router pages for Home, Proof (GateFile), Diagnostics, Method (ARC), Pathways, Essays, About, Invitation, Concierge + footer pages.
- Sticky nav, hero, pillars, quote/testimonial stubs, cookie/PDP banner, bilingual tag switch.
- Gated GateFile sample link with HMAC token + expiry.
- Forms (Invite, Diagnostic, Concierge) with minimal validation, PDP consent, and CRM webhook stub.
- Privacy summary aligned to **UU 27/2022** (Indonesia PDP) at a high level (non-legal advice).
- SEO basics: metadata, robots, sitemap, RSS for essays; OG placeholders.
- Accessibility: focus-visible rings, skip link, contrast-safe tokens.
- Performance: font-display swap, image placeholders.

## Acceptance Criteria Mapping (excerpt)
- **Color discipline**: all CTAs and accents restricted to token palette; see `app/globals.css` and `tailwind.config.ts`.
- **Gating**: `Proof` page email+consent gates a signed link; see `app/api/gatefile-link/route.ts` and `app/downloads/route.ts`.
- **Privacy banner**: `components/CookieBanner.tsx`.
- **No certificates**: copy appears in `Proof` and `Pathways`.
- **Mobile nav**: thumb-reachable drawer; test at 360px.
- **Lighthouse/Axe**: start point; further tuning recommended (image preloads, RUM).

## Deploy (Vercel)
- Create a new project from this folder, add env vars, and deploy.
- Ensure `AG_SITE_URL` is set to the production hostname.
- Optionally add [Plausible] by setting `PLAUSIBLE_DOMAIN`.

## CMS
Schemas are scaffolded under `/sanity/schemas`. You can import them into a Sanity Studio project (`sanity@3`). Hook CMS webhooks to revalidate ISR (not wired by default).

## Figma
A `.json` token export (`lib/tokens.ts`) mirrors the palette, type scale, radii, and shadows. Import via a tool like Tokens Studio to generate Figma styles; or rebuild visually using the spec in `README` + `globals.css` comments.

## QA Checklist
- [ ] Axe: No critical issues
- [ ] Lighthouse ≥ 90 in Perf/SEO/A11y/Best Practices on a 4G profile
- [ ] LCP ≤ 2.5s (optimize hero media if needed)
- [ ] All interactive elements have visible focus
- [ ] Forms: consent required; submissions succeed
- [ ] GateFile link requires email + consent and enforces expiry
- [ ] Mobile nav usable at 360px
- [ ] Robots/Sitemap/RSS reachable
- [ ] PDP banner shown once per session

---
**Note**: This repository is a starting point and intentionally conservative. Replace placeholders with real media and wire up CRM + mailer in production.
