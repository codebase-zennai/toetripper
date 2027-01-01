# 18 — Accessibility Plan

> Neither project shows evidence of a deliberate a11y pass. The Framer export and Webflow markup can produce div-soup and missing semantics. Rebuild with accessibility built in.

## Findings & requirements

| Area | Current risk | Requirement |
|------|--------------|-------------|
| Semantic HTML | Framer/Webflow div-heavy markup | Use `header/nav/main/section/article/footer`, `<button>` vs `<a>` correctly |
| Heading hierarchy | inconsistent; multiple/none `h1` | Exactly one `<h1>` per page; no skipped levels |
| Alt text | many images lack alt | Descriptive `alt` on all `next/image`; `alt=""` for decorative |
| Keyboard nav | dropdowns/menus were runtime-driven | Full keyboard operation (Tab/Enter/Esc/Arrows) via Radix |
| Focus states | custom cursor may hide focus | Visible `:focus-visible` rings using `--color-primary`; never remove outlines without replacement |
| ARIA | none confirmed | Proper roles/labels on nav, dropdowns, tabs (feedback), accordion (FAQ), dialogs (modals), forms |
| Forms | labels not guaranteed | `<label for>`, `aria-describedby` for errors, `aria-invalid`, error summaries |
| Color contrast | sage/green palette needs checking | Verify text on backgrounds meets WCAG AA (4.5:1 body, 3:1 large). Muted grays on sage are borderline — test |
| Dialogs/menus | Framer runtime | Radix Dialog/Menu/Accordion/Tabs (focus trap, aria-modal, restore focus) |
| Reduced motion | partially honored | Respect `prefers-reduced-motion` across all animation (doc 07) |
| Skip link | none | Add "Skip to content" link |
| Language | dev ok; trova `lang="en"` | Keep `<html lang>` correct |
| Media | `hero.mp4` | Muted/decorative or provide controls/captions; not autoplay with sound |
| Custom cursor | hides system cursor | Must not impair usability; disable on touch; keep focus visible |

## Component-specific
- **Header/menu:** Radix NavigationMenu/DropdownMenu; arrow-key navigation; `aria-expanded`.
- **Mobile drawer:** focus trap, Esc close, `aria-modal`, background inert.
- **FAQ:** Radix Accordion (`button` triggers, `aria-expanded`, region association).
- **Feedback tabs:** Radix Tabs (`role=tablist/tab/tabpanel`).
- **Modals (itinerary/lightbox):** Radix Dialog.
- **Toasts:** `role=status`/`aria-live=polite`.
- **Carousels/testimonials:** keyboard-scrollable; visible focus; not keyboard traps.

## Testing
- Automated: **axe-core** / Playwright + axe on every route.
- Manual: keyboard-only pass, screen reader (NVDA/VoiceOver) on key flows, contrast audit of the palette.
- Note: full WCAG conformance requires manual testing with assistive tech and expert review; automated checks are necessary but not sufficient.

## Target
- WCAG 2.1 AA as the working standard; zero critical axe violations; all interactive elements keyboard-operable.
