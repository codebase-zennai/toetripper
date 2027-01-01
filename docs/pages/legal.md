# PAGE: Legal (Privacy Policy + Terms & Conditions)

- **URL:** `/privacy-policy`, `/terms-conditions`
- **PURPOSE:** Legal compliance.
- **SOURCE:** Content → Dev `app/privacy-policy`, `app/terms-conditions` (static text). Design → Legacy `privacy-policy`, `terms-of-service`.

## LAYOUT
1. Header → 2. PageHero (title) → 3. Long-form legal content (typographic) → 4. Footer + FloatingCTA

## COMPONENTS
`PageHero`, `ProseContent` (typography styles), `Footer`.

## DATA
Static content (migrate verbatim from dev).

## ANIMATIONS
Minimal; subtle fade-in only.

## RESPONSIVE
Single-column readable measure; comfortable line-height.

## SEO
Static metadata; canonical; likely `index` (or `noindex` per preference — decision doc 32).

## ACCESSIBILITY
Proper heading hierarchy within long content; skip link; readable contrast.

## IMPLEMENTATION NOTES
Trova route is `terms-of-service`; final uses dev's `terms-conditions`. Add a 301 from `terms-of-service` if it was ever public. Migrate legal text exactly — do not paraphrase.
