# PAGE: 404 Not Found

- **URL:** any unmatched route (`not-found.tsx`)
- **PURPOSE:** Graceful dead-end recovery.
- **SOURCE:** Content → Dev `not-found.js` ("404 / Page Not Found" + links to `/` and `/packages`). Design → Legacy `404.html`.

## LAYOUT
1. Header
2. 404 hero: big "404", message, primary/secondary buttons (Home, Packages/Destinations), optional search
3. CtaBanner + Footer + FloatingCTA

## COMPONENTS
`Header`, `NotFoundHero`, `Button`, `CtaBanner`, `Footer`.

## DATA
None.

## ANIMATIONS
Subtle fade-in; reduced-motion safe.

## RESPONSIVE
Centered, scales down; buttons stack on mobile.

## SEO
Returns 404 status; `noindex`.

## ACCESSIBILITY
Single H1; focusable recovery links; clear messaging.

## IMPLEMENTATION NOTES
Use for both global 404 and `notFound()` from `[slug]` routes. Trova-styled per legacy 404.
