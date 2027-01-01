# PAGE: Feedback (Cherished Travel Moments)

- **URL:** `/feedback`
- **PURPOSE:** Social proof + collect testimonials/social posts.
- **SOURCE:** Content → Dev `app/feedback/page.js` (3 sections) + Supabase `testimonials`. Design → Legacy testimonial section.

## LAYOUT
1. Header
2. FeedbackHero
3. Section 1 — "Echoes from the Feed / Live Social Feed": Instagram/LinkedIn embeds (iframes parsed from testimonial `destination` field via `getEmbedUrl`)
4. Section 2 — "Corporate & Client Stories": draggable auto-scrolling testimonial marquee (`TestimonialCard`)
5. Section 3 — Feedback form: tabs **Direct Story** (name, email, destination/event, rating 1–5, message) vs **Social Post Link** (name, email, IG/LinkedIn URL)
6. CtaBanner + Footer + FloatingCTA

## COMPONENTS
`PageHero`, `SocialFeed` (sandboxed iframes), `Testimonials` (drag/auto-scroll), `TestimonialCard`, `FeedbackForm` (Radix Tabs), `CtaBanner`.

## DATA
- Read: `listTestimonials(published)`.
- Submit: `POST /api/testimonials`.

## API
`/api/testimonials` POST. **Change:** default `is_published:false` → moderation (doc 14/19). Add spam protection.

## ANIMATIONS
Testimonial marquee auto-scroll + drag (Framer Motion); reveal on scroll; tab transitions.

## RESPONSIVE
Social embeds stack; marquee horizontal scroll; form single column on mobile.

## SEO
Static metadata; `Review`/`AggregateRating` JSON-LD (only for genuinely published reviews).

## ACCESSIBILITY
Radix Tabs ARIA; rating input keyboard-operable; iframes titled; marquee not a keyboard trap; pause on focus/hover.

## LOADING / ERROR
Skeletons; empty state; form success/error (doc 22).

## DEPENDENCIES
CSP frame-src for IG/LinkedIn (doc 19/21); URL validation for social links.

## IMPLEMENTATION NOTES
Validate/parse social URLs safely. Do not auto-publish. Preserve the two-mode form.
