# 07 — Animation Specification

> Source of truth: the inline `framer/appear` JSON in each `_legacy` page. Runtime-only behaviors are marked **[re-author by observation]**. Rule 7/8: prefer CSS; use Framer Motion for orchestration; avoid GSAP unless a scrub effect truly requires it.

## Global motion rules
- Respect `prefers-reduced-motion`: disable transforms/opacity reveals, keep content visible. Legacy gates via `data-framer-appear-animation="no-preference"`.
- Reveal initial state in legacy: `opacity: 0.001; transform: none` (then animate to target). Use `opacity:0`→`1` + transform in the rebuild.
- Central config: one `motion` config module exporting shared easings, durations, and a `useReducedMotion` guard.

## Authoritative timing values (from homepage appear JSON)

| ID | Element | From → To | Type | Duration | Delay | Easing / spring |
|----|---------|-----------|------|----------|-------|-----------------|
| `1i9clgj` | Nav bar | opacity 0.001→1 | tween | 1.0s | 0.8s | ease `[0,0,1,1]` (linear) |
| `hp0t2i` (+`v3ld6o`/`1gk13lm` tablet/mobile) | Hero bg image | scale 1.05→1 (Ken-Burns) | tween | 1.5s | 0.1s | ease `[0.12,0.23,0.5,1]` |
| `17g4ef6` | Hero eyebrow/heading | opacity 0.001→1 | spring | 1.5s | 1.0s | bounce 0 |
| `1brlxjv` | Hero subheading/chips | opacity 0.001→1 | spring | 1.5s | 1.2s | bounce 0 |
| `1i6ulot`, `u5b1kv` | Additional staggered | opacity 0.001→1 | spring | 1.5s | 1.2s | bounce 0 |

**Intro cascade:** hero image zoom-settle (0.1s) → nav (0.8s) → heading (1.0s) → subhead/chips (1.2s). Section headings elsewhere use per-word `filter: blur(10px)` + `translateY(10px)` → cleared.

## Categorized inventory

### MICRO (CSS is sufficient)
| Animation | Trigger | States | Notes | Lib |
|-----------|---------|--------|-------|-----|
| Button hover (Primary/Light/Secondry) | hover/focus | bg/fg/scale shift | 150–200ms ease-out **[re-author]** | CSS |
| Link hover | hover | color/underline token | | CSS |
| Card hover | hover | subtle lift + shadow | use design-system shadow (doc 09) | CSS |
| Image hover (cards) | hover | scale 1→1.03/1.05 | overflow hidden | CSS |
| Icon hover | hover | color/translate | | CSS |
| Chip hover | hover | bg/border | | CSS |

### SECTION (Framer Motion)
| Animation | Trigger | Spec | Lib |
|-----------|---------|------|-----|
| Fade-in reveal | in-view (~10%) | opacity 0→1, tween/spring per table | framer-motion |
| Word-stagger blur | in-view | per-word blur(10px)+translateY(10px)→0, stagger ~40–60ms | framer-motion |
| Stagger children (grids/cards) | in-view | staggerChildren ~80–120ms | framer-motion |
| Metrics counters | in-view | count up to value, ~1.2–1.5s ease-out | framer-motion `useInView` + count hook |

### PAGE / ROUTE
| Animation | Trigger | Spec | Lib |
|-----------|---------|------|-----|
| Hero intro cascade | load | image→nav→heading→subhead (values above) | framer-motion |
| Route transition | navigation | subtle fade/slide (optional) — **[re-author / evaluate]** | framer-motion `AnimatePresence` |

### SCROLL
| Animation | Trigger | Spec | Lib |
|-----------|---------|------|-----|
| Smooth scroll (Lenis) | always | inertia scroll; disable in reduced-motion | lenis |
| Sticky/reveal nav | scroll pos | show/hide + bg on scroll — **[re-author]** | framer-motion / CSS |
| Ken-Burns hero | load | scale 1.05→1, 1.5s ease `[0.12,0.23,0.5,1]` | framer-motion / CSS |
| Parallax | scroll | none confirmed in legacy JSON; **[verify by observation]** | CSS scroll-driven / framer-motion `useScroll` if present |

### INTERACTIVE
| Animation | Trigger | Spec | Lib |
|-----------|---------|------|-----|
| Testimonial horizontal scroll | drag/scroll | native horizontal scroll; optional drag-momentum — **[re-author physics]** | native + framer-motion drag |
| FAQ accordion | click | height/opacity expand-collapse ~250–300ms | radix + framer-motion |
| Mobile menu overlay | hamburger | slide/fade overlay open/close — **[re-author]** | radix + framer-motion |
| Custom cursor | mousemove | follow cursor; desktop only — **[evaluate keep]** | custom |
| Modal (itinerary/lightbox) | open | fade+scale in, backdrop fade | radix + framer-motion |

## Library decision (Rule: CSS first)
- **CSS sufficient:** all MICRO hovers, Ken-Burns (can be pure CSS `@keyframes scale`), simple fades.
- **Framer Motion better:** orchestrated cascades, in-view staggers, word-split blur, drag momentum, modal/accordion motion, route transitions.
- **GSAP:** **not recommended** — legacy used none; no scrub-heavy timeline effects were found. Only introduce if a genuine scroll-scrub scene is discovered on the live legacy site (document in doc 31 first).
- **Lenis:** required for scroll fidelity.

## Reduced-motion behavior (required)
- Lenis disabled (native scroll), Ken-Burns off, reveals become instant, counters jump to final value, cursor off, route transitions off.
