# PAGE: Travel Themes

- **URL:** `/travel-themes`
- **PURPOSE:** Browse trips by theme (honeymoon, adventure, etc.).
- **SOURCE:** Content → Dev `app/travel-themes/page.js` (ThemesHero, ThemesList; reuses about.css). Design → Legacy listing template.

## LAYOUT
1. Header → 2. PageHero → 3. Theme cards/list → 4. LeadForm/CtaBanner → 5. Footer + FloatingCTA

## COMPONENTS
`PageHero`, theme `Card` grid, `CtaBanner`, `LeadForm`.

## DATA
Currently static list in Dev. **Decision (doc 32):** keep static or model themes in Supabase. Recommend static config unless themes need CMS editing.

## ANIMATIONS
Grid stagger; card hover.

## RESPONSIVE
Grid 3→2→1.

## SEO
Static metadata; canonical.

## ACCESSIBILITY
Single H1; card links descriptive.

## LOADING / ERROR
Static; empty state if data-driven.

## IMPLEMENTATION NOTES
Drop dependence on `about.css`; use design system. Link themes to filtered packages/destinations if applicable.
