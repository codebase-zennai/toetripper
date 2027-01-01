# 16 — SEO Migration

## Current state

| Aspect | Dev | Trova |
|--------|-----|-------|
| Root metadata | Full: title template `%s \| Toe Tripper`, desc, keywords, icons, OG, Twitter, robots, canonical `https://www.toetripper.com`, category, geo | title + desc only |
| Per-route metadata | `layout.js` static metadata for about/contact/blog/services* | per-page title+desc |
| Dynamic `[slug]` metadata | **MISSING** (client pages, no `generateMetadata`) | n/a (static hike/journal titles only) |
| JSON-LD | ✅ `JsonLd` (TravelAgency Organization + WebSite + SearchAction; `breadcrumbSchema` helper unused) | **none** |
| Sitemap | ✅ static + Supabase-driven (blogs/destinations/packages), prod domain | ✅ but **`example.com`** |
| robots.txt | ✅ disallow /admin, /api, prod host | ✅ but `example.com` |
| OG images | generic | **none** |
| Canonical | root only | none |

## Target (final)

1. **Domain:** replace all `example.com` (trova sitemap/robots) with `https://www.toetripper.com`. Keep dev's `metadataBase`.
2. **Root metadata:** migrate dev's full root metadata (adapt brand to "Toe Tripper Trova" as agreed).
3. **Per-route metadata:** keep static metadata for about/contact/blog/services/travel-themes/gallery/feedback.
4. **Dynamic metadata (critical fix):** add `generateMetadata` to `/packages/[slug]`, `/destinations/[slug]`, `/blog/[slug]` using each item's `seo_title`/`seo_description` (blogs already store these) + hero image as OG. Requires these routes to be **server components** (doc 12).
5. **JSON-LD:** migrate `organizationSchema` + `websiteSchema`; add:
   - `BreadcrumbList` on detail pages (helper already exists).
   - `Article`/`BlogPosting` on blog articles.
   - `Product`/`TouristTrip`/`Offer` on packages (as appropriate for travel products).
   - `ImageGallery` optional on gallery.
6. **Sitemap:** migrate dev's Supabase-driven sitemap; ensure it includes packages, destinations, blogs, and all static routes; correct `changeFrequency`/`priority`.
7. **robots.txt:** disallow `/admin`, `/api`; reference the correct sitemap + host.
8. **OG images:** provide per-page OG (hero image or generated OG via `next/og`); stop referencing `framerusercontent.com` images.
9. **Canonical URLs:** set per route.
10. **Headings:** enforce single `<h1>` per page, logical hierarchy (doc 18).
11. **Alt text:** all `next/image` require descriptive alt (doc 18).
12. **Admin:** keep `noindex, nofollow` (dev already does this).

## Redirects
- If any legacy hiking URLs (`/hikes/*`, `/journal/*`) or Trova `terms-of-service` were indexed under the Toe Tripper domain, add 301s in `next.config` (doc 32). Otherwise none required.

## Verification
- Google Rich Results test for JSON-LD.
- `next build` output confirms static/dynamic route rendering.
- Lighthouse SEO ≥ 95; no missing meta; sitemap reachable; robots valid.
