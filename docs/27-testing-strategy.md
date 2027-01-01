# 27 — Testing Strategy

> Add tooling only where it earns its place (Rule 8). No tests exist in either project today.

| Layer | Tool | Scope |
|-------|------|-------|
| Unit | **Vitest + Testing Library** | utils (slugify, sanitize, formatters), zod schemas, data mappers, small components |
| Integration | **Vitest + Testing Library** (+ MSW) | forms (validation → submit), data functions with mocked Supabase, API route handlers |
| E2E | **Playwright** | critical journeys (doc 14): discover→enquire, blog→itinerary, contact submit, feedback submit, WhatsApp click, admin login→CRUD |
| Visual regression | **Playwright screenshots** (or Chromatic/Percy) | per-page desktop/tablet/mobile vs baselines (doc 28) |
| Accessibility | **axe-core** via Playwright + manual SR/keyboard | every route; key flows manually |
| Performance | **Lighthouse CI** | budgets: Perf≥90, SEO≥95, A11y≥95 (mobile) |
| SEO | Lighthouse SEO + **Rich Results** check | metadata, JSON-LD, sitemap/robots |
| Cross-browser | Playwright projects | Chromium, WebKit, Firefox (+ manual Edge) |

## What to test per concern
- **Forms:** required fields, invalid inputs, success/error/loading, double-submit prevention, spam honeypot, analytics event fired.
- **API:** auth required on writes/uploads; MIME/size validation; response envelope; error codes.
- **Routing:** all routes 200; missing slug → 404; redirects; sitemap entries resolve.
- **Data:** list/detail render real Supabase data; ISR revalidation; trending/related queries.
- **Animation:** reveals fire in-view; reduced-motion disables; no CLS.
- **A11y:** headings, labels, focus order, dialog focus trap, contrast.
- **Admin:** auth gate, CRUD, upload, publish/unpublish, preview.

## CI
- Run lint (Biome/ESLint) + typecheck + unit/integration on every PR.
- Run Playwright E2E + axe + Lighthouse CI on PRs to main (or nightly for heavy suites).
- Block merge on typecheck, unit/integration, and critical E2E.

## Test data
- Seed a test Supabase project (or local) with representative packages/destinations/blogs/testimonials/gallery. Do not test against production data.
