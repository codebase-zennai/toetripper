# 13 — API & Backend Integration Map

> All routes from `toetripper-dev/app/api/**/route.js`. Trova has none. **No route currently enforces server-side auth** — this is the top migration fix (doc 19).

## Route reference

| Endpoint | Methods | Purpose | Data | Auth (current → target) | Env |
|----------|---------|---------|------|-------------------------|-----|
| `/api/blogs` | GET, POST, DELETE | Blog CRUD | Supabase `blogs`, upsert on `slug` | none → **admin-only writes** | Supabase |
| `/api/destinations` | GET, POST, DELETE | Destination CRUD; `?slug`, `?status`, `?trending`, `?limit` | `destinations` | none → **admin writes** | Supabase |
| `/api/packages` | GET, POST, DELETE | Package CRUD w/ child tables (highlights/itinerary/inclusions/exclusions/images) via nested select + delete-reinsert | `packages` + children | none → **admin writes** | Supabase |
| `/api/testimonials` | GET, POST, PATCH, DELETE | Testimonials; public POST from feedback form (auto `is_published:true`) | `testimonials` | none → **public POST (rate-limited + spam) ; admin PATCH/DELETE** | Supabase |
| `/api/gallery` | GET, POST, PATCH, DELETE | Gallery items | `gallery_items` | none → **admin writes** | Supabase |
| `/api/contact` | POST | Email proxy (name/email/message) → dual send | Web3Forms | none → keep public + spam protection | `WEB3FORMS_ACCESS_KEY`, `ADMIN_EMAIL` |
| `/api/newsletter` | POST | Lead/enquiry email proxy (form data) → dual send | Web3Forms | none → keep public + spam protection | `WEB3FORMS_ACCESS_KEY`, `ADMIN_EMAIL` |
| `/api/upload` | POST | Package image → bucket `package-images`; enforces 1/pkg; updates `packages.image_url` + `package_images` | Supabase Storage | none → **admin-only + MIME/size validation** | Supabase |
| `/api/upload/blog-image` | POST | → bucket `blog-images` (`{slug}/{ts}_{name}`) | Storage | none → **admin + validation** | Supabase |
| `/api/upload/destination-image` | POST | → bucket `destination-images` (`{slug}/{type}_...`) | Storage | none → **admin + validation** | Supabase |
| `/api/upload/gallery-image` | POST | → bucket `gallery-images` (auto-creates bucket) | Storage | none → **admin + validation** | Supabase |

## Response shapes (note inconsistency)
- `blogs`, `destinations`, `packages` return `{ success, data }` (normalized rows).
- `gallery`, `testimonials` return a **raw array** (no envelope).
- **Recommendation:** standardize all API responses to `{ success, data, error }` during migration.

## Behavior details worth preserving
- **Packages**: POST upserts parent then delete-and-reinserts child rows keyed by `package_id`. `travel_type` normalized to `Domestic`/`International`. DELETE relies on `ON DELETE CASCADE`.
- **Destinations**: `link_type` coerced to `blog`|`instagram`; `instagram_url` required when `instagram` (400 otherwise).
- **Upload**: only `gallery-image` auto-creates its bucket; others assume the bucket exists. No MIME/size validation except gallery.
- **Email**: both `/api/contact` and `/api/newsletter` dual-send (to `ADMIN_EMAIL` and hardcoded `nikita@toetripper.com`). Note the live UI forms currently **bypass** these routes and call Web3Forms directly with a hardcoded key — migration should route through the server instead (doc 19).

## Error behavior
- Routes catch errors and return JSON with status codes; some default arrays to empty. Standardize error envelopes and add logging (no PII).

## Migration checklist
1. Reconstruct `packages` + child-table DDL (doc 32).
2. Standardize response envelope.
3. Add auth middleware to all write/upload routes.
4. Add MIME + size validation to all upload routes.
5. Route form submissions through server actions/routes (hide Web3Forms key).
6. Add rate limiting + spam protection to public POST (testimonials/contact/newsletter).
