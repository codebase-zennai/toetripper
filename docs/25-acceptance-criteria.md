# 25 — Design Fidelity & Migration Acceptance Criteria

> "Toe Tripper Trova has been successfully rebuilt" when ALL of the following are objectively true.

## Design fidelity
- [ ] Every legacy Trova page/template has an equivalent Next.js implementation (home, listing, detail, gallery, about, contact, journal/blog, legal, 404, FAQ, CTA/footer).
- [ ] Desktop (≥1200), tablet (810–1199), mobile (≤809) each match the Trova design at the checkpoints (doc 28).
- [ ] Design tokens (colors, type, spacing, radius, shadow) match doc 09; no Framer UUID vars, no geist/Webflow leftovers.
- [ ] Fonts render as Cabinet Grotesk/Inter via `next/font` with no CLS/FOUT.

## Animation
- [ ] Hero intro cascade matches doc 07 timings (image 1.5s, nav 0.8s, heading 1.0s, subhead 1.2s).
- [ ] Section reveals, counters, testimonial scroll, FAQ accordion, mobile menu work.
- [ ] Lenis smooth scroll active; `prefers-reduced-motion` fully honored.
- [ ] No animation jank; no layout shift from animation.

## Routes & links
- [ ] Every final route (doc 03) works and returns correct status.
- [ ] No broken internal links; no dead buttons; every CTA performs an action.
- [ ] `[slug]` routes resolve from Supabase; missing slug → styled 404.
- [ ] sitemap.xml and robots.txt use the real domain (no `example.com`).

## Content (no loss)
- [ ] All Dev content represented (doc 04 matrix all accounted for).
- [ ] No placeholder Trova hiking content anywhere.
- [ ] Contact info, WhatsApp, socials, brand = Toe Tripper values.
- [ ] Every image loads (no broken media); alt text present.

## Functionality
- [ ] Lead form, Customize Itinerary, Contact, Feedback all submit successfully.
- [ ] Admin CRUD (packages/destinations/testimonials/gallery[/blogs]) works behind **real auth**.
- [ ] Uploads work with MIME/size validation.
- [ ] Instagram-linked destinations redirect correctly; GetYourGuide links open.

## SEO
- [ ] Root + per-route + per-`[slug]` metadata present; OG images; canonicals.
- [ ] JSON-LD (Organization, WebSite, Article, Product/TouristTrip, Breadcrumb) valid.
- [ ] Admin `noindex`.

## Analytics
- [ ] Analytics installed; `lead_submit`, `contact_submit`, `whatsapp_click`, detail views fire.

## Security
- [ ] No secrets in client bundle (Web3Forms/Supabase service key server-only; exposed key rotated).
- [ ] All write/upload APIs require auth; RLS/CSP configured; stored HTML sanitized.

## Quality gates
- [ ] `next build` succeeds; no TypeScript errors (no `@ts-nocheck`).
- [ ] No console errors; no hydration errors.
- [ ] Lighthouse mobile: Performance ≥90, SEO ≥95, Best Practices ≥95, Accessibility ≥95.
- [ ] Zero critical axe violations; keyboard-operable throughout.
- [ ] Cross-browser (Chrome, Safari, Firefox, Edge) verified.
- [ ] Visual regression diffs within tolerance vs approved baselines (doc 28).
