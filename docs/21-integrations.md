# 21 — Third-Party Integrations

| Integration | Where | Purpose | Current impl | Migration requirement |
|-------------|-------|---------|--------------|-----------------------|
| **Supabase** | dev API + storage | DB (blogs/destinations/packages/testimonials/gallery) + image storage | service-role client, RLS disabled | **MIGRATE**; secure (doc 19); reconstruct packages DDL; configure `next/image` remotePatterns |
| **Web3Forms** | lead/contact/newsletter | email delivery of form submissions | client-side POST w/ hardcoded key + server proxy routes (unused) | **MIGRATE** through server; hide/rotate key; consider Resend as alternative |
| **WhatsApp** | `FloatingCTA.js` (line 8) | chat CTA | hardcoded deep link `https://wa.me/message/TN5MBPRUZIHNC1` | **PRESERVE**; move link to config/env |
| **Google Maps** | `/contact` | office location | `<iframe>` embed | **PRESERVE**; constrain via CSP frame-src |
| **Instagram / LinkedIn embeds** | `/feedback` | social feed | `<iframe>` parsed from testimonial `destination` field | **PRESERVE**; sandbox/CSP; validate URLs |
| **Instagram deep-link** | destination detail | `link_type='instagram'` redirect to `instagram_url` | client `window.location.href` | **PRESERVE** behavior |
| **GetYourGuide** | packages | booking link | `get_your_guide_link` column | **PRESERVE**; outbound tracking (doc 20) |
| **amCharts5 + geodata** | `RotatingGlobe` / `Earth_3D` | 3D globe visual | `@amcharts/amcharts5` | **EVALUATE** keep vs drop (doc 02/17); dynamic import if kept |
| **TipTap** | admin editor | rich text authoring | `@tiptap/*` | **KEEP**; admin-only, code-split |
| **Framer runtime (legacy)** | `_legacy` only | animation/scroll/cursor | remote CDN bundle | **DO NOT** ship; re-author behaviors (doc 06/07) |
| **Analytics** | — | none today | none | **ADD** (doc 20) |
| **Captcha** | — | none today | none | **ADD** for spam (doc 19), optional |
| **CDN / remote images** | Unsplash (seed), Supabase storage | imagery | remote URLs | Replace Unsplash with owned; configure remotePatterns |

## Config-driven values to centralize
- WhatsApp URL, contact phone/emails, office address + map embed URL, social profile URLs, GetYourGuide base — move to a single `lib/config/site.ts` (single source of truth, easy to update, and keeps them out of scattered components).

## External request policy
- All third-party embeds must be allow-listed in CSP.
- No outbound transmission of user data beyond Web3Forms (form delivery) and chosen analytics.
