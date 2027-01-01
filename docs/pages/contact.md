# PAGE: Contact

- **URL:** `/contact`
- **PURPOSE:** Enable enquiry/appointment; show office + channels.
- **SOURCE:** Content → Dev `app/contact/page.js` (hero, "Book an Appointment" form, info cards, map). Design → Legacy `contact/index.html` (two-column). Note: Trova's contact form is **non-functional** — must be wired.

## LAYOUT
1. Header
2. PageHero ("CONTACT" with animated subheading)
3. Two-column: ContactForm (name, email, message) + ContactInfo cards
4. Contact info: phone **+91 98866 89001**; emails **nikita@ / packages@ / traveldesk@ / info@toetripper.com**; address **Mehta House, Dhobitalao, Mumbai 400002**
5. Side image (`/images/explore2.jpg` or Trova imagery)
6. "Find Our Office" — Google Maps `<iframe>`
7. FAQ (optional) + Footer + FloatingCTA

## COMPONENTS
`PageHero`, `ContactForm` (RHF+Zod), `ContactInfoCard`, `MapEmbed`, `FAQ`.

## DATA
Static contact info from `lib/config/site.ts`.

## API
Form → **server action → `/api/contact`** (Web3Forms key server-side; rotate exposed key). Success/error states.

## ANIMATIONS
Hero subheading animation; section reveal; info-card hover.

## RESPONSIVE
Two-column → stacked; map full-width below form on mobile.

## SEO
Static metadata; `ContactPage` + Organization `contactPoint` JSON-LD; canonical.

## ACCESSIBILITY
Labeled fields, error summary, `aria-invalid`; map iframe titled; phone/email as `tel:`/`mailto:` links.

## LOADING / ERROR
Submitting/disabled state; success confirmation; failure retry (doc 22).

## DEPENDENCIES
Config module; CSP frame-src for Google Maps.

## IMPLEMENTATION NOTES
Wire the form (Trova's is dead). Move Web3Forms submission server-side; add spam protection. Fire `contact_submit` analytics.
