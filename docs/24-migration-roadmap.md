# 24 — Migration Roadmap (Staged)

> Each phase lists tasks, key files, dependencies, output, acceptance, risks. Also includes the **Client vs Server component strategy** (prompt §28).

## Client vs Server component strategy (applies across phases)

| Component/area | Type | Why |
|----------------|------|-----|
| Pages/layouts, list & detail data | **Server** | SEO, streaming, no waterfall |
| Static sections (hero copy, services, legal, about) | **Server** | No interactivity |
| JsonLd, metadata | **Server** | SEO |
| Header/Nav, MobileNav, Dropdowns | **Client** | interaction/keyboard |
| ScrollProvider (Lenis), Appear/StaggerReveal, KenBurns, Counter | **Client** | animation |
| FeaturedCarousel, Testimonials, Gallery lightbox | **Client** | scroll/drag/interaction |
| Forms (Lead, Contact, Feedback), modals | **Client** (submit via server action) | input + validation UI |
| FloatingCTA (WhatsApp) | **Client** | click/analytics |
| Admin (all) | **Client** behind auth | editors/interaction |
| Data functions, uploads, email | **Server** | secrets, DB |

Rule 10: never mark a whole page `'use client'`; isolate islands.

---

## PHASE 0 — Audit (this deliverable)
- **Output:** `docs/` complete. **Acceptance:** blueprint sufficient to implement without guessing. **Done.**

## PHASE 1 — Foundation
- Tasks: new Next 16.3.x + TS (strict) project; Tailwind v4; Biome/ESLint+Prettier; folder scaffold (doc 23); env setup; remove `// @ts-nocheck`; base config (`site.ts`).
- Files: `next.config.ts`, `tsconfig`, `postcss.config`, `app/layout.tsx`, `lib/config/site.ts`.
- Deps: doc 02 stack.
- Acceptance: `next build` runs clean; base layout renders.
- Risks: Next 16.3.x API changes (read `node_modules/next/dist/docs/`).

## PHASE 2 — Design system
- Tasks: extract tokens (doc 09) into `@theme`; `next/font/local` (doc 11); `ui/` primitives (Button, Input, etc.); motion config (doc 07); remove geist/Framer/Webflow CSS.
- Acceptance: Storybook or sample page shows tokens/typography/buttons matching legacy.
- Risks: contrast issues (doc 18).

## PHASE 3 — Global components
- Tasks: Header + Nav (dev IA, Trova visuals, Radix), Footer, MobileNav, FloatingCTA, ScrollProvider (Lenis), FAQ, CtaBanner, Container.
- Acceptance: chrome matches legacy on all breakpoints; keyboard-accessible; Lenis works.
- Risks: mobile menu/scroll behaviors re-authored (doc 06 F6/F7).

## PHASE 4 — Trova visual rebuild (templates)
- Tasks: hero/section/card components; animation primitives (Appear, StaggerReveal, KenBurns, Counter); build page shells for all routes with placeholder data.
- Acceptance: visual parity vs legacy (doc 28) for static shells; animations match timings (doc 07).
- Risks: fidelity drift — validate against `_legacy`.

## PHASE 5 — Dev content migration
- Tasks: port copy/metrics/team/services/legal; wire `lib/data/*` to Supabase; RSC list/detail; ISR; reconstruct packages DDL.
- Acceptance: all dev content present (doc 04); pages render real data.
- Risks: packages schema gap (doc 32); Unsplash seed replacement.

## PHASE 6 — Dev functionality migration
- Tasks: LeadForm/Contact/Feedback (RHF+Zod, server actions); CustomizeItinerary modal; admin CMS (split, secured); uploads (validated); instagram redirect; WhatsApp; maps.
- Acceptance: every form works; admin CRUD works behind real auth; no dead buttons.
- Risks: security (doc 19); Web3Forms key rotation.

## PHASE 7 — SEO migration
- Tasks: root + per-route metadata; `generateMetadata` on `[slug]`; JSON-LD; sitemap/robots real domain; OG images; canonicals; redirects.
- Acceptance: doc 16 checklist; Rich Results valid; no `example.com`.

## PHASE 8 — Analytics & integrations
- Tasks: add analytics (doc 20) + events; verify Supabase/Web3Forms/Maps/WhatsApp/embeds; CSP.
- Acceptance: events fire; integrations verified; CSP allows required frames.

## PHASE 9 — Responsive QA
- Tasks: test all widths (doc 08); fix layouts.
- Acceptance: no overflow/broken layouts at 320–1920+.

## PHASE 10 — Animation QA
- Tasks: verify timings vs legacy; reduced-motion; perf of animations.
- Acceptance: doc 07 parity; reduced-motion correct; no jank.

## PHASE 11 — Performance optimization
- Tasks: image optimization, code-split heavy libs, bundle audit, caching.
- Acceptance: Lighthouse ≥90 mobile; LCP<2.5s; CLS<0.1 (doc 17).

## PHASE 12 — Production QA
- Tasks: full acceptance criteria (doc 25); visual regression (doc 28); a11y (doc 18); cross-browser; link/asset checks.
- Acceptance: doc 25 fully satisfied; no console/hydration errors.

## Rollout note
Build the final site as a **new project** (or on the trova repo cleaned up). Keep `_legacy` as read-only reference. Do not delete dev until parity verified (doc 25).
