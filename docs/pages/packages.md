# PAGE: Packages (list + detail)

- **URL:** `/packages`, `/packages/[slug]`
- **PURPOSE:** Showcase travel packages; detail drives enquiry/booking.
- **SOURCE:** Content → Dev `app/packages/*` (PackagesHero, PackagesGrid, PackageDetailsHero, PackageDetailsFeatures) + Supabase `packages` (+ highlights/itinerary/inclusions/exclusions/images). Design → Legacy hikes listing + hike-detail template.

## LAYOUT — list
1. Header
2. PageHero ("Packages")
3. Filters (travel_type Domestic/International; optional search)
4. PackageCard grid (3→2→1)
5. LeadForm/CtaBanner
6. Footer + FloatingCTA

## LAYOUT — detail (`[slug]`)
1. Header
2. DetailHero (image, title, price/tags)
3. Overview (RichText)
4. Highlights / Itinerary (by day) / Inclusions / Exclusions
5. Gallery (package_images)
6. Booking CTA (GetYourGuide link if present) + "Plan My Trip" (LeadForm/CustomizeItinerary)
7. Related packages
8. FAQ (optional) + CtaBanner + Footer

## COMPONENTS
`PageHero`, `DetailHero`, `PackageCard`, `Filters`, `RichText`, `ItineraryList`, `InclusionList`, `Gallery/Lightbox`, `LeadForm`, `RelatedCarousel`, `FAQ`, `CtaBanner`.

## DATA
- List: `getPublishedPackages()`.
- Detail: `getPackageBySlug(slug)` (+ children); `generateStaticParams()` from published slugs.

## API
Reads via RSC; admin writes via `/api/packages` (auth). Booking = outbound GetYourGuide link.

## ANIMATIONS
Card hover lift + image scale; grid stagger reveal; detail hero Ken-Burns; gallery lightbox fade/scale.

## RESPONSIVE
Grid 3→2→1; itinerary stacks; gallery grid 3→2→1; filters collapse on mobile.

## SEO (critical)
`generateMetadata(slug)` from package fields + hero OG image. JSON-LD `Product`/`TouristTrip`/`Offer`. Breadcrumbs. Canonical per slug.

## ACCESSIBILITY
Filter controls labeled; gallery keyboard-navigable; itinerary as semantic list; single H1 = package name.

## LOADING / ERROR
Skeleton cards; `notFound()` for missing slug → related links; empty list state.

## DEPENDENCIES
Reconstruct `packages` + child-table DDL (doc 32); `next/image` remotePatterns for Supabase.

## IMPLEMENTATION NOTES
Preserve `travel_type` and `get_your_guide_link`. Server-render for SEO (dev currently client-fetches — fix).
