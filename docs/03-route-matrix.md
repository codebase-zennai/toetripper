# 03 — Route & Page Matrix

> Content source = **Dev**. Design source = **Trova `_legacy`**. The final site keeps **Dev's information architecture** rendered in **Trova's visual language**.

## Legend
- **Dev / Trova / Legacy** columns: ✅ has equivalent, ❌ none, ⚠️ partial.
- **Status**: NEW (build from scratch), REBUILD (exists but must be rebuilt), MIGRATE (port content/logic).

## A. Final route inventory (target)

| # | Final Route | Dev | Trova | Legacy | Content Source | Design Source | Type | Status | Priority |
|---|-------------|-----|-------|--------|----------------|---------------|------|--------|----------|
| 1 | `/` | ✅ | ✅ | ✅ | Dev home | Legacy index | Static (RSC) | REBUILD | P0 |
| 2 | `/about` | ✅ | ✅ | ✅ | Dev about | Legacy about | Static | REBUILD | P1 |
| 3 | `/packages` | ✅ | ⚠️ (hikes) | ⚠️ | Dev packages (Supabase) | Legacy hikes listing | Dynamic list (RSC) | REBUILD | P0 |
| 4 | `/packages/[slug]` | ✅ | ⚠️ (hike detail) | ⚠️ | Dev package (Supabase) | Legacy hike detail template | Dynamic (SSG/ISR) | REBUILD | P0 |
| 5 | `/destinations` | ✅ | ❌ | ❌ | Dev destinations (Supabase) | Legacy hikes/gallery layout | Dynamic list | REBUILD | P0 |
| 6 | `/destinations/[slug]` | ✅ | ❌ | ❌ | Dev destination (Supabase) | Legacy hike-detail template | Dynamic (SSG/ISR) | REBUILD | P0 |
| 7 | `/blog` | ✅ | ✅ (journal) | ✅ | Dev blogs (Supabase) | Legacy journal listing | Dynamic list | REBUILD | P1 |
| 8 | `/blog/[slug]` | ✅ | ✅ (journal article) | ✅ | Dev blog (Supabase) | Legacy journal article | Dynamic (SSG/ISR) | REBUILD | P1 |
| 9 | `/services/corporate-travels` | ✅ | ❌ | ❌ | Dev service page | Legacy content template | Static | REBUILD | P1 |
| 10 | `/services/experiential-holidays` | ✅ | ❌ | ❌ | Dev service page | Legacy content template | Static | REBUILD | P1 |
| 11 | `/services/mice-incentive` | ✅ | ❌ | ❌ | Dev service page | Legacy content template | Static | REBUILD | P1 |
| 12 | `/travel-themes` | ✅ | ❌ | ❌ | Dev themes | Legacy listing template | Static | REBUILD | P2 |
| 13 | `/gallery` | ✅ | ✅ | ✅ | Dev gallery (Supabase) | Legacy gallery | Dynamic list | REBUILD | P1 |
| 14 | `/feedback` | ✅ | ❌ (partial: testimonials) | ⚠️ | Dev feedback (social feed + testimonials + form) | Legacy testimonial section | Dynamic + form | REBUILD | P1 |
| 15 | `/contact` | ✅ | ✅ (form non-functional) | ✅ | Dev contact (form + map) | Legacy contact | Static + form | REBUILD | P0 |
| 16 | `/privacy-policy` | ✅ | ✅ | ✅ | Dev legal | Legacy legal | Static | MIGRATE | P2 |
| 17 | `/terms-conditions` | ✅ | ✅ (`terms-of-service`) | ✅ | Dev legal | Legacy legal | Static | MIGRATE | P2 |
| 18 | `/admin` | ✅ | ❌ | ❌ | Dev admin CMS | New admin UI (or keep functional) | Client SPA (auth) | REBUILD + SECURE | P1 |
| 19 | `/404` (not-found) | ✅ | ✅ | ✅ | Dev copy | Legacy 404 | Special | REBUILD | P2 |
| 20 | `/sitemap.xml` | ✅ | ✅ (example.com) | n/a | Dev (Supabase-driven) | — | Route file | MIGRATE + fix domain | P1 |
| 21 | `/robots.txt` | ✅ | ✅ (example.com) | n/a | Dev | — | Route file | MIGRATE + fix domain | P1 |

### API routes (final)
See **doc 13**. All 11 dev API routes MIGRATE. Trova has none.

| Final API | Dev | Trova | Status |
|-----------|-----|-------|--------|
| `POST /api/contact` | ✅ | ❌ | MIGRATE (wire the form to it, hide key) |
| `POST /api/newsletter` (lead) | ✅ | ❌ | MIGRATE |
| `GET/POST/DELETE /api/blogs` | ✅ | ❌ | MIGRATE + add auth |
| `GET/POST/DELETE /api/packages` | ✅ | ❌ | MIGRATE + add auth |
| `GET/POST/DELETE /api/destinations` | ✅ | ❌ | MIGRATE + add auth |
| `GET/POST/PATCH/DELETE /api/testimonials` | ✅ | ❌ | MIGRATE + add auth on writes |
| `GET /api/gallery` (+ writes) | ✅ | ❌ | MIGRATE + add auth on writes |
| `POST /api/upload` (+ blog/destination/gallery-image) | ✅ | ❌ | MIGRATE + add auth + validation |

---

## B. Trova/Legacy routes with NO dev equivalent (design donors, not shipped as-is)

These are **hiking** pages. They are NOT final routes; they are **design templates** whose layout/animation maps onto Toe Tripper content.

| Legacy/Trova route | Maps to final template |
|--------------------|------------------------|
| `/hikes` (listing) | `/packages` + `/destinations` list layout |
| `/hikes/<slug>` (detail, ×10) | `/packages/[slug]` + `/destinations/[slug]` detail template |
| `/journal` + `/journal/<slug>` | `/blog` + `/blog/[slug]` |
| Legacy FAQ section (all pages) | Reusable FAQ section — **NEW** in Toe Tripper (dev has none); decide per-page (doc 04) |

> The 10 hardcoded hike folders in trova (`annapurna-base-camp`, `black-forest-ridge-trail`, `cinque-terre-coastal-trail`, `inca-trail-to-machu-picchu`, `laugavegur-trail`, `milford-track`, `mount-kilimanjaro`, `torres-del-paine-circuit`, `tour-du-mont-blanc`, `west-highland-way`) and 2 journal folders (`what-we-tell-you-before-day-one`, `why-the-same-route-feels-different-every-season`) are **placeholder Trova content** and must NOT ship. They are replaced by dynamic `[slug]` routes backed by Supabase.

## C. Dev routes with NO Trova/Legacy design (need design derived from Trova system)
`/destinations`, `/destinations/[slug]`, `/services/*` (3), `/travel-themes`, `/feedback` (form + social feed), `/admin`. Design must be **derived** from Trova's component/token system (doc 09) using the closest legacy template.

## D. Redirects to plan
- Trova `terms-of-service` → final `terms-conditions` (match dev). Add a redirect if `terms-of-service` was ever public.
- Any legacy `/hikes/*` URLs → 301 to `/packages` or `/destinations` (they were never real Toe Tripper URLs, so likely unnecessary, but document in `next.config` redirects if the hiking site was ever indexed under the toetripper domain — **OPEN QUESTION**, doc 32).

## E. Counts
- **Dev page routes:** 18 (+404) — the functional truth.
- **Trova page routes:** 16 (+404) — mechanical, mostly hiking placeholders.
- **Legacy pages:** 13 — design truth.
- **Final routes required:** 21 (incl. sitemap/robots) + 8 API groups (11 handlers).
