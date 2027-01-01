# TOE TRIPPER TROVA — MASTER SPECIFICATION

> **Single source of truth for the implementation agent.** Read this first, then the linked docs.
> **This is an audit/blueprint. No application code was modified. DO NOT begin implementation from this file alone without the confirmations in doc 32.**

---

## 1. Project objective
Build **Toe Tripper Trova**: the **visual/design language of Trova** (from `_legacy`) applied to the **complete page inventory, content, and functionality of Toe Tripper (`toetripper-dev`)**. The result must feel like *toetripper-dev rebuilt from the ground up in the Trova design system* — not a themed dev, and not the existing AI-converted Trova with dev pages bolted on.

## 2. Repository interpretation
- **`toetripper-dev`** = CURRENT production site → source of truth for pages, routes, content, forms, data, APIs, SEO, business logic.
- **`toetripper-trova/_legacy`** = original Trova **Framer export** → source of truth for visual design, layout, animation, interaction.
- **`toetripper-trova` (Next.js)** = a mechanical Framer→React conversion → **NOT trusted**; a weak visual hint only (Rule 1).
- Brand reality: Trova is a **hiking** brand; Toe Tripper is an Indian **corporate/MICE/experiential travel** agency. Final = Toe Tripper content in Trova's system. See docs 01, 03, 04.

## 3. Current-state summary
- **Dev:** Next 16.1.1, JS, Tailwind v4 + legacy Webflow CSS; 18 routes; 11 Supabase/Web3Forms API routes; 28 components; Formik/Yup, SweetAlert2, TipTap, framer-motion, swiper, amCharts. Real CMS + admin, but admin auth is hardcoded `1234/1234`, APIs unauthenticated, Web3Forms key hardcoded client-side, `[slug]` pages client-rendered (no per-item SEO). Dead code in `lib/auth`, `lib/db`.
- **Trova:** Next 16.3.4, TS with `@ts-nocheck` everywhere, Tailwind v4 unused (Framer CSS drives styling), only 3 components, static hiking pages, non-functional contact form, no APIs/CMS/auth, sitemap/robots on `example.com`, no JSON-LD.
- **Legacy:** Framer export; design tokens/type/animation timings readable inline; runtime behavior (Lenis, cursor, menu, FAQ, testimonial scroll) lives in a **remote** bundle and must be re-authored (doc 06).

## 4. Final architecture (doc 23)
RSC-first App Router, TypeScript strict, Tailwind v4 named tokens, Supabase data layer via `lib/data/*`, client islands for interactivity/animation/forms/admin, server actions for submissions, real auth for `(admin)` + write/upload APIs, Lenis ScrollProvider, Framer Motion primitives. Reusable component library (doc 05).

## 5. Final stack (doc 02)
Next 16.3.x + React 19 + TS; Tailwind v4; Supabase; RSC + server actions; **RHF + Zod** (replace Formik/Yup); Framer Motion + **Lenis**; Radix UI (replace SweetAlert2); TipTap (keep); lucide; `next/font/local`; native Metadata + JSON-LD; add analytics. Drop Formik/Yup, SweetAlert2, likely Swiper, bcryptjs (dead), Webflow/Framer CSS; evaluate amCharts.

## 6. Route strategy (doc 03)
21 final routes (incl. sitemap/robots) + 8 API groups. Dev IA preserved; Trova hiking placeholder routes discarded; `[slug]` routes become dynamic + SSG/ISR. Fix `example.com` → `toetripper.com`.

## 7. Page inventory (docs 03, pages/*)
Home, About, Packages(+detail), Destinations(+detail), Blog(+article), Services×3, Travel-Themes, Gallery, Feedback, Contact, Privacy, Terms, Admin, 404. Blueprints in `docs/pages/`.

## 8. Content strategy (doc 04)
Every Dev content item PRESERVE/REDESIGN/MIGRATE; no silent loss; no placeholder hiking content; brand/contact = Toe Tripper values; replace Unsplash seed imagery.

## 9. Component architecture (doc 05)
Clean library: layout/navigation/hero/cards/sections/forms/content/animation/ui + admin feature. Merge 4 NewsletterCTA → one LeadForm; split monolithic admin; delete dead components.

## 10. Design system (doc 09)
Primary forest green `#1a3d1f`; sage/off-white backgrounds; near-black text `#282828`; Cabinet Grotesk (display) + Inter (body); type scale 14–96; radius 4/8/16; layered card shadow; container 1330px; breakpoints 810/1200/1440. Named tokens replace Framer UUIDs.

## 11. Animation strategy (docs 06, 07)
Hero cascade (image 1.5s Ken-Burns / nav 0.8s / heading 1.0s / subhead 1.2s), word-blur reveals, counters, testimonial horizontal scroll, FAQ accordion, mobile drawer, Lenis smooth scroll. CSS-first; Framer Motion for orchestration; no GSAP; reduced-motion honored. Re-author runtime-only behaviors by observation.

## 12. Responsive strategy (doc 08)
Mobile ≤809 / tablet 810–1199 / desktop ≥1200 (+1440 type tier). Per-component layouts, type scaling, nav → hamburger drawer, testimonials always horizontal.

## 13. Asset strategy (doc 10)
Migrate Toe Tripper Brand Kit; keep the used font subset via `next/font`; curate/replace the 277 hiking webp with owned imagery; `next/image` + remotePatterns for Supabase; drop CNA sample svgs.

## 14. Data strategy (doc 12)
Supabase entities: blogs, destinations, packages(+5 children), testimonials, gallery_items. RSC reads via `lib/data/*`; SSG/ISR for detail; server actions for writes. **Reconstruct packages DDL (missing).**

## 15. API strategy (doc 13)
Migrate all 11 routes; standardize `{success,data,error}`; add auth to writes/uploads; add MIME/size validation; route form email server-side.

## 16. SEO strategy (doc 16)
Migrate dev root metadata + JSON-LD; add `generateMetadata` to `[slug]`; Article/Product/Breadcrumb schemas; real domain sitemap/robots; OG images; canonicals; admin noindex.

## 17. Analytics strategy (doc 20)
None today — add GA4/Vercel/Plausible + events (lead_submit, contact_submit, whatsapp_click, detail views).

## 18. Accessibility strategy (doc 18)
Semantic HTML, one H1/page, alt text, keyboard nav via Radix, focus-visible, ARIA, contrast checks, reduced-motion, skip link. Target WCAG 2.1 AA.

## 19. Performance strategy (doc 17)
RSC + ISR, client islands, dynamic-import heavy libs, `next/image`, curate assets, drop Webflow/Framer CSS. Lighthouse mobile ≥90; LCP<2.5s; CLS<0.1.

## 20. Security strategy (doc 19)
Real admin auth; authenticated write/upload APIs; server-side Web3Forms (rotate exposed key); MIME/size validation; sanitize TipTap HTML; feedback moderation; CSP + headers; service-role key server-only.

## 21. Testing strategy (doc 27)
Vitest + Testing Library, Playwright E2E + visual regression, axe, Lighthouse CI, cross-browser. Block merge on typecheck/unit/critical E2E.

## 22. Migration strategy (doc 24)
Phases 0–12: Foundation → Design system → Global components → Trova visual rebuild → Content → Functionality → SEO → Analytics/integrations → Responsive QA → Animation QA → Performance → Production QA. Client/server split defined per component.

## 23. Acceptance criteria (doc 25)
Design fidelity, animations, routes/links, content parity, functionality, SEO, analytics, security, and quality gates all satisfied; no console/hydration errors; Lighthouse targets met.

## 24. Risks (doc 26)
Top: missing packages DDL, animation fidelity loss, insecure admin/APIs, exposed Web3Forms key, SEO regression, content loss, placeholder content leak.

## 25. Open questions (doc 32)
Packages DDL/bucket, admin auth provider, key rotation, analytics vendor, FAQ content, imagery licensing, nav promotion, amCharts keep/drop, Blogs tab, feedback policy, final brand naming, booking depth, target repo, secrets hygiene. **Resolve before/early in implementation.**

## 26. Master task list (doc 29)
45 tasks T01–T45 across phases with priority + category.

---

## Document map
`01` inventory · `02` stack · `03` routes · `04` content · `05` components · `06` fidelity · `07` animation · `08` responsive · `09` design system · `10` assets · `11` fonts · `12` data · `13` API · `14` flows · `15` navigation · `16` SEO · `17` performance · `18` a11y · `19` security · `20` analytics · `21` integrations · `22` states · `pages/` blueprints · `23` architecture · `24` roadmap · `25` acceptance · `26` risks · `27` testing · `28` visual regression · `29` tasks · `30` traceability · `31` decisions · `32` open questions.
