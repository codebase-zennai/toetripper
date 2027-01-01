# 10 — Asset Migration

> Full asset inventory and migration plan. Counts verified by directory scan.

## Inventory

### Trova `_legacy/assets/img/` (and mirrored `toetripper-trova/public/assets/`)
| Type | Count | Notes |
|------|-------|-------|
| `.webp` | 277 | Hero/trail/gallery/testimonial/journal imagery (hiking-themed) |
| `.woff2` | 76 | Fonts (Inter, Inter Display, Cabinet Grotesk[+Variable], Clash Grotesk) stored in the same folder |
| `.png` | 1 | Favicon `43247f684057c271.png` |

- Filenames are content-hashed and flat. OG/Twitter images point to **remote** `framerusercontent.com` (not local).
- **No local video** in trova.

### Dev `toetripper-dev/public/`
| Type | Count / item | Notes |
|------|--------------|-------|
| `images/*.png` | 19 | site imagery |
| `images/*.jpg` | 13 | e.g. `explore2.jpg` (contact) |
| `images/*.svg` | 1 | |
| `hero.mp4` | 1 | home hero video |
| `Profile.png`, `image.png` | 2 | misc |
| `Brand Kit for Toe Tripper/` | dir | **Toe Tripper logos — critical brand assets** |
| `Earth_3D/` | dir | 3D globe assets (amCharts `RotatingGlobe`) |
| `next.svg`, `vercel.svg`, `window.svg`, `globe.svg`, `file.svg` | 5 | create-next-app samples |
- Remote: seed testimonials/gallery use **Unsplash** URLs; live gallery/blog/destination/package images come from **Supabase public storage**.

## Migration decisions

| Asset group | Source | Destination | Action | Optimization |
|-------------|--------|-------------|--------|--------------|
| **Fonts (76 woff2)** | trova assets | `app/fonts/` (or `public/fonts`) | **MIGRATE** the actually-used subset | Load via `next/font/local` (doc 11); drop unused weights/subsets |
| Trova favicon png | trova assets | `app/favicon.ico` / icons | **REPLACE** with Toe Tripper favicon from Brand Kit | generate multi-size |
| **Toe Tripper Brand Kit** | dev public | `public/brand/` | **MIGRATE** — primary logo everywhere | export optimized SVG/PNG |
| Trova hiking `.webp` (277) | trova assets | `public/images/` | **CURATE** — keep only images reused as generic scenery; **most are hiking-specific and should be replaced** with Toe Tripper photography | keep webp; add `next/image` sizes |
| Dev `images/` (33) | dev public | `public/images/` | **MIGRATE** used ones; audit for unused | convert jpg/png → webp/avif |
| `hero.mp4` | dev public | `public/video/` | **MIGRATE** if home hero uses video; else drop | compress, poster image, `preload=metadata` |
| `Earth_3D/` + `RotatingGlobe` | dev | conditional | **EVALUATE** (doc 02) — heavy; keep only if in Trova design | dynamic import, lazy |
| create-next-app svgs (both) | both public | — | **REMOVE-EVENTUALLY** | delete |
| Supabase-stored media | Supabase | Supabase | **KEEP** as remote; configure `next.config` `images.remotePatterns` | serve via `next/image` |
| Unsplash seed URLs | seed SQL | replace | **REPLACE** with owned imagery before launch | avoid hotlinking Unsplash in prod |

## `next/image` strategy
- Configure `images.remotePatterns` for the Supabase storage domain (and Unsplash only during dev/seed).
- Local assets: static import for above-the-fold hero (priority), lazy for below-fold.
- Always set `sizes` per breakpoint (doc 08) and explicit width/height or `fill` + aspect container to prevent CLS.
- Prefer AVIF/WebP; Next handles format negotiation.

## Oversized / duplicate flags
- The **277 webp are duplicated** in both `_legacy/assets/img` and `public/assets` — the final build should keep **one curated set**, not 277 hiking images.
- Fonts are duplicated in the same two places — keep one subset in `app/fonts`.
- `hero.mp4` size unverified — **[verify size; compress]**.
- amCharts geodata bundle is large — treat as performance risk (doc 17).

## Open items → doc 32
- Which of the 277 legacy webp (if any) are licensed for Toe Tripper use? Most are hiking stock and likely to be replaced.
- Confirm Supabase storage public URL domain for `remotePatterns`.
