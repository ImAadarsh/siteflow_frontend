# MakeMyOps Workforce Management — Master Landing Page

Build a premium, reusable B2B SaaS landing page for **MakeMyOps** by Zaam AI Tech Global Solutions. Industry-neutral master template; five niche pages come later.

## Design system

Palette (added to `src/styles.css` as semantic tokens):
- `--navy-deep` #05122E, `--navy` #0B1E45, `--blue` #1E4FD8, `--cyan` #22D3EE, `--sky` #7DD3FC, `--gold` #E9B949, plus foreground/muted on navy.
- Light-on-dark hero and CTA bands; light neutral (paper) sections for readability.
- Typography: **Plus Jakarta Sans** (headings) + **Inter** (body), loaded via `<link>` in `__root.tsx`.
- Radius 12–16px, soft shadows, thin cyan hairlines, subtle circuit-line motifs (SVG, not stock AI art).
- Motion: restrained fade/slide on scroll only where it adds hierarchy.

## Routes

- `/` — master landing page (rewrite `src/routes/index.tsx`, remove placeholder).
- `/makemyops-demo-thank-you` — post-submit page.
- Update `__root.tsx` head with real SEO title/description, OG/Twitter meta, fonts.

## Page structure (all reusable components)

Header (sticky), then sections 1–15 exactly as briefed:
1. Hero — headline, subcopy, primary/secondary CTA, trust microcopy, layered product mockups (browser + laptop + phone frames using placeholder UI mocks rendered in code, not external screenshots).
2. Problem statement — icon cards.
3. Core benefits — 6 cards.
4. Interactive product showcase — tabbed switcher (Operations, Scheduling, Live Map, Attendance, Incidents, Payroll, Mobile).
5. Manager experience — command-centre mock.
6. Mobile employee experience — phone mockups grid.
7. How it works — 4 connected steps.
8. Industries — 5 cards (Security, Cleaning, FM, Construction, Staffing) with "Explore Solution" placeholders.
9. Full feature grid — 21 features.
10. Business outcomes — 4 blocks (no invented stats).
11. Security & access — role/access list (no unverified certs).
12. Demo CTA band.
13. Demo form — all specified fields, Zod validation, loading/success/error states, integration webhook placeholder comment.
14. FAQs — 12 accessible accordion items.
15. Footer — branding, links, contact, placeholders.

## Reusable components (`src/components/makemyops/`)

`Header`, `Footer`, `SectionHeading`, `Button` variants (primary gold-outlined / cyan solid / ghost), `FeatureCard`, `BenefitCard`, `IndustryCard`, `StepCard`, `TabShowcase`, `PhoneFrame`, `BrowserFrame`, `LaptopFrame`, `DashboardMock`, `MobileAppMock`, `FAQItem`, `DemoForm`, `CTASection`, `TrackingSlots` (empty div comments for GTM/GA4/Meta/LinkedIn/Clarity).

## Product UI mocks

Since no real screenshots are attached, build **in-code UI mockups** with fictional demo data (MakeMyOps Demo Services Ltd; Daniel Brooks, Aisha Khan, Mark Lewis, Sophie Taylor; Manchester Business Park, Riverside Retail Centre, Birmingham Logistics Hub, Central London Office). Command centre, shift table, mega calendar, live map (styled SVG, not Mapbox), mobile check-in screen, incident report screen.

## Logo & icon

- Generate a simple MakeMyOps product icon (pin + flow + people motif) as SVG component + favicon.
- Header shows: **MakeMyOps** / *Workforce Management Platform* / small "Powered by Zaam AI Tech Global Solutions".
- Uploaded Zaam lion logo saved via Lovable Assets and used only in header endorsement chip and footer.

## Form behaviour

- React Hook Form + Zod schema (name, company, work email, phone UK, industry, employees, sites, current system, preferred date/time, notes, consent).
- Client-side validation, loading spinner, disabled during submit.
- On submit: POST to `/api/public/demo-request` server route that currently returns 200 and logs (placeholder — clearly commented for GHL/webhook wiring later). Redirects to `/makemyops-demo-thank-you`.
- Honeypot field for spam protection placeholder.

## SEO & accessibility

- Route-level `head()` on `/` and thank-you with unique title/description/OG.
- Single H1 per page, semantic landmarks (`header`, `main`, `section`, `footer`), aria-expanded on FAQ, focus-visible rings, labelled inputs, 44px+ tap targets.
- Lazy-load below-fold images, explicit width/height, no autoplay video.

## What's explicitly excluded

- No industry-specific pages yet.
- No testimonials, customer logos, invented stats, or claimed certifications.
- No real form backend (webhook placeholder only).
- No WordPress/GHL export code.

## Technical notes

- Tailwind v4 tokens in `src/styles.css` under `@theme`.
- Fonts via `<link>` in `__root.tsx` head (never `@import` remote in CSS).
- Server route under `src/routes/api/public/demo-request.ts` returning `{ ok: true }` with a TODO comment for webhook forwarding.
- Zaam logo uploaded → `lovable-assets create` → import JSON pointer.
