# 20 — Analytics & Tracking Migration

## Current state
- **No analytics or tracking exists in either project.** No Google Analytics, no GTM, no Meta Pixel, no Mixpanel, no Hotjar, no Microsoft Clarity, no custom event tracking were found in `toetripper-dev` or `toetripper-trova`.
- Therefore there is **nothing to lose** in migration — but the final site should **add** analytics, since a lead-generation travel site needs conversion measurement.

## Recommendation (new capability)
Add a single, privacy-conscious analytics layer. Options:
- **GA4** via `@next/third-parties` `<GoogleAnalytics>` (deferred, script-managed), or
- **Vercel Analytics** / **Plausible** (lighter, cookieless) if deployed on Vercel or privacy is a priority.

Choose one (decision → doc 31). Gate behind consent if targeting EU users.

## Event plan (to implement)

| Event | Trigger | Page(s) | Payload | Purpose |
|-------|---------|---------|---------|---------|
| `page_view` | route change | all | path, title | traffic |
| `lead_submit` | lead/enquiry form success | most pages | form_type, destination | **primary conversion** |
| `itinerary_submit` | customize itinerary success | blog/destination detail | slug | conversion |
| `contact_submit` | contact form success | /contact | — | conversion |
| `feedback_submit` | feedback success | /feedback | mode | engagement |
| `whatsapp_click` | FloatingCTA click | all | source page | conversion assist |
| `package_view` | package detail view | /packages/[slug] | slug, travel_type | interest |
| `destination_view` | destination detail view | /destinations/[slug] | slug | interest |
| `outbound_click` | GetYourGuide / Instagram links | packages/destinations | url | referral |
| `search`/`filter` | list filtering (if added) | lists | query | behavior |

## Implementation notes
- Fire events from client islands (forms, buttons) via a small `track()` wrapper.
- Do not send PII in payloads.
- Respect consent + Do-Not-Track; load analytics via `next/script` `afterInteractive`.
- Verify no double-counting from the App Router (use the recommended integration).

## Migration risk
- Low: since nothing exists today, this is additive. The only "loss risk" is forgetting to add measurement to the new conversion flows — this doc is the checklist to prevent that.
