# 01 — Directory Inventory

> **Audit phase document. No code has been modified.**
> Workspace root: `c:\Users\hevardhans\Documents\GitHub\`
> Contains two sibling projects: `toetripper-dev` and `toetripper-trova` (the latter with a `_legacy` folder).

## Legend

| Flag | Meaning |
|------|---------|
| **ACTIVE** | Currently used by the running site |
| **LEGACY** | Left over from a previous stack/export, not idiomatic |
| **DEAD** | Present but never imported/executed |
| **PRESERVE** | Keep the content/behavior in the final build |
| **MIGRATE** | Move content/functionality into the final build |
| **REMOVE-EVENTUALLY** | Safe to delete after migration is verified |

---

## A. `toetripper-dev/` — CURRENT PRODUCTION SITE (content + functionality source of truth)

```
toetripper-dev/
├── app/                       # Next.js App Router (JavaScript, not TS)
│   ├── layout.js              # ACTIVE — root layout, global metadata, JsonLd, Poppins font, FloatingCTA, Webflow webfont script
│   ├── page.js                # ACTIVE — home page (client component; uses Hero2)
│   ├── globals.css            # ACTIVE — Tailwind v4 + legacy Webflow CSS
│   ├── not-found.js           # ACTIVE — custom 404
│   ├── sitemap.js             # ACTIVE — static + dynamic (Supabase) sitemap
│   ├── robots.js              # ACTIVE — robots.txt (disallow /admin, /api)
│   ├── favicon.ico
│   ├── about/                 # ACTIVE — page.js, layout.js (metadata), about.css, components/
│   ├── admin/                 # ACTIVE — CMS console (page.js), layout.js (noindex), components/ (12 files)
│   ├── api/                   # ACTIVE — 11 route handlers (see doc 13)
│   ├── blog/                  # ACTIVE — page.js + [slug]/page.js + layout.js
│   ├── contact/               # ACTIVE — page.js + layout.js + css
│   ├── components/            # ACTIVE — 28 shared components (see doc 05)
│   ├── destinations/          # ACTIVE — page.js + [slug]/page.js + components/
│   ├── feedback/              # ACTIVE — page.js (social feed + testimonials + form)
│   ├── gallery/               # ACTIVE — page.js (Photo Booth)
│   ├── packages/              # ACTIVE — page.js + [slug]/page.js + components/
│   ├── privacy-policy/        # ACTIVE — legal page + css
│   ├── services/              # ACTIVE — corporate-travels/, experiential-holidays/, mice-incentive/ (+ shared services.css)
│   ├── terms-conditions/      # ACTIVE — legal page + css
│   └── travel-themes/         # ACTIVE — themes hero + list
├── lib/
│   ├── supabase/
│   │   ├── server.js          # ACTIVE — service-role admin client (supabaseAdmin)
│   │   └── client.js          # DEAD? — anon client, no confirmed import in app/**
│   ├── auth/
│   │   ├── AuthContext.js     # DEAD — expects /api/auth/login (does not exist)
│   │   └── ProtectedRoute.js  # DEAD — redirects to /cms/login (does not exist)
│   ├── db/
│   │   ├── users.js           # DEAD — in-memory bcrypt user store (demo)
│   │   ├── media.js           # LEGACY/DEAD — scaffold
│   │   ├── packages.js        # LEGACY/DEAD — scaffold
│   │   ├── pages.js           # LEGACY/DEAD — scaffold
│   │   └── schema.js          # LEGACY/DEAD — scaffold
│   └── utils/                 # ACTIVE — slugify etc.
├── supabase/                  # ACTIVE (SQL) — schema + seed (see doc 12)
│   ├── supabase-schema.sql    # testimonials + gallery_items
│   ├── cms-schema.sql         # blogs + destinations + triggers + blog-images bucket (RLS disabled)
│   ├── alter_destinations_add_image_storage.sql
│   ├── alter_destinations_add_link_type_and_instagram_url.sql
│   ├── alter_packages_add_booking_link_and_travel_type.sql
│   └── supabase-data.sql      # seed: 16 testimonials + 4 gallery (Unsplash URLs)
├── public/
│   ├── images/                # 19 png + 13 jpg + 1 svg
│   ├── Brand Kit for Toe Tripper/  # logos
│   ├── Earth_3D/              # 3D globe assets (RotatingGlobe / amCharts)
│   ├── hero.mp4              # hero video
│   ├── Profile.png, image.png, next.svg, vercel.svg, window.svg, globe.svg, file.svg
├── about.md, BENTO_BOX_FIX.md, FORMS_ACTIVATION.md, README.md  # docs/notes
├── biome.json                 # Biome linter/formatter config
├── jsconfig.json              # JS path aliases
├── next.config.mjs            # reactCompiler: true
├── postcss.config.mjs         # @tailwindcss/postcss
├── package.json / package-lock.json
└── .gitignore
```

### Dev directory purpose & disposition

| Directory | Purpose | Used? | Disposition |
|-----------|---------|-------|-------------|
| `app/` (pages) | Full production site | ACTIVE | **PRESERVE/MIGRATE** all routes & content |
| `app/api/` | Supabase + email backend | ACTIVE | **MIGRATE** (see doc 13) |
| `app/components/` | 28 UI components (Webflow-styled) | ACTIVE | **REBUILD** using Trova design; preserve behavior |
| `app/admin/` | CMS console | ACTIVE | **MIGRATE + secure** (auth is hardcoded, see doc 19) |
| `lib/supabase/server.js` | DB access | ACTIVE | **MIGRATE** |
| `lib/supabase/client.js` | anon client | DEAD? | **REMOVE-EVENTUALLY** (verify no usage) |
| `lib/auth/` | login context/guard | DEAD | **REMOVE-EVENTUALLY** (replace with real auth) |
| `lib/db/` | scaffold stores | DEAD | **REMOVE-EVENTUALLY** |
| `supabase/` | schema + seed | ACTIVE | **MIGRATE** (fill packages table gap) |
| `public/` | media | ACTIVE | **MIGRATE** used assets, drop next.js sample svgs |

---

## B. `toetripper-trova/` — NEW REDESIGN (Next.js) — visual target, but implementation is suspect

```
toetripper-trova/
├── app/                       # Next.js App Router (TS, but every page has // @ts-nocheck)
│   ├── layout.tsx             # ACTIVE — Header + Footer + FramerAppear; metadata title/desc only
│   ├── page.tsx               # ACTIVE — home (static Framer-export JSX)
│   ├── globals.css            # ACTIVE — CNA boilerplate + extracted Framer CSS/tokens/fonts
│   ├── not-found.tsx          # ACTIVE — custom 404
│   ├── sitemap.ts             # ACTIVE — hardcodes placeholder domain example.com
│   ├── robots.ts              # ACTIVE — hardcodes example.com
│   ├── favicon.ico
│   ├── about/, contact/, gallery/, hikes/, journal/,
│   │   privacy-policy/, terms-of-service/   # ACTIVE static pages
│   ├── hikes/<10 slugs>/      # ACTIVE — hardcoded per-hike folders (no dynamic route)
│   └── journal/<2 slugs>/     # ACTIVE — hardcoded per-article folders
├── components/
│   ├── layout/Header.tsx      # ACTIVE — server component nav
│   ├── layout/Footer.tsx      # ACTIVE — server component footer (branded "Arbi")
│   └── FramerAppear.tsx       # ACTIVE — only client component; replays Framer appear anims
├── public/assets/             # ACTIVE — 277 webp + 76 woff2 + 1 png (mirror of _legacy)
├── public/*.svg               # CNA sample svgs
├── _legacy/                   # REFERENCE — original Framer export (see section C)
├── AGENTS.md, CLAUDE.md, README.md
├── eslint.config.mjs
├── next.config.ts             # headers: immutable cache /assets/*, nosniff
├── postcss.config.mjs         # @tailwindcss/postcss (no tailwind.config)
├── tsconfig.json
└── package.json / package-lock.json
```

### Trova directory purpose & disposition

| Directory | Purpose | Used? | Disposition |
|-----------|---------|-------|-------------|
| `app/` pages | Mechanical Framer→React export | ACTIVE | **REBUILD** — do not trust; use `_legacy` as design truth |
| `components/` (3 files) | Header, Footer, FramerAppear | ACTIVE | **REBUILD** as a real component library |
| `app/globals.css` | Framer token CSS + CNA boilerplate | ACTIVE | **REBUILD** — extract real design tokens (doc 09); drop geist boilerplate |
| `public/assets/` | Trova imagery + fonts | ACTIVE | **CURATE** — keep fonts + reusable imagery; Toe Tripper needs its own photos |
| `_legacy/` | Framer static export | REFERENCE | **PRESERVE** as read-only design reference; **REMOVE-EVENTUALLY** from shipping build |

---

## C. `toetripper-trova/_legacy/` — ORIGINAL TROVA FRAMER EXPORT (visual source of truth)

```
_legacy/
├── index.html                 # homepage (design truth)
├── hikes/index.html           # listing
├── hikes/<10 slugs>/index.html
├── gallery/index.html
├── about/index.html
├── contact/index.html
├── journal/index.html
├── journal/<2 slugs>/index.html
├── privacy-policy/index.html
├── terms-of-service/index.html
├── 404.html
├── assets/img/                # 277 .webp + 76 .woff2 + 1 .png favicon (flat, content-hashed)
├── _README.txt                # "Framer → Next.js Optimizer" static export note
├── vercel.json, _headers      # host config
```

- **All CSS is inline** in each page `<head>` (three `<style>` blocks: font-face, breakpoints, minified SSR component CSS).
- **All JS is remote**: the Framer runtime bundle lives on `framerusercontent.com` (not in the repo). Only inline `framer/appear` JSON blocks are locally readable — these are the authoritative animation specs (see doc 07).
- Disposition: **REFERENCE ONLY**. Extract design tokens, animation timings, layout structure, and imagery. Do not convert HTML to React mechanically (that mistake already produced the untrustworthy `app/`).

---

## D. Summary counts

| Metric | toetripper-dev | toetripper-trova | _legacy |
|--------|----------------|------------------|---------|
| Page routes | 18 (+404) | 16 (+404) | 13 pages |
| API routes | 11 | 0 | n/a (remote runtime) |
| Shared components | 28 | 3 | n/a |
| Public images | 33 (19 png, 13 jpg, 1 svg) + hero.mp4 + brand kit + Earth_3D | 277 webp | 277 webp |
| Fonts | Poppins (next-ish/Webflow) | 76 woff2 (Framer) | 76 woff2 |
| DB (Supabase) | 6 logical entities | none | none |

### Cross-cutting observations
1. **Two different brands.** `_legacy`/trova is **"Trova"**, an outdoor **hiking** brand ("Go Where the Trail Ends"). `dev` is **"Toe Tripper"**, an Indian **corporate/MICE/experiential travel** agency. The final product is *Toe Tripper* content in the *Trova* visual system.
2. **Trova `app/` is not authoritative.** It is a mechanical Framer export conversion with `// @ts-nocheck` on every page and no reusable components. Use `_legacy` for design intent.
3. **Dev carries real functionality** (Supabase CMS, forms, admin, SEO/JSON-LD) that Trova completely lacks.
4. **Significant dead code in dev** (`lib/auth`, `lib/db`, unused anon client) must not be carried forward blindly.
