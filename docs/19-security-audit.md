# 19 — Security Audit

> Do not echo secret values. Findings reference keys by name and severity.

## Critical findings

| # | Finding | Location | Severity | Fix |
|---|---------|----------|----------|-----|
| S1 | **Admin auth is a hardcoded client-side check** `username==='1234' && password==='1234'` | `app/admin/page.js` (~line 122) | **Critical** | Replace with real auth (Supabase Auth / server session). Never gate on client state |
| S2 | **All API write/upload routes have no server-side auth** — anyone can POST/PATCH/DELETE and upload | `app/api/**` | **Critical** | Require authenticated admin session on all writes/uploads |
| S3 | **Web3Forms access key hardcoded in client** (`daf9a9ea-...`) in multiple components | `NewsletterCTA.js`, `CustomizeItineraryModal.js`, contact page | **High** | Move to server action/route; key from `WEB3FORMS_ACCESS_KEY` env; rotate the exposed key |
| S4 | **Service-role Supabase key** used by all routes with **RLS disabled** on CMS tables | `lib/supabase/server.js`, `cms-schema.sql` | **High** | Keep service-role server-only; consider enabling RLS + anon client for public reads; never expose service key to client |
| S5 | **Uploads lack MIME/size validation** (except gallery) | `app/api/upload*`| **High** | Validate content-type + size; restrict to images; sanitize filenames (already partial) |
| S6 | **Feedback auto-publishes** user-submitted testimonials | `/api/testimonials` POST | **Medium** | Moderation queue (`is_published:false` default) |
| S7 | **Stored HTML rendered via RichTextDisplay** (TipTap output) | `RichTextDisplay.js`, blog/destination detail | **Medium** | Sanitize HTML on render/store (e.g. DOMPurify server-side) to prevent stored XSS |
| S8 | **No spam protection / rate limiting** on public POST endpoints | contact/newsletter/testimonials | **Medium** | Honeypot + timing + rate limit; optional captcha |
| S9 | Dead auth/db code with a seeded demo credential | `lib/auth/*`, `lib/db/users.js` (admin@example.com/admin123) | **Low** | Remove dead code |
| S10 | Third-party `<iframe>` embeds (Google Maps, Instagram/LinkedIn on feedback) | contact, feedback | **Low** | Constrain with CSP frame-src; `sandbox` where possible |
| S11 | No Content-Security-Policy | both | **Medium** | Add CSP (script-src/style-src/img-src/frame-src) in `next.config` headers; trova already sets `nosniff` |

## Environment variables (names only — never commit values)
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server-only), `WEB3FORMS_ACCESS_KEY` (server-only), `ADMIN_EMAIL`.
- `NEXT_PUBLIC_*` are exposed to the browser by design — only the URL and anon key belong there; the anon key must be paired with **RLS**.
- Confirm `.env*` is git-ignored; verify no secrets are committed (doc 32).

## Dependency hygiene
- Pin exact versions; prefer maintained packages; audit for typosquats when adding new deps.
- Removing SweetAlert2/Formik/Swiper reduces surface area (doc 02).

## Headers (recommend)
- Keep `X-Content-Type-Options: nosniff` (trova has it).
- Add `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, `Strict-Transport-Security`, and a `Content-Security-Policy`.

## Priority order
S1, S2 → S3, S4, S5 → S6, S7, S8, S11 → S9, S10.
