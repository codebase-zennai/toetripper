# 02 — Technology Stack Audit & Recommended Final Stack

> Audit phase. No dependencies installed or changed.

## Part 1 — Current stacks

### toetripper-dev (`package.json`)

| Category | Package | Version | Classification | Notes |
|----------|---------|---------|----------------|-------|
| Framework | `next` | 16.1.1 | REQUIRED | App Router |
| UI runtime | `react` / `react-dom` | 19.2.3 | REQUIRED | |
| Language | JavaScript | — | REPLACE | `jsconfig.json`, no TS |
| Compiler | `babel-plugin-react-compiler` + `reactCompiler:true` | 1.0.0 | KEEP (evaluate) | React Compiler enabled |
| CSS | `tailwindcss` v4 + `@tailwindcss/postcss` | ^4 | REQUIRED | Also ships legacy Webflow CSS |
| Lint/format | `@biomejs/biome` | 2.2.0 | KEEP | `biome check` / `biome format` |
| Backend | `@supabase/supabase-js` | ^2.100.1 | REQUIRED | DB + storage |
| Forms | `formik` | ^2.4.9 | REPLACE | Heavier than needed |
| Validation | `yup` | ^1.7.1 | REPLACE | Pairs with formik |
| Toasts | `react-toastify` | ^11.0.5 | KEEP-or-REPLACE | Admin + feedback |
| Alerts | `sweetalert2` | ^11.26.23 | REPLACE | Admin delete confirms; heavy |
| Rich text | `@tiptap/*` (7 pkgs) | ^2.10.5 | REQUIRED | Admin editor |
| Syntax hl | `lowlight` | ^3.1.0 | KEEP | tiptap code blocks |
| Animation | `framer-motion` | ^12.24.12 | REQUIRED | |
| Carousel | `swiper` | ^12.2.0 | EVALUATE | Legacy uses native scroll instead |
| Icons | `lucide-react` | ^0.562.0 | KEEP | |
| Auth hash | `bcryptjs` | ^2.4.3 | DEAD/UNUSED | Only in dead `lib/db/users.js` |
| Maps/charts | `@amcharts/amcharts5` + `-geodata` | ^5.17.1 / ^5.1.5 | EVALUATE | `RotatingGlobe` / `Earth_3D` |
| UI primitive | `@radix-ui/react-hover-card` | ^1.1.2 | EVALUATE | Single-purpose; confirm usage |

### toetripper-trova (`package.json`)

| Category | Package | Version | Classification | Notes |
|----------|---------|---------|----------------|-------|
| Framework | `next` | 16.3.4 | REQUIRED | Newer than dev — align versions |
| UI runtime | `react` / `react-dom` | 19.2.8 | REQUIRED | |
| Language | TypeScript | ^5 | KEEP | but every page has `// @ts-nocheck` |
| CSS | `tailwindcss` v4 + `@tailwindcss/postcss` | ^4 | REQUIRED | no utilities used in markup |
| Animation | `framer-motion` | ^13.2.0 | REQUIRED | only in `FramerAppear.tsx` |
| Lint | `eslint` + `eslint-config-next` | ^9 / 16.3.4 | KEEP | |

**Key gaps in trova:** no Supabase, no forms lib, no validation, no data layer, no analytics, no SEO/structured-data tooling, no smooth-scroll (`lenis`) despite `_legacy` using it.

> ⚠️ `toetripper-trova/AGENTS.md` warns this Next.js 16.3.x has breaking changes vs training data. Before implementation, the coding agent must read `node_modules/next/dist/docs/` for App Router API/convention changes.

---

## Part 2 — Recommended FINAL stack (Toe Tripper Trova)

Principle (Rule 8): add nothing that a simpler tool already covers. Every entry below is justified.

| Concern | Choice | Why | Server/Client | Necessity |
|---------|--------|-----|---------------|-----------|
| Framework | **Next.js App Router** (align on the trova 16.3.x line) | Both projects already use it; RSC for data/SEO | — | Required |
| Language | **TypeScript (strict, no `@ts-nocheck`)** | dev is untyped JS; trova disables TS. Real types prevent migration regressions | — | Required |
| Styling | **Tailwind v4 + a small CSS layer of design tokens** (`@theme`) | Both use Tailwind v4. Replace Framer's opaque UUID tokens with named tokens (doc 09). Drop Webflow + Framer minified CSS | — | Required |
| Data/back end | **Supabase (`@supabase/supabase-js`)** | Already the dev backend (blogs/destinations/packages/testimonials/gallery + storage) | Server for writes; RSC reads | Required |
| Data fetching | **RSC + `fetch`/server actions**; add **TanStack Query only if** interactive client filtering grows | Current dev fetches client-side in `useEffect`; RSC removes waterfalls and fixes SEO | Server-first | Required (RSC); Query optional |
| Forms | **React Hook Form + Zod** (replace Formik + Yup) | Lighter, better DX/perf, Zod doubles as server-action validation | Client form, server validate | Recommended |
| Rich text | **TipTap** (keep) | Admin editor already built on it; content stored as HTML | Client (admin only) | Required |
| Animation (reveal/micro) | **Framer Motion** (keep) | Matches `_legacy` Framer Motion semantics; already present | Client islands | Required |
| Smooth scroll | **Lenis** | `_legacy` uses Lenis on every page; trova conversion dropped it | Client | Required for fidelity |
| Scroll-linked/scrub (if any) | **CSS scroll-driven animations first; Framer Motion `useScroll` if needed** | Avoid GSAP unless a scrub effect truly needs it | Client | As-needed |
| Carousel/marquee | **CSS + native scroll / Framer Motion** (legacy uses NativeScroll); keep **Swiper only if** a true swipe carousel is required | Legacy testimonials are horizontal native scroll, not a slider lib | Client | Evaluate — likely drop Swiper |
| Icons | **lucide-react** (keep) | Already used; tree-shakeable | Either | Keep |
| Toasts | **sonner** or keep **react-toastify** | Admin/feedback feedback; sonner is lighter/modern | Client | Keep one |
| Confirm dialogs | **Radix AlertDialog / custom** (replace SweetAlert2) | SweetAlert2 is heavy for admin-only confirms | Client | Recommended replace |
| UI primitives | **Radix UI** (as needed: Dialog, DropdownMenu, Accordion, Tabs) | Accessible menu/mega-menu, FAQ accordion, feedback tabs, itinerary modal | Client | Recommended |
| Maps embed | **Native `<iframe>` Google Maps** (keep) | Contact page only; no JS SDK needed | Server-renderable | Keep |
| Globe/charts | **Evaluate `@amcharts/amcharts5`** | Only if `RotatingGlobe` is kept in the Trova design; heavy (~MBs). Prefer a lightweight globe or static hero video otherwise | Client, dynamic import | Evaluate — likely drop |
| Email | **Web3Forms** (keep) or move to server-side (Resend) | Existing lead flow; must hide access key server-side (doc 19) | Server action/route | Keep, secure |
| SEO | **Native Next Metadata API + JSON-LD** | dev already has JsonLd; use `generateMetadata` on dynamic routes | Server | Required |
| Auth (admin) | **Supabase Auth** or a proper session (replace hardcoded `1234/1234`) | Current admin auth is client-only hardcoded | Server | Required (security) |
| Analytics | **GA4 or Vercel Analytics/Plausible** (currently NONE) | No analytics exists today; add via `@next/third-parties` | Client script | Recommended (new) |
| Testing | **Vitest + Testing Library, Playwright, axe, Lighthouse CI** | See doc 27 | — | Recommended |

### Libraries to drop / avoid
- **Formik + Yup** → React Hook Form + Zod.
- **SweetAlert2** → Radix AlertDialog.
- **Swiper** → native scroll / Framer Motion (unless a genuine swipe carousel emerges).
- **bcryptjs** (dead) → real auth provider handles hashing.
- **`lib/auth`, `lib/db`** dead scaffolds → remove.
- Framer minified runtime CSS + Webflow CSS → replaced by the new design system.
- Do **not** re-introduce jQuery/AOS/GSAP — `_legacy` never used them.

### Version alignment note
dev is on `next@16.1.1`, trova on `next@16.3.4`. Build the final project on a **single pinned Next 16.3.x**, React 19.2.x. Pin exact versions (doc 19 dependency guidance).
