# 30 — Traceability Matrix

> Proves nothing is lost. Every Dev feature/content maps to a final implementation; every Trova design element maps to a final component.

## A. DEV item → FINAL route → FINAL component → DATA source → DESIGN source → STATUS

| Dev item | Final route | Final component | Data | Design | Status |
|----------|-------------|-----------------|------|--------|--------|
| Home (Hero2/Services/Featured/Explore/Metrics/Recommendations/NewsletterCTA) | `/` | HomeHero, ServicesBento, FeaturedCarousel, Explore, Metrics, Testimonials, LeadForm | Supabase | Legacy index | MIGRATE |
| About (Hero/Metrics/Team) | `/about` | PageHero, Metrics, TeamCard | static | Legacy about | MIGRATE |
| Packages list/detail | `/packages`, `/packages/[slug]` | PackageCard, DetailHero, Itinerary/Inclusion lists, Gallery | `packages`+children | Legacy hike detail | MIGRATE |
| Destinations list/detail (+IG redirect) | `/destinations`, `/destinations/[slug]` | DestinationCard, DetailHero, RelatedCarousel | `destinations` | derived | MIGRATE |
| Blog list/article | `/blog`, `/blog/[slug]` | BlogCard, RichText, AuthorBlock | `blogs` | Legacy journal | MIGRATE |
| Services (×3) + NewsletterCTA variants | `/services/*` | ServiceHero, ServicesBento, Metrics, LeadForm(variant) | static | Legacy content template | MIGRATE (merge forms) |
| Travel Themes | `/travel-themes` | PageHero, Card grid | static/config | derived | MIGRATE |
| Gallery | `/gallery` | GalleryItem grid, Lightbox | `gallery_items` | Legacy gallery | MIGRATE |
| Feedback (social feed/testimonials/form) | `/feedback` | SocialFeed, Testimonials, FeedbackForm | `testimonials` | Legacy testimonial | MIGRATE |
| Contact (form/info/map) | `/contact` | ContactForm, ContactInfoCard, MapEmbed | static | Legacy contact | MIGRATE (wire form) |
| Privacy/Terms | `/privacy-policy`, `/terms-conditions` | ProseContent | static | Legacy legal | MIGRATE |
| Admin CMS | `/admin` | AdminShell + editors/managers | Supabase | new (design system) | REBUILD + SECURE |
| 404 | not-found | NotFoundHero | — | Legacy 404 | REBUILD |
| FloatingCTA (WhatsApp) | global | FloatingCTA | config | — (new) | MIGRATE |
| Lead form (NewsletterCTA) | global/modal | LeadForm | Web3Forms | — | REBUILD (RHF+Zod, server) |
| Customize Itinerary | blog/dest detail | CustomizeItineraryModal | Web3Forms | — | REBUILD |
| JsonLd (Org/WebSite) | global | JsonLd | schemas | — | MIGRATE + extend |
| Sitemap/robots | routes | sitemap.ts/robots.ts | Supabase | — | MIGRATE + fix domain |
| API (11 routes) | `/api/*` | route handlers | Supabase/Web3Forms | — | MIGRATE + secure |
| RichTextDisplay | content pages | RichText | HTML | — | MIGRATE + sanitize |
| Metrics counters | multiple | Counter | static | Legacy | REBUILD |
| RotatingGlobe/Earth_3D | conditional | (dynamic) | assets | — | EVALUATE |
| lib/auth, lib/db, unused anon client, Hero/HeroRight/Brands, WebflowClientOnly | — | — | — | — | REMOVE (with justification, doc 05) |

## B. TROVA design element → FINAL component → page(s) → animation → STATUS

| Trova/Legacy element | Final component | Pages | Animation (doc 07) | Status |
|----------------------|-----------------|-------|--------------------|--------|
| Sticky nav (Desktop/Tablet/Mobile) | Header/MobileNav | all | reveal 0.8s; sticky/scroll state | REBUILD |
| Hero (image+overlay+eyebrow+heading+chips) | HomeHero/PageHero/DetailHero | most | Ken-Burns + cascade | REBUILD |
| Trail/hike card grid | PackageCard/DestinationCard | lists | hover + stagger | REBUILD |
| Testimonial NativeScroll | Testimonials | home/feedback | horizontal scroll/drag | REBUILD |
| FAQ accordion | FAQ | most | expand/collapse | CREATE (Radix) |
| CTA + footer block | CtaBanner + Footer | all | reveal | REBUILD |
| Buttons (Primary/Light/Secondry) | Button variants | all | hover transitions | REBUILD |
| Contact form | ContactForm | contact | reveal | REBUILD + wire |
| Gallery grid | GalleryItem | gallery | reveal/hover | REBUILD |
| Lenis smooth scroll | ScrollProvider | all | inertia | CREATE |
| Custom cursor | (optional) | desktop | follow | EVALUATE |
| Word-blur heading reveal | StaggerReveal | all | per-word blur | CREATE |
| Design tokens/typography | @theme + fonts | all | — | REBUILD |
