# 09 — Design System (extracted from Trova `_legacy`)

> Framer stored tokens under opaque UUID CSS variables. This document assigns **named semantic tokens** for the rebuild (Tailwind v4 `@theme`). Hex values are extracted from the legacy inline CSS.

## Colors

### Brand / primary
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#1a3d1f` | Deep forest green — primary buttons, key accents |
| `--color-accent-tan` | `#8c7b5e` | Warm tan accent |
| `--color-accent-warm` | `#b9836a` | Secondary warm accent |

### Backgrounds / surfaces (sage/off-white family)
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-bg` | `#eef2ec` | Page/section background, secondary button bg |
| `--color-surface` | `#f7f9f4` | Off-white surface / light text on dark |
| `--color-surface-2` | `#f6f4ed` | Alt surface |
| `--color-surface-3` | `#f2f0ea` | Alt surface |
| (also) | `#fafaf7`, `#f8f6f3`, `#efeeea` | Additional neutrals |

### Text
| Token | Hex | Usage |
|-------|-----|-------|
| `--color-text` | `#282828` | Primary text (near-black) |
| `--color-text-strong` | `#1c1c1a` / `#212120` | Headings |
| `--color-text-muted` | `#5c5c58` / `#646464` / `#6d6a67` | Muted text |
| `--color-text-on-dark` | `#f7f9f4` | Text on dark/photo |
| `--color-footer-muted` | `#d8dbd4` | Footer/eyebrow muted |

### Grays / borders
`#464a52`, `#545454`, `#9a948e`, `#d8dbd4`, `#e8e8e8` → `--color-border`, `--color-muted-*`.

### Overlays
`#000000d9`, `#000c`, `#0006`, `#ffffff9e`, `#fffc`, `#8888881a` → image overlays / scrims.

### Notes
- `#4f46e5` (indigo) appears as an unused default link token — **do not** use; it is not part of the brand.
- Map each named token to a Tailwind color in `@theme` (e.g. `--color-primary`), replacing all Framer UUID vars.

## Typography

### Font families
| Role | Family | Weights |
|------|--------|---------|
| Display / headings | **Cabinet Grotesk Variable** (and Cabinet Grotesk) | 400/500/700 (variable wght) |
| UI / secondary heads | **Cabinet Grotesk** | 500 |
| Body / UI | **Inter** / **Inter Display** | 400/500/700 (+ italics) |
| Accent (optional) | **Clash Grotesk** | 400/700 |

All self-hosted `.woff2` with `font-display: swap` and Arial fallback faces (ascent-override/size-adjust) to prevent CLS. See doc 11 for `next/font/local` setup.

### Type scale (px)
`14, 16, 20, 24, 28, 36, 40, 48, 56, 64, 96`

| Style | Family | Size (desktop→mobile) | Weight | Line-height | Letter-spacing |
|-------|--------|-----------------------|--------|-------------|----------------|
| H1 / display | Cabinet Grotesk Var | 96/64 → 40 | 500 | 1.0–1.1em | −0.03em |
| H2 | Cabinet Grotesk Var | 48 → 40 | 500 | 1.1→1.2em | −0.03em |
| H3 | Cabinet Grotesk | 36 → 28 | 500 | 1.2em | −0.03em |
| H4 | Cabinet Grotesk | 24 → 20 | 500 | 1.3em | 0em |
| Body | Inter | 16 (18 opt) | 400 | 1.4–1.6em | 0em |
| Caption | Inter | 14 | 400/500 | 1.4em | 0em |
| Button | Inter/Cabinet | 16 | 500 | 1em | 0em |
| Nav | Inter | 16 | 500 | 1em | 0em |

Line-heights in use: 1, 1.1, 1.2, 1.3, 1.4em. `text-wrap: balance` on hero headings.

## Spacing
- Scale (gaps/padding, px): `4, 8, 10, 16, 20, 24, 32, 40, 48` (+ larger 60/80 for sections).
- Section padding: `60px 32px` (desktop) / `60px 24px` / `48px 16px`.
- Container max-width: **1330px**; content gutters 16–32px.
- Grid/card gaps: 24–48 desktop, 16–24 mobile.

## Radius
`4px` (inputs/chips), `8px` (buttons/cards — default), `16px` (large cards/media). `0px` and `inherit` used situationally.

## Shadows
Single layered card shadow token:
```
0px 0.60px 1.08px -1.25px rgba(61,61,61,0.72),
0px 2.29px 4.12px  -2.5px rgba(61,61,61,0.64),
0px 10px  18px   -3.75px rgba(61,61,61,0.25)
```
→ `--shadow-card`. Provide a lighter `--shadow-hover` variant for lift on hover.

## Borders
1px solid using `--color-border` (`#e8e8e8`/`#d8dbd4`); subtle dividers.

## Grid / layout
- **Flexbox-based** column/row stacks with `gap`, `place-content`, `max-width:1330px` centered.
- Rebuild with a `Container` component + CSS grid where appropriate (cards) while matching legacy proportions.

## Breakpoints
Desktop ≥1200, tablet 810–1199.98, mobile ≤809.98; type tiers ≥1440 / 1200–1439 / ≤1199 (doc 08).

## Buttons
| Variant | Bg | Fg | Radius | Legacy name |
|---------|----|----|--------|-------------|
| Primary | `#1a3d1f` | `#f7f9f4` | 8px | "Primary" |
| Light | `#eef2ec`/`#fff` | `#282828` | 8px | "Light" |
| Secondary | transparent/border | `#282828` | 8px | "Secondry" |

Hover transitions ~150–200ms (doc 07 F10, re-author exact values).

## Forms
Inputs: radius 4–8px, 1px border `#e8e8e8`, focus ring `--color-primary`, label 14–16px Inter, error text warm/red. See doc 14/18.

## Cards
Radius 8–16px, `--shadow-card`, image top (4:3/3:2), padding 16–24px, hover lift + image scale.

## Images
Rounded corners (8–16px), object-fit cover, overlays for text legibility (`#000000d9` gradients). `next/image` everywhere (doc 10).

## Icons
Legacy uses inline SVG. Rebuild with **lucide-react**, sized 16/20/24, color inherits text token.

## Deliverable
Encode all of the above as named tokens in `app/globals.css` `@theme` (Tailwind v4). Remove the create-next-app geist boilerplate and Framer UUID variables.
