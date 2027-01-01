# PAGE: Gallery (Photo Booth)

- **URL:** `/gallery`
- **PURPOSE:** Visual social proof; showcase trip photos.
- **SOURCE:** Content → Dev `app/gallery/page.js` + Supabase `gallery_items` (`/api/gallery`). Design → Legacy `gallery/index.html`.

## LAYOUT
1. Header → 2. PageHero (GalleryHero) → 3. Image grid (image, title, description overlay) → 4. CtaBanner → 5. Footer + FloatingCTA

## COMPONENTS
`PageHero`, `GalleryItem`, `Gallery` grid, `Lightbox` (optional), `CtaBanner`.

## DATA
`listGallery()` (RSC) — items: image_url, title, description, tags, order, is_published.

## ANIMATIONS
Framer Motion grid reveal (dev already animates); hover overlay/zoom; optional lightbox.

## RESPONSIVE
Masonry/grid 3–4 → 2 → 1–2.

## SEO
Static metadata; optional `ImageGallery` JSON-LD; alt from title.

## ACCESSIBILITY
Descriptive alt from title; lightbox keyboard-navigable; overlay text contrast.

## LOADING / ERROR
`loading.tsx` skeleton grid; empty state; image-failure fallback.

## DEPENDENCIES
`next/image` remotePatterns; replace Unsplash seed with owned imagery (doc 10).

## IMPLEMENTATION NOTES
Server-render list; keep reveal animation but respect reduced-motion.
