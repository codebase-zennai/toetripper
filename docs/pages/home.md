# PAGE: Home

- **URL:** `/`
- **PURPOSE:** Brand entry point; drive discovery of packages/destinations and lead capture.
- **SOURCE:** Content/functionality → Dev `app/page.js` (Hero2, Services, FeaturedPackages, Explore, Metrics, Recommendations, NewsletterCTA). Design → Legacy `index.html` (hero → about → trust bar → featured → testimonials → journal preview → FAQ → CTA/footer).

## LAYOUT
1. Header (sticky, reveal on load)
2. HomeHero — full-bleed image (Ken-Burns), eyebrow, H1, subheading, chips, primary CTA
3. About / who-we-are intro (from Dev About/Services intro)
4. Trust bar / brand strip (optional; Legacy trust bar)
5. FeaturedCarousel — trending destinations/packages (Supabase)
6. Explore section
7. Metrics (animated counters)
8. Testimonials (horizontal scroll)
9. Blog/Journal preview (latest posts)
10. FAQ (optional, new copy)
11. CtaBanner + Footer
12. FloatingCTA (WhatsApp)

## COMPONENTS
`Header`, `HomeHero`, `KenBurnsImage`, `ServicesBento`(intro), `FeaturedCarousel`, `Explore`, `Metrics`, `Counter`, `Testimonials`, `TestimonialCard`, `BlogPreview`, `BlogCard`, `FAQ`, `CtaBanner`, `Footer`, `FloatingCTA`, `LeadForm`(modal or section).

## DATA
- FeaturedCarousel: `getTrendingDestinations()` (`/api/destinations?trending=true`).
- Blog preview: `getFeaturedOrLatestBlogs()`.
- Testimonials: `listTestimonials(published)`.
- Static copy for hero/about/metrics.

## API
Read via RSC data functions (doc 12). Lead form → server action → Web3Forms.

## ANIMATIONS (doc 07)
Hero intro cascade (image scale 1.05→1 @1.5s; nav @0.8s; heading @1.0s; subhead/chips @1.2s springs). Section reveals (word-blur stagger). Counter count-up in view. Testimonials horizontal scroll. Lenis smooth scroll.

## RESPONSIVE (doc 08)
Hero H1 96/64→40; featured grid 3–4→2→1; metrics row→2×2→stack; testimonials always horizontal scroll.

## SEO (doc 16)
Root metadata + Organization/WebSite JSON-LD. Single H1. Canonical `/`.

## ACCESSIBILITY
One H1; nav keyboard-accessible; counters have text equivalent; reduced-motion disables cascade.

## LOADING / ERROR
`loading.tsx` skeletons for featured/testimonials/blog; `error.tsx` fallback; empty states if CMS empty.

## DEPENDENCIES
Design tokens (doc 09), fonts (doc 11), ScrollProvider (Lenis), FeaturedCarousel data.

## IMPLEMENTATION NOTES
Rebuild from components; do not port Framer markup. Drop commented-out Hero/HeroRight/Brands/TrendingDestinations unless client requests.
