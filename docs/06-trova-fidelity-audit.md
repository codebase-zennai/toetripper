# 06 — Trova Legacy → Next.js Visual Fidelity Audit

> Compares **`_legacy`** (Framer export = design truth) against the **current `toetripper-trova` Next.js** conversion. Rule 1: do not trust the existing conversion.

## Root cause of fidelity loss

The Trova Next.js app was produced by **mechanically converting the Framer HTML export into React**. Consequences:
- Pages are giant static JSX trees of `framer-*` classes and inline token styles, `// @ts-nocheck` on every file.
- The Framer **runtime is remote** (`framerusercontent.com/.../script_main.*.mjs`) and was **not** ported. Only the inline `framer/appear` JSON survived.
- The conversion reproduces static markup but **loses runtime-driven behavior**: Lenis smooth scroll, custom cursor, mobile menu transitions, FAQ accordion, testimonial horizontal-scroll physics, and hover micro-interactions all lived in that remote bundle.
- `FramerAppear.tsx` re-implements only the scroll/appear reveals by reading the JSON — a fragile hack, not a design system.

## Discrepancy register

| # | Element | Legacy behavior | Current Next.js behavior | Expected | Why current is wrong | Recommended impl | Library | Complexity | Priority |
|---|---------|-----------------|--------------------------|----------|----------------------|------------------|---------|-----------|----------|
| F1 | Smooth scroll | Lenis on every page (`html.lenis`, `.lenis-smooth`) | **Missing** — native scroll | Lenis-driven inertia scroll | Runtime not ported | `ScrollProvider` wrapping app with Lenis | lenis | Low | P1 |
| F2 | Hero background | Ken-Burns `scale 1.05→1`, 1.5s, custom ease | Static image (appear JSON may partially apply) | Zoom-settle on load | Not wired reliably | `KenBurnsImage` (Framer Motion / CSS) | framer-motion | Low | P0 |
| F3 | Intro cascade | nav(0.8s)→heading(1.0s)→subhead/chips(1.2s) staggered springs | Inconsistent; depends on JSON replay | Ordered spring cascade | Replay hack timing/gating unreliable | `Appear`/`StaggerReveal` primitives | framer-motion | Med | P0 |
| F4 | Section heading reveal | Per-word `blur(10px)+translateY(10px)`→clear | Often static | Word-stagger blur reveal | Not implemented as component | `StaggerReveal` with word split | framer-motion | Med | P1 |
| F5 | Custom cursor | Framer cursor lib (`.framer-cursor-none`) | **Missing** | Custom cursor (desktop only) | Runtime not ported | Optional custom cursor; **evaluate necessity** | custom | Low | P3 |
| F6 | Sticky nav | Absolute, transform-animated, reveal on load | Static header | Sticky + reveal + scroll state | Behavior lost | `Header` w/ scroll listener + Framer Motion | framer-motion | Med | P0 |
| F7 | Mobile menu | `NavigationContainer` hamburger overlay w/ open transition | Unknown/likely non-functional | Animated drawer/overlay | Runtime not ported | Radix Dialog/Drawer + motion | radix + framer-motion | Med | P0 |
| F8 | FAQ accordion | Runtime expand/collapse w/ height animation | Static markup | Accessible animated accordion | Behavior lost | Radix Accordion + motion | radix | Low | P1 |
| F9 | Testimonials | Horizontal `NativeScroll` region | Static row | Horizontal scroll/drag | Behavior lost | native scroll + optional drag (Framer Motion) | framer-motion | Med | P1 |
| F10 | Buttons/links hover | Variant transitions (Primary/Light/Secondry) + link color | CSS only, timings lost | Consistent hover transitions | Runtime timings gone | `Button` variants w/ CSS transitions | CSS | Low | P1 |
| F11 | Fonts | Cabinet Grotesk/Inter via @font-face, swap + fallback overrides | @font-face preserved but no `next/font` | `next/font/local` with fallback metrics | Risk of CLS/FOUT | `next/font/local` (doc 11) | next/font | Low | P1 |
| F12 | Design tokens | Named intent via Framer UUID tokens | Opaque UUID CSS vars, unused Tailwind `@theme` + geist boilerplate | Named semantic tokens | Unmaintainable; boilerplate leftover | Rebuild tokens (doc 09) | Tailwind v4 `@theme` | Med | P0 |
| F13 | Reduced motion | Gated via `data-framer-appear-animation=no-preference` | Partially honored by FramerAppear | Respect `prefers-reduced-motion` everywhere | Inconsistent | central motion config | framer-motion | Low | P1 |
| F14 | SEO/domain | (n/a static export) | sitemap/robots hardcode `example.com`; no JSON-LD/OG | Real domain + JSON-LD + OG | Placeholder shipped | doc 16 | Next Metadata | Low | P0 |
| F15 | TypeScript | (n/a) | `// @ts-nocheck` everywhere | Real types | No type safety | Rebuild typed | TS | — | P1 |

## Guidance
- **Do not** re-run an HTML→React converter (Rule 5). Rebuild pages as composed components.
- Treat the inline `framer/appear` JSON values (doc 07) as the **numerical source of truth** for reveal timings, but implement them as reusable Framer Motion variants, not a JSON replayer.
- For behaviors that live only in the remote runtime (F5, F7, F8, F9 physics), **re-author by observation** of the live legacy site; document chosen values in doc 07 and the decision log (doc 31).
