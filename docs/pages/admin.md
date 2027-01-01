# PAGE: Admin (CMS Console)

- **URL:** `/admin` (+ auth)
- **PURPOSE:** Manage packages, destinations, testimonials, gallery (and blogs).
- **SOURCE:** Content/functionality → Dev `app/admin/*` (page.js SPA + 12 components). No Trova equivalent — use design system for UI. **`noindex, nofollow`.**

## LAYOUT
1. AdminLogin (unauthenticated)
2. AdminShell: collapsible sidebar (tabs) + main editor + live PreviewPane
3. Tabs: Packages, Destinations, Stories (testimonials), Photo Booth (gallery) — **decide** whether to surface Blogs (coded but hidden; doc 32)

## COMPONENTS
`AdminShell`, `AdminLogin`, `PackageEditor/List`, `DestinationEditor/List`, `BlogEditor/List` (if enabled), `TestimonialManager`, `GalleryManager`, `RichTextEditor` (TipTap), `PreviewPane`, `AlertDialog` (delete confirm, replacing SweetAlert2), `Toast`.

## DATA / API
CRUD via `/api/{packages,destinations,blogs,testimonials,gallery}` and `/api/upload*`. Slugs via `slugify`. Content stored as HTML (TipTap) → sanitized on render.

## AUTH (must rebuild — doc 19)
Replace hardcoded `1234/1234` client check with **real auth** (Supabase Auth / server session). Gate the route AND all write/upload API routes server-side. Sign-out clears session.

## ANIMATIONS
Minimal, functional (tab transitions, toasts). No heavy motion.

## RESPONSIVE
Desktop-first; usable on tablet; sidebar collapses.

## SEO
`noindex, nofollow` (keep dev behavior).

## ACCESSIBILITY
Keyboard-operable forms/editor/dialogs; labeled controls; focus management.

## LOADING / ERROR
Per-action loading; toast success/error; delete confirm via AlertDialog.

## DEPENDENCIES
Real auth; secured APIs; upload MIME/size validation; HTML sanitization.

## IMPLEMENTATION NOTES
Split the monolithic `page.js` into `AdminShell` + per-tab modules (Rule 9). Code-split from public bundle. Replace SweetAlert2/react-toastify per doc 02. Decide Blogs tab exposure.
