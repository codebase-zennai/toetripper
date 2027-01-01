# 17 — Performance Plan

## Identified risks

| Issue | Where | Impact | Fix |
|-------|-------|--------|-----|
| Client-side data fetching (`useEffect`) | dev list/detail pages | waterfalls, no SSR, poor LCP/SEO | **RSC** server fetch + ISR (doc 12) |
| Whole pages `'use client'` | dev pages | large client bundles, no streaming | Server components + small client islands (doc 28) |
| Webflow CSS + web-font loader | dev `layout.js` | render-blocking, unused CSS | remove; use `next/font` + Tailwind |
| Framer minified runtime CSS + UUID tokens | trova `globals.css` | bloated CSS, unmaintainable | rebuild design tokens (doc 09) |
| Heavy libs: `sweetalert2`, `formik`+`yup`, `swiper`, `@amcharts/amcharts5` | dev | bundle size | replace/drop (doc 02); dynamic-import amCharts |
| `RotatingGlobe` / Earth_3D (amCharts) | dev | MBs of JS | **dynamic import**, lazy, or drop |
| Unoptimized images (jpg/png, remote Unsplash, 277 legacy webp) | both | LCP, bandwidth | `next/image`, curate assets (doc 10) |
| `hero.mp4` | dev | large payload | compress, poster, `preload=metadata`, lazy |
| No image config for Supabase remote | — | unoptimized remote images | `images.remotePatterns` |
| Duplicate/commented components | dev | dead code shipped | tree-shake, delete (doc 05) |
| Animation on load (multiple springs) | trova | main-thread on hydration | Framer Motion islands only; reduced-motion |

## Recommendations

**Rendering**
- Server Components by default; client only for interactive islands (forms, carousels, menus, animations, admin).
- SSG + ISR for `[slug]` detail pages via `generateStaticParams`.
- `revalidate` on list pages for fresh CMS data with caching.
- Use `loading.tsx` + Suspense for streaming.

**JavaScript**
- Dynamic-import heavy/rare components (amCharts globe, TipTap editor, modals).
- Replace Formik/Yup → RHF/Zod; SweetAlert2 → Radix; evaluate dropping Swiper.
- Code-split admin from public bundle (admin behind auth; separate route group).

**Images/media**
- `next/image` everywhere with `sizes`, priority for hero only, lazy below fold.
- AVIF/WebP; curate the 277 legacy webp down to what's used.
- Compress `hero.mp4`; provide poster; consider image hero on mobile.

**CSS/Fonts**
- Delete Webflow + Framer minified CSS; Tailwind v4 tokens only.
- `next/font/local`, preload above-the-fold weights (doc 11).

**Caching/headers**
- Keep trova's immutable `/assets/*` cache header; add sensible caching for static routes.

## Targets
- Lighthouse (mobile) Performance ≥ 90; LCP < 2.5s; CLS < 0.1; TBT < 200ms; INP good.
- Verify with Lighthouse CI in the QA phase (doc 27).
