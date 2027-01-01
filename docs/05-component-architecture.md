# 05 — Component Architecture

> Goal: a clean, reusable component library (Rules 6, 9). Dev components carry behavior; Trova/Legacy carry visuals. Neither is copied verbatim.

## A. Dev components inventory (`app/components/`, 28) + disposition

| Component | Purpose | Data/API | Disposition | Final target |
|-----------|---------|----------|-------------|--------------|
| `Navbar.js` | Primary nav + Services/Stories dropdowns | none | **REBUILD** | `components/layout/Header` (Trova visuals + dev IA + Radix menu) |
| `Footer.js` | Site footer | none | **REBUILD** | `components/layout/Footer` |
| `FloatingCTA.js` | WhatsApp floating button | hardcoded wa.me | **KEEP (rebuild)** | `components/ui/FloatingCTA` |
| `Hero2.js` | Home hero (active) | none | **REBUILD** | `components/hero/HomeHero` |
| `Hero.js`, `HeroRight.js`, `HeroLeft.js`, `HeroButton.js` | Alternate/legacy heroes | none | **DELETE** (commented out) | — |
| `Brands.js` | Brand strip (commented out) | none | **DELETE unless reused** | — |
| `Services.js`, `ServicesBento.js` | Services sections | none | **MERGE→REBUILD** | `components/sections/ServicesBento` |
| `FeaturedPackages.js` | Home trending marquee | `/api/destinations?trending` | **REBUILD** | `components/sections/FeaturedCarousel` |
| `Explore.js` | Explore section | none | **REBUILD** | `components/sections/Explore` |
| `Metrics.js` | Stat counters | none | **REBUILD** | `components/sections/Metrics` (counter anim, doc 07) |
| `Recommendations.js` | Testimonials scroller | `/api/testimonials` | **REBUILD** | `components/sections/Testimonials` (Legacy NativeScroll) |
| `TestimonialCard.js` | Single testimonial | props | **REBUILD** | `components/cards/TestimonialCard` |
| `TrendingDestinations.js` | Trending (commented out) | `/api/destinations` | **REVIEW→REBUILD or DELETE** | — |
| `BlogPosts.js` | Blog preview list | `/api/blogs` | **REBUILD** | `components/sections/BlogPreview` + `components/cards/BlogCard` |
| `NewsletterCTA.js` | **Primary lead form** (Formik+Yup→Web3Forms) | Web3Forms | **REBUILD** | `components/forms/LeadForm` (RHF+Zod, server action) |
| `NewsletterCTACorporate/Experiential/Mice.js` | Service-page lead variants | Web3Forms | **MERGE→REBUILD** | one `LeadForm` with a `variant`/`formType` prop |
| `RichTextDisplay.js` | Render stored HTML | props | **KEEP (rebuild)** | `components/content/RichText` (sanitize, doc 19) |
| `LoadingSpinner.js` (+css) | Loading state | none | **REBUILD** | `components/ui/Spinner` + route `loading.tsx` |
| `JsonLd.js` | Structured data | schemas | **KEEP (rebuild)** | `components/seo/JsonLd` + `lib/seo/schemas` |
| `RotatingGlobe.js` | 3D globe (amCharts) | Earth_3D assets | **EVALUATE** (doc 02) | keep only if in Trova design; dynamic import |
| `WebflowClientOnly.js` | Wraps pages for Webflow CSS | none | **DELETE** | not needed once Webflow CSS is gone |

## B. Trova/Legacy components (visual donors)

| Trova/Legacy element | Type | Disposition |
|----------------------|------|-------------|
| `components/layout/Header.tsx` | server, static Framer nav | **REBUILD** into real Header (source of nav *visuals* only) |
| `components/layout/Footer.tsx` | server, static Framer footer | **REBUILD** (strip "Arbi"/placeholder socials) |
| `components/FramerAppear.tsx` | client, replays appear anims from JSON | **REPLACE** with idiomatic Framer Motion components (doc 07) — do not carry the JSON-replay hack |
| Legacy hero (image + overlay + eyebrow + heading + chips) | inline | → `components/hero/*` |
| Legacy hike card / trail grid | inline | → `components/cards/PackageCard`, `DestinationCard` |
| Legacy testimonial NativeScroll | inline | → `components/sections/Testimonials` |
| Legacy FAQ accordion | inline (runtime) | → `components/sections/FAQ` (Radix Accordion) |
| Legacy CTA + footer block | inline | → `components/sections/CtaBanner` + Footer |
| Legacy buttons (Primary/Light/Secondry) | inline | → `components/ui/Button` (variants) |
| Legacy contact form | inline (needs wiring) | → `components/forms/ContactForm` |

## C. Recommended final component library

```
components/
├── layout/        Header, Footer, MobileNav, Container
├── navigation/    NavMenu (Radix), MegaMenu/Dropdown, Breadcrumbs
├── hero/          HomeHero, PageHero, DetailHero
├── cards/         PackageCard, DestinationCard, BlogCard, TestimonialCard, GalleryItem
├── sections/      FeaturedCarousel, Explore, Metrics, ServicesBento, Testimonials,
│                  BlogPreview, FAQ, CtaBanner, SocialFeed
├── forms/         LeadForm, ContactForm, FeedbackForm, fields/*  (RHF + Zod)
├── content/       RichText (sanitized)
├── animation/     Appear, StaggerReveal, KenBurnsImage, Counter, ScrollProvider(Lenis)
├── seo/           JsonLd
└── ui/            Button, Input, Select, Textarea, Checkbox, Dialog, AlertDialog,
                   Accordion, Tabs, Badge, Chip, Spinner, Toast, FloatingCTA
admin/ (feature)   AdminShell, AdminLogin, *Editor, *List, RichTextEditor(TipTap),
                   GalleryManager, TestimonialManager, PreviewPane
```

## D. Classification summary (KEEP / REBUILD / MERGE / SPLIT / DELETE / CREATE NEW)

- **KEEP (behavior, rebuild shell):** FloatingCTA, RichTextDisplay, JsonLd, LoadingSpinner, all TipTap admin editors, GalleryManager, TestimonialManager.
- **REBUILD:** Navbar, Footer, Hero2, FeaturedPackages, Explore, Metrics, Recommendations, TestimonialCard, BlogPosts, all pages.
- **MERGE:** the 4 `NewsletterCTA*` → single `LeadForm`; `Services` + `ServicesBento` → `ServicesBento`.
- **SPLIT:** `app/admin/page.js` (monolithic SPA) → `AdminShell` + per-tab feature modules (Rule 9).
- **DELETE:** `Hero`, `HeroLeft`, `HeroRight`, `HeroButton`, `Brands` (if unused), `WebflowClientOnly`, Trova `FramerAppear` hack.
- **CREATE NEW:** `FAQ`, `CtaBanner`, `Breadcrumbs`, `ScrollProvider (Lenis)`, `Container`, `Button` variants, animation primitives.
