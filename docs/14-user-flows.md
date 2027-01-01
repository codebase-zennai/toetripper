# 14 — Forms & User Flows

## Forms inventory

| Form | Location (dev) | Fields | Validation | Submit target | Success | Failure | Loading | Spam | A11y |
|------|----------------|--------|------------|---------------|---------|---------|---------|------|------|
| **Lead / "Plan My Trip"** (`NewsletterCTA`) | most pages | name*, phone*, destination*, travelTiming(date)*, travellers(int>0)*, budget, message, consent* | Formik + **Yup** | **client → Web3Forms** (hardcoded key) to packages@ + nikita@; `form_type: general` | inline status text | inline status text | local state | **none** | needs labels/roles |
| **Customize Itinerary** (`CustomizeItineraryModal`) | blog/destination detail | same as lead + consent | Formik + Yup | client → Web3Forms; `form_type: customize_itinerary` | auto-close + status | status | local | none | modal focus trap needed |
| **Contact** | `/contact` | name*, email*, message* | plain HTML `required` | client → Web3Forms; to info@ + nikita@ | inline text | inline text | local | none | ok-ish |
| **Feedback** | `/feedback` | Direct Story: name*, email*, destination/event, rating(1–5), message* / Social Post: name*, email*, IG/LinkedIn URL* | plain state | **POST `/api/testimonials`** (auto-published) | motion alert | motion alert | local | **none** | tabs need ARIA |
| **Admin login** | `/admin` | username, password | hardcoded `1234/1234` (client) | none (state flip) | toast | — | — | — | — |

`*` required.

## Target flow designs (rebuild)

### Lead / enquiry (primary conversion)
1. User opens lead form (section CTA or modal).
2. **React Hook Form + Zod** validates client-side; inline field errors.
3. Submit → **server action** → server posts to Web3Forms (key from env) → optionally also stores lead in Supabase.
4. Success: confirmation state + toast; reset form; fire analytics `lead_submit` (doc 20).
5. Failure: friendly error, retain input, retry.
6. Spam: honeypot + timing check + optional rate limit.

### Contact
Same pattern; server action; success confirmation; map remains.

### Feedback
1. Tabs: Direct Story vs Social Post Link (Radix Tabs, ARIA).
2. Validate; submit → `/api/testimonials`.
3. **Decision needed:** auto-publish vs moderation queue (`is_published:false` then admin approves). Current auto-publishes — recommend **moderation** to prevent abuse (doc 32).

### Admin
1. Login → **real auth** (Supabase Auth or session) replacing `1234/1234`.
2. Authenticated session gates all admin routes + API writes.
3. CRUD via editors (TipTap), image upload, preview, publish/unpublish.
4. Sign out clears session.

## End-to-end journeys to preserve
- **Discover → Enquire:** Home → Packages/Destinations → detail → "Plan My Trip" → lead form → email to Toe Tripper.
- **Read → Enquire:** Blog list → article → CTA → itinerary modal.
- **Prospect → Contact:** any page → Contact → appointment form + map + WhatsApp.
- **Social proof:** Feedback page social feed + testimonials; user submits story.
- **WhatsApp:** FloatingCTA → WhatsApp chat (persistent).
- **Admin content:** login → edit packages/destinations/testimonials/gallery(/blogs) → publish → appears on public pages.

## Gaps to fix
- Hardcoded Web3Forms key client-side (all lead/contact forms).
- No spam protection anywhere.
- Feedback auto-publish is abuse-prone.
- Admin auth is not real.
