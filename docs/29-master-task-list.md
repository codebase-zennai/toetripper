# 29 — Master Task List

Priority: P0 critical → P3 low. Category: FOUNDATION, DESIGN, FUNCTIONALITY, CONTENT, ANIMATION, SEO, PERFORMANCE, ACCESSIBILITY, SECURITY, QA.

| ID | Task | Priority | Category | Phase |
|----|------|----------|----------|-------|
| T01 | Scaffold Next 16.3.x + TS strict project; remove `@ts-nocheck` | P0 | FOUNDATION | 1 |
| T02 | Read Next 16.3.x docs in node_modules for API changes | P0 | FOUNDATION | 1 |
| T03 | Configure Tailwind v4 + tooling (Biome/ESLint/Prettier) | P0 | FOUNDATION | 1 |
| T04 | Build `lib/config/site.ts` (brand/contact/WhatsApp/socials/map) | P0 | FOUNDATION | 1 |
| T05 | Extract design tokens → `@theme` (doc 09) | P0 | DESIGN | 2 |
| T06 | `next/font/local` for Cabinet Grotesk/Inter; drop Poppins/Webflow | P0 | DESIGN/PERF | 2 |
| T07 | Build `ui/` primitives (Button/Input/Dialog/Accordion/Tabs/etc.) | P0 | DESIGN | 2 |
| T08 | Motion config + reduced-motion; animation primitives | P1 | ANIMATION | 2 |
| T09 | ScrollProvider (Lenis) | P1 | ANIMATION | 3 |
| T10 | Header + Nav (dev IA, Trova visuals, Radix, mobile drawer) | P0 | DESIGN/A11Y | 3 |
| T11 | Footer (Trova layout, Toe Tripper content; strip "Arbi") | P0 | DESIGN | 3 |
| T12 | FloatingCTA (WhatsApp) | P1 | FUNCTIONALITY | 3 |
| T13 | FAQ + CtaBanner + Container | P1 | DESIGN | 3 |
| T14 | Hero/section/card/animation components | P0 | DESIGN/ANIMATION | 4 |
| T15 | Home page rebuild | P0 | DESIGN/CONTENT | 4/5 |
| T16 | Supabase data layer `lib/data/*` (typed) | P0 | FUNCTIONALITY | 5 |
| T17 | **Reconstruct packages + child-table DDL** | P0 | FUNCTIONALITY | 5 |
| T18 | Packages list + detail (RSC/SSG/ISR) | P0 | CONTENT/FUNCTIONALITY | 5 |
| T19 | Destinations list + detail (+ IG redirect) | P0 | CONTENT/FUNCTIONALITY | 5 |
| T20 | Blog list + article | P1 | CONTENT | 5 |
| T21 | Services (×3) + consolidate LeadForm variants | P1 | CONTENT | 5/6 |
| T22 | Travel-themes, About, Gallery, Legal, Contact pages | P1 | CONTENT | 5 |
| T23 | LeadForm/Contact/Feedback (RHF+Zod, server actions) | P0 | FUNCTIONALITY | 6 |
| T24 | Customize Itinerary modal | P1 | FUNCTIONALITY | 6 |
| T25 | Feedback social feed + testimonials + moderation | P1 | FUNCTIONALITY | 6 |
| T26 | Admin rebuild (split, secured) + editors + uploads | P1 | FUNCTIONALITY/SECURITY | 6 |
| T27 | **Real admin auth**; guard all write/upload APIs | P0 | SECURITY | 6 |
| T28 | Move Web3Forms server-side; rotate key | P0 | SECURITY | 6 |
| T29 | Upload MIME/size validation; sanitize TipTap HTML | P0 | SECURITY | 6 |
| T30 | Standardize API response envelope | P2 | FUNCTIONALITY | 6 |
| T31 | Root/route/`[slug]` metadata + generateMetadata | P0 | SEO | 7 |
| T32 | JSON-LD (Org/WebSite/Article/Product/Breadcrumb) | P1 | SEO | 7 |
| T33 | Sitemap/robots real domain (Supabase-driven) | P1 | SEO | 7 |
| T34 | OG images + canonicals + redirects | P1 | SEO | 7 |
| T35 | Add analytics + events | P1 | ANALYTICS | 8 |
| T36 | CSP + security headers; verify embeds | P1 | SECURITY | 8 |
| T37 | Curate/replace imagery; `next/image` remotePatterns | P1 | CONTENT/PERF | 5/11 |
| T38 | Responsive QA (320–1920) | P1 | QA | 9 |
| T39 | Animation QA vs doc 07 + reduced-motion | P1 | ANIMATION/QA | 10 |
| T40 | Perf: code-split heavy libs, image opt, bundle audit | P1 | PERFORMANCE | 11 |
| T41 | Accessibility pass (axe + manual) | P0 | ACCESSIBILITY | 12 |
| T42 | Visual regression baselines + diffs | P1 | QA | 12 |
| T43 | E2E/integration/unit tests | P1 | QA | 6–12 |
| T44 | Remove dead code (lib/auth, lib/db, unused client, sample svgs) | P3 | FOUNDATION | 1/12 |
| T45 | Final production QA vs acceptance (doc 25) | P0 | QA | 12 |
