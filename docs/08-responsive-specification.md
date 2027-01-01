# 08 — Responsive Design Specification

> Legacy breakpoints (Framer): **desktop ≥1200px**, **tablet 810–1199.98px**, **mobile ≤809.98px**. Additional type tiers at **≥1440**, **1200–1439**, **≤1199**. Container max-width **1330px**. Layout is **flexbox**, not grid.

## Breakpoint strategy for the rebuild
Adopt Tailwind v4 breakpoints aligned to legacy intent:

| Token | Width | Legacy equivalent |
|-------|-------|-------------------|
| (base) | ≤809px | mobile |
| `md` | ≥810px | tablet |
| `lg`/`xl` | ≥1200px | desktop |
| `2xl` | ≥1440px | large desktop / type tier |

Test widths (per prompt): 320, 375, 390, 414, 480, 768, 1024, 1280, 1440, 1920, ultra-wide.

## Per-component responsive behavior

| Component | Desktop (≥1200) | Tablet (810–1199) | Mobile (≤809) |
|-----------|-----------------|-------------------|---------------|
| **Header/Nav** | Full nav + dropdowns + CTA; sticky | Condensed nav or hamburger | Hamburger → overlay drawer; logo + CTA |
| **Home hero** | Full-bleed image, large H1 (56–96px), eyebrow + chips | Reduced H1 (40–48px), chips wrap | H1 ~36–40px, image maintains aspect, chips stack/scroll |
| **Section headings** | 48px (H2) | 40px | 36px |
| **Featured/packages grid** | 3–4 cols flex | 2 cols | 1 col |
| **Destination/blog cards** | 3 cols | 2 cols | 1 col |
| **Services bento** | multi-cell bento | 2 cols | stacked |
| **Metrics** | row of 3–4 | 2×2 | stacked, counters keep |
| **Testimonials** | horizontal scroll row | horizontal scroll | horizontal scroll (swipe) |
| **FAQ** | two-col or centered | single col | single col, full-width rows |
| **Footer** | 3–4 columns + CTA banner | 2 columns | stacked, accordion optional |
| **Contact** | two-col (info + form + map) | stacked or 2-col | single col; map below form |
| **Lead form (modal)** | centered modal, 2-col fields | modal, fields wrap | full-screen sheet, single col |
| **Gallery** | masonry/grid 3–4 | 2 | 1–2 |
| **Floating CTA (WhatsApp)** | bottom-right | bottom-right | bottom-right, thumb-safe |

## Typography scaling
- H1/display: 96/64 → 56/48 → 40/36.
- H2: 48 → 40 → 36. H3: 36 → 28. H4: 24 → 20. Body: 16 (18 optional desktop). Caption: 14.
- Line-height tightens on large headings (1.0–1.1em), relaxes for body (1.4–1.6).
- Letter-spacing −0.03em on headings, 0 on body.

## Spacing changes
- Section padding: `60px 32px` desktop → `48px 24px` tablet → `48px 16px` mobile (mirrors legacy `60px32 / 60px24 / 48px16`).
- Grid gaps: 24–48 desktop → 16–24 mobile.

## Image aspect ratios
- Hero: full-bleed 16:9 / cover. Cards: 4:3 or 3:2 consistent. Gallery: mixed with fixed container ratios to avoid CLS. Use `next/image` `sizes` per breakpoint (doc 10, 17).

## Navigation behavior
- Desktop: hover/click dropdowns (Services, Stories) — use Radix Menu for keyboard access.
- Tablet/Mobile: hamburger → animated overlay drawer; dropdowns become expandable groups. Sticky header with scroll-state background (doc 07 F6/F7).

## Touch & interaction
- Min 44×44px tap targets. Testimonials/gallery swipeable. Disable custom cursor and hover-only affordances on touch. Ensure focus-visible styles for keyboard.

## Animation changes by breakpoint
- Ken-Burns and heavy reveals may be reduced on mobile for performance. Hero appear cascade preserved but can shorten delays on mobile. All disabled under reduced-motion (doc 07).
