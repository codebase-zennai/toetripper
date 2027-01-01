# 12 — Data & Content Architecture

## Where content comes from today (Dev)

| Feature | Source | Fetch pattern (current) | Target pattern |
|---------|--------|-------------------------|----------------|
| Blogs | Supabase `blogs` | client `fetch('/api/blogs?...')` in `useEffect` | **RSC** server fetch; SSG/ISR for `[slug]` |
| Destinations | Supabase `destinations` | client fetch | RSC list + SSG/ISR detail |
| Packages | Supabase `packages` (+5 child tables) | client fetch | RSC list + SSG/ISR detail |
| Testimonials | Supabase `testimonials` | client fetch | RSC read; client form for submit |
| Gallery | Supabase `gallery_items` | client fetch | RSC read |
| Lead/enquiry | none (email only) | client → Web3Forms | server action → email |
| Contact | none (email only) | client → Web3Forms | server action → email |
| Static copy (services, legal, about) | hardcoded JSX | — | keep in components/MDX or content module |

## Data model (Supabase)

```
blogs (slug PK-ish, title, excerpt, category, author_name, author_avatar,
       hero_image, hero_image_source, hero_image_storage_path, content_html,
       status, seo_title, seo_description, featured, published_at, updated_at)

destinations (slug, name, country, tagline, badge, hero_image, card_image,
              excerpt, read_time, content_html, status, show_in_trending,
              sort_order, link_type['blog'|'instagram'], instagram_url, updated_at)

packages (slug, ... , image_url, travel_type['Domestic'|'International'],
          get_your_guide_link, status)
  ├─ package_highlights (package_id, ..., sort_order)
  ├─ package_itinerary  (package_id, day_number, ...)
  ├─ package_inclusions (package_id, ..., sort_order)
  ├─ package_exclusions (package_id, ..., sort_order)
  └─ package_images     (package_id, url, metadata)   [ON DELETE CASCADE]

testimonials (id uuid, name, destination, rating, message, image_url,
              is_published, order, created_at)

gallery_items (id uuid, title, description, image_url, tags[], is_published,
               order, created_at)
```

- **GAP:** `packages` and its 5 child tables have **no `CREATE TABLE` in the repo** (only ALTERs). The DDL must be reconstructed/exported from the live DB before migration (doc 32).
- RLS is **disabled** on CMS tables; API routes use the **service-role** key with **no auth** (doc 19).

## Rendering strategy per route

| Route | Rendering | Reason |
|-------|-----------|--------|
| `/` | RSC (static + revalidate) | Mostly static + trending marquee |
| `/packages`, `/destinations`, `/blog`, `/gallery`, `/feedback` (lists) | RSC with `revalidate` (ISR) | Fresh CMS data, cacheable |
| `/packages/[slug]`, `/destinations/[slug]`, `/blog/[slug]` | **SSG via `generateStaticParams` + ISR** | SEO + per-item metadata (doc 16) |
| `/services/*`, `/travel-themes`, `/about`, legal | Static RSC | Hardcoded content |
| `/contact` | RSC shell + client form island | Map iframe + form |
| `/feedback` submit, lead/contact forms | **Server Actions** | Validate + secrets server-side |
| `/admin` | Client (behind auth) | Interactive CMS |

## Data-access layer (recommended)
- `lib/supabase/server.ts` — service-role client for writes/admin (server only).
- `lib/supabase/anon.ts` — anon client (only if RLS is enabled; currently unused, see doc 19).
- `lib/data/*.ts` — typed query functions (getPublishedPackages, getPackageBySlug, getBlogBySlug, listDestinations, getTrendingDestinations, listTestimonials, listGallery). RSC calls these directly instead of hitting internal API routes (removes the client-fetch waterfall).
- Keep `/api/*` routes for **admin writes** and **form submissions**, protected by auth.

## Principles (Rule 10/11)
- Do not hardcode CMS data into components — keep it in Supabase.
- Prefer server fetching to remove client waterfalls and enable SEO.
- Preserve the destination `link_type='instagram'` redirect behavior in a server- or client-safe way.
