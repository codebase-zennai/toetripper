# 11 — Font Strategy

## Current state
| Project | Fonts | Delivery | Issues |
|---------|-------|----------|--------|
| **Dev** | Poppins | Loaded in `layout.js` + a Webflow web-font `<Script>` | Wrong family for Trova look; extra render-blocking Webflow loader |
| **Trova** | Cabinet Grotesk (+Variable), Inter, Inter Display, Clash Grotesk | 76 `.woff2` via raw `@font-face` in `globals.css`; **no `next/font`** | References undefined `--font-geist-sans/mono` (CNA boilerplate); FOUT/CLS risk not managed by Next |
| **Legacy** | Same Trova families | Inline `@font-face` + Arial fallback faces with `ascent-override`/`size-adjust`; `font-display: swap` | Design truth |

## Target fonts (final = Trova look)
| Role | Family | Weights needed | Format |
|------|--------|----------------|--------|
| Display/headings | **Cabinet Grotesk Variable** (fallback Cabinet Grotesk 500/700) | variable wght (or 400/500/700) | woff2 |
| Body/UI | **Inter** / **Inter Display** | 400/500/700 (+ italic if used) | woff2 |
| Accent (optional) | **Clash Grotesk** | 400/700 | woff2 |

Drop **Poppins** and the **Webflow font loader** entirely.

## Recommended implementation: `next/font/local`
Use `next/font/local` to self-host, giving automatic:
- font subsetting/preloading, `size-adjust` fallback metrics (kills CLS), no external requests, and CSS variables for Tailwind `@theme`.

```
app/fonts.ts (illustrative)
- localFont({ src: 'fonts/CabinetGrotesk-Variable.woff2', variable: '--font-display', display: 'swap', weight: '400 700' })
- localFont({ src: [Inter 400/500/700 ...], variable: '--font-body', display: 'swap' })
- (optional) Clash Grotesk → '--font-accent'
```
Then in `@theme` (globals.css): `--font-display: var(--font-display)`, `--font-body: var(--font-body)`.

## Preventing FOUT / CLS / over-download
- **CLS:** `next/font` injects adjusted fallback metrics automatically (equivalent to legacy's Arial `ascent-override`/`size-adjust`). Set matching fallback stacks.
- **FOUT:** `display: 'swap'` (matches legacy). Preload only the fonts used above the fold (display + body 400/500).
- **Over-download:** ship only the weights/subsets actually used. The legacy folder has 76 woff2 (many Inter unicode-range subsets + weights). Include only Latin subsets + required weights; let `next/font` subset. Do **not** copy all 76 blindly.
- Remove the raw `@font-face` block from the Framer CSS once `next/font` is in place to avoid double-loading.

## Verification
- Lighthouse: no layout shift from fonts; fonts self-hosted (no third-party font requests).
- Confirm variable-font axis (`wght`) renders headings at 500 as legacy specifies.
