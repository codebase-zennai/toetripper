# 23 — Final Next.js Architecture

> TypeScript, App Router, Tailwind v4, Supabase, RSC-first. Derived from the audit (docs 01–22), not copied from either project.

## Directory structure

```
app/
├── layout.tsx                 # root: fonts, ScrollProvider(Lenis), Header, Footer, FloatingCTA, JsonLd, metadata
├── globals.css                # Tailwind v4 @import + @theme design tokens (doc 09)
├── page.tsx                   # Home (RSC)
├── loading.tsx / error.tsx / not-found.tsx
├── sitemap.ts / robots.ts     # real domain, Supabase-driven
├── about/page.tsx
├── packages/
│   ├── page.tsx  loading.tsx  error.tsx
│   └── [slug]/page.tsx        # generateStaticParams + generateMetadata
├── destinations/
│   ├── page.tsx
│   └── [slug]/page.tsx
├── blog/
│   ├── page.tsx
│   └── [slug]/page.tsx
├── services/
│   ├── corporate-travels/page.tsx
│   ├── experiential-holidays/page.tsx
│   └── mice-incentive/page.tsx
├── travel-themes/page.tsx
├── gallery/page.tsx
├── feedback/page.tsx
├── contact/page.tsx
├── privacy-policy/page.tsx
├── terms-conditions/page.tsx
├── (admin)/admin/            # route group, code-split, behind auth
│   ├── layout.tsx            # noindex; auth guard
│   └── page.tsx
└── api/
    ├── blogs/route.ts  destinations/route.ts  packages/route.ts
    ├── testimonials/route.ts  gallery/route.ts
    ├── contact/route.ts  newsletter/route.ts    # or server actions
    └── upload/{route.ts, blog-image, destination-image, gallery-image}

components/
├── layout/     Header, Footer, MobileNav, Container
├── navigation/ NavMenu, Dropdown, Breadcrumbs
├── hero/       HomeHero, PageHero, DetailHero
├── cards/      PackageCard, DestinationCard, BlogCard, TestimonialCard, GalleryItem
├── sections/   FeaturedCarousel, Explore, Metrics, ServicesBento, Testimonials,
│               BlogPreview, FAQ, CtaBanner, SocialFeed
├── forms/      LeadForm, ContactForm, FeedbackForm, fields/*
├── content/    RichText
├── animation/  ScrollProvider(Lenis), Appear, StaggerReveal, KenBurnsImage, Counter
├── seo/        JsonLd
└── ui/         Button, Input, Select, Textarea, Checkbox, Dialog, AlertDialog,
                Accordion, Tabs, Badge, Chip, Spinner, Toast, FloatingCTA

lib/
├── supabase/   server.ts (service role), anon.ts (if RLS)
├── data/       packages.ts, destinations.ts, blogs.ts, testimonials.ts, gallery.ts
├── auth/       session/auth helpers
├── validation/ zod schemas (lead, contact, feedback, cms)
├── seo/        schemas.ts (JSON-LD builders), metadata.ts helpers
├── config/     site.ts (contact info, WhatsApp, socials, map, brand)
├── motion/     easings/durations/reduced-motion config
└── utils/      slugify, sanitizeHtml, format

content/        (optional MDX/config for static service/legal copy)
public/         brand/, images/ (curated), fonts (or app/fonts), video/
```

## Layering
- **RSC (default):** pages, layouts, data fetching, SEO, static content.
- **Client islands:** forms, menus/dropdowns, carousels/testimonials, animations, modals, admin, WhatsApp CTA, Lenis provider.
- **Server actions / API routes:** writes, uploads, form submissions (secrets server-side).
- **Data layer:** `lib/data/*` typed functions; RSC calls them directly (no internal fetch waterfall).

## Cross-cutting
- Single design-token source in `globals.css @theme` (doc 09).
- Single `lib/config/site.ts` for brand/contact/integration constants (doc 21).
- Centralized motion config honoring reduced-motion (doc 07).
- Auth guard for `(admin)` group + all write/upload endpoints (doc 19).

## Rendering summary (doc 12)
Static/ISR for content pages; SSG+ISR for `[slug]`; RSC lists with `revalidate`; client-only admin.
