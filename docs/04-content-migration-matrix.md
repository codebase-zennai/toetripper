# 04 — Content Migration Matrix

> Rule: **no Dev content silently disappears.** Every page's content is classified: PRESERVE (keep text/data), REDESIGN (same content, Trova look), MOVE, REPLACE, or NEW.

## Global content (chrome)

| Item | In Dev | In Trova/Legacy | Action | Notes |
|------|--------|-----------------|--------|-------|
| Brand name | "Toe Tripper" | "Trova" | **REPLACE Trova→Toe Tripper** | Final = "Toe Tripper Trova"; logo from `public/Brand Kit for Toe Tripper/` |
| Nav items | Home, About, Services▾, Stories▾, Contact | Home, About, Our Hikes, Gallery, Journal, Book Your Hike | **PRESERVE dev IA**, Trova nav visuals | See doc 15 |
| Footer | Dev Footer.js (Toe Tripper links, socials) | Trova footer ("Designed by Arbi", Arbi socials) | **REDESIGN**: Trova layout + Toe Tripper content; strip "Arbi" + placeholder socials | |
| Floating CTA | WhatsApp `wa.me/message/TN5MBPRUZIHNC1` | none | **PRESERVE** | doc 21 |
| Contact info | +91 98866 89001; nikita@/packages@/traveldesk@/info@toetripper.com; Mehta House, Dhobitalao, Mumbai 400002 | Trova placeholder | **PRESERVE dev values** | |
| Organization schema | TravelAgency, founded 2020, Instagram + LinkedIn | none | **PRESERVE** | doc 16 |
| FAQ section | none | on every legacy page | **NEW (optional per page)** | Decide content with client (doc 32) |

## Page-by-page

### `/` Home
| Dev content | Action | Design source |
|-------------|--------|---------------|
| Hero2 (headline/subhead/CTA), Services, FeaturedPackages (Supabase trending), Explore, Metrics, Recommendations (testimonials), NewsletterCTA (lead form) | **REDESIGN** all sections into Trova hero + section rhythm | Legacy index: hero (image + eyebrow + heading + chips), about, trust bar, featured grid, testimonial scroller, journal preview, FAQ, CTA+footer |
| Commented-out: Hero, HeroRight, Brands, TrendingDestinations | **REVIEW then drop** unless client wants them | — |

### `/about`
Dev: AboutHero, AboutMetrics, AboutTeam, NewsletterCTA. **PRESERVE** copy/metrics/team; **REDESIGN** to Legacy about (hero → story → guide/other details → FAQ → CTA). Drop dead local newsletter stub.

### `/packages` + `/packages/[slug]`
Dev: PackagesHero + PackagesGrid (Supabase `?status=published`), detail = PackageDetailsHero + PackageDetailsFeatures (highlights/itinerary/inclusions/exclusions/images), NewsletterCTA. **PRESERVE data model & content**; **REDESIGN** to Legacy hikes listing + hike-detail template (overview, gallery, contact form, related). Add per-slug SEO (doc 16).

### `/destinations` + `/destinations/[slug]`
Dev: DestinationsHero + DestinationsGrid (Supabase), detail = badge/name/country/tagline/hero/RichText + related trending + Instagram-link redirect for `linkType='instagram'`. **PRESERVE** incl. the Instagram redirect behavior; **REDESIGN** with hike-detail template. No legacy equivalent — derive design.

### `/blog` + `/blog/[slug]`
Dev: "All Blogs" / "Fresh stories from Toe Tripper"; cards (hero, author, category, excerpt); article (category, title, author, hero, RichText, "Ready to plan your next trip?" CTA → CustomizeItineraryModal). **PRESERVE**; **REDESIGN** to Legacy journal. Add per-slug SEO/OG.

### `/services/*` (corporate-travels, experiential-holidays, mice-incentive)
Dev: ServicesHero, service bento/features, Metrics, `NewsletterCTACorporate` (+ Experiential/Mice variants). **PRESERVE** all three pages + copy; **REDESIGN** with Trova content template. Consolidate the 4 NewsletterCTA variants (doc 05).

### `/travel-themes`
Dev: ThemesHero + ThemesList (reuses about.css). **PRESERVE**; **REDESIGN** as a listing.

### `/gallery`
Dev: GalleryHero + animated grid from `/api/gallery` (image, title, description overlay), loading/empty states. **PRESERVE**; **REDESIGN** to Legacy gallery grid.

### `/feedback`
Dev: 3 sections — (1) "Echoes from the Feed" social embeds (Instagram/LinkedIn iframes parsed from `destination` field), (2) "Corporate & Client Stories" draggable auto-scroll testimonial marquee, (3) feedback form (Direct Story vs Social Post Link → `POST /api/testimonials`). **PRESERVE all**; **REDESIGN** testimonial scroller using Legacy testimonial NativeScroll pattern (doc 07).

### `/contact`
Dev: "CONTACT" hero, "Book an Appointment" form (name/email/message → Web3Forms), contact info cards, `/images/explore2.jpg`, Google Maps iframe. **PRESERVE** all; **REDESIGN** to Legacy two-column contact. **Fix**: hide Web3Forms key (doc 19). Trova's contact form is non-functional — must be wired.

### `/privacy-policy`, `/terms-conditions`
Dev static legal text. **MIGRATE verbatim**; light restyle to Trova typography.

### `/admin`
Dev CMS: tabs Packages, Destinations, Stories (testimonials), Photo Booth (gallery). Blog manager coded but hidden. TipTap editor. **MIGRATE functionality**; **REBUILD auth** (doc 19); **decide** whether to surface the Blogs tab (doc 32).

### `/404`
Dev: "404 / Page Not Found" + buttons to `/` and `/packages`. **PRESERVE**; **REDESIGN** to Legacy 404.

## Content risks
- **Placeholder Trova copy** (hiking) must never leak into the final site.
- **Legacy FAQ** content does not exist for Toe Tripper — either author new FAQ copy or omit the section (doc 32).
- Seed testimonials/gallery in `supabase-data.sql` use **Unsplash** URLs — replace with Toe Tripper imagery before launch (doc 10).
