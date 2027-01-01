# PAGE: Destinations (list + detail)

- **URL:** `/destinations`, `/destinations/[slug]`
- **PURPOSE:** Inspire by destination; detail drives enquiry. No legacy design equivalent — derive from hike-detail template.
- **SOURCE:** Content → Dev `app/destinations/*` (DestinationsHero, DestinationsGrid, detail) + Supabase `destinations`. Design → Legacy hike-detail + gallery layout.

## LAYOUT — list
1. Header → 2. PageHero → 3. DestinationCard grid (3→2→1) → 4. CtaBanner → 5. Footer + FloatingCTA

## LAYOUT — detail
1. Header
2. DetailHero (badge, "{name}, {country}", tagline, location icon, hero image)
3. Content (RichText)
4. "Ready to explore {name}?" CTA → CustomizeItineraryModal
5. More Destinations (related, `?trending=true&limit=4`)
6. FAQ (optional) + CtaBanner + Footer

## COMPONENTS
`PageHero`, `DestinationCard`, `DetailHero`, `RichText`, `LeadForm/CustomizeItineraryModal`, `RelatedCarousel`, `CtaBanner`.

## DATA
- List: `listDestinations(published)`.
- Detail: `getDestinationBySlug(slug)`; related `getTrendingDestinations(limit:4)`; `generateStaticParams()`.

## SPECIAL BEHAVIOR (PRESERVE)
`link_type === 'instagram'` → redirect to `instagram_url` (show brief "Redirecting to Instagram…" state). Keep validation that requires `instagram_url` when link_type is instagram.

## ANIMATIONS
Card hover; grid stagger; hero Ken-Burns; related carousel.

## RESPONSIVE
Grid 3→2→1; hero text scales; related stacks.

## SEO
`generateMetadata(slug)`; JSON-LD `TouristDestination`/`Place`; breadcrumbs; canonical.

## ACCESSIBILITY
Location icon has label; single H1 = destination name; redirect announced.

## LOADING / ERROR
Skeletons; `notFound()` for missing slug; empty list state.

## DEPENDENCIES
`next/image` remotePatterns; RichText sanitization (doc 19).

## IMPLEMENTATION NOTES
Server-render for SEO. Handle instagram redirect in a client island to avoid blocking RSC.
