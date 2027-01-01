# PAGE: Services (3 pages)

- **URL:** `/services/corporate-travels`, `/services/experiential-holidays`, `/services/mice-incentive`
- **PURPOSE:** Explain each service line; capture B2B leads.
- **SOURCE:** Content → Dev `app/services/*` (ServicesHero, service bento/features, Metrics, NewsletterCTACorporate/Experiential/Mice). Design → Legacy content template.

## LAYOUT (shared template, per-service content)
1. Header
2. ServiceHero (service name, value prop, CTA)
3. Feature/bento sections (service-specific)
4. Metrics
5. Process / how-it-works (if present)
6. LeadForm (service `formType`) + CtaBanner
7. Footer + FloatingCTA

## COMPONENTS
`PageHero`/`ServiceHero`, `ServicesBento`, `Metrics`, `LeadForm` (single component with `variant`/`formType` prop replacing the 4 NewsletterCTA variants), `CtaBanner`, `FAQ` (optional).

## DATA
Static content per service; lead form → server action (form_type per service).

## API
Lead → server action → Web3Forms.

## ANIMATIONS
Section reveals; bento hover; counters.

## RESPONSIVE
Bento → 2col → stacked; metrics row → grid → stack.

## SEO
Keep per-route static metadata (dev has it). Add `Service` JSON-LD. Canonical per route.

## ACCESSIBILITY
Single H1 per page; bento cards keyboard-focusable if interactive.

## LOADING / ERROR
Mostly static; form states per doc 22.

## DEPENDENCIES
Consolidated `LeadForm`; shared services layout.

## IMPLEMENTATION NOTES
Merge the 4 NewsletterCTA variants into one parameterized `LeadForm`. Preserve each service's distinct copy and metrics.
