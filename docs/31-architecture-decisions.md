# 31 — Architecture Decision Log

Each decision is traceable to Dev, Trova, Legacy, or technical best practice (Rule 15).

### ADR-01 — Rebuild, don't convert
**Decision:** Rebuild Trova as composed React/Next components; do not trust or extend the existing mechanical Framer→React conversion.
**Reason:** trova `app/` is `@ts-nocheck` static Framer markup with no reusable components and lost runtime behavior (doc 06). Rules 1, 5, 6.
**Alternatives:** patch the existing conversion — **rejected** (unmaintainable, behavior missing).

### ADR-02 — Dev = functionality/content truth; Legacy = design truth
**Decision:** Content/IA/logic from Dev; visual/animation from Legacy. Trova Next.js is only a weak visual hint.
**Reason:** prompt mandate + audit (docs 01–06).

### ADR-03 — TypeScript strict
**Decision:** TS strict; remove all `@ts-nocheck`.
**Reason:** Dev is untyped JS; trova disables TS. Type safety reduces migration regressions.

### ADR-04 — RSC-first with client islands
**Decision:** Server Components by default; client only for interactivity/animation/forms/admin.
**Reason:** Dev client-fetches everything (waterfalls, no SEO). Rules 10; docs 12/17/24.
**Alternative:** keep client-heavy pages — rejected (perf/SEO).

### ADR-05 — React Hook Form + Zod (replace Formik + Yup)
**Reason:** lighter, better perf/DX; Zod reuse for server-action validation. Doc 02/14.
**Alternative:** keep Formik/Yup — rejected (bundle/DX).

### ADR-06 — Framer Motion + Lenis; CSS-first; no GSAP
**Decision:** Reveal/orchestration via Framer Motion; smooth scroll via Lenis; simple effects via CSS; GSAP only if a real scrub scene appears.
**Reason:** Legacy uses Framer Motion + Lenis, no GSAP (doc 06/07). Rules 7/8.

### ADR-07 — Radix UI for menus/accordion/tabs/dialogs (replace SweetAlert2)
**Reason:** accessible primitives for lost runtime behaviors (nav, FAQ, feedback tabs, modals); SweetAlert2 heavy. Doc 02/18.

### ADR-08 — Keep Supabase; secure it
**Decision:** Keep Supabase DB/storage; add auth to APIs; move service key server-only; consider RLS.
**Reason:** it is the working backend (doc 12/13); current setup is insecure (doc 19). Rule 11.

### ADR-09 — Keep Web3Forms but server-side
**Decision:** Keep Web3Forms for email delivery, but submit via server action/route with env key; rotate exposed key.
**Reason:** minimal change to working flow; fixes secret exposure (doc 19). Alternative: Resend — deferred.

### ADR-10 — Consolidate the 4 NewsletterCTA variants into one LeadForm
**Reason:** duplication (Rule 21/9); one component with `variant`/`formType`. Doc 05.

### ADR-11 — Replace Poppins/Webflow fonts with Trova fonts via next/font
**Reason:** final = Trova look; kill FOUT/CLS and Webflow loader. Doc 11.

### ADR-12 — Dynamic routes for packages/destinations/blog; drop hardcoded hike/journal folders
**Reason:** Trova hardcodes hikes/journal per folder (placeholder hiking content). Dev is CMS-driven. Doc 03/12.

### ADR-13 — Named design tokens (replace Framer UUID vars + geist boilerplate)
**Reason:** maintainability; Tailwind v4 `@theme`. Doc 09.

### ADR-14 — Docs live at workspace root `docs/`
**Reason:** the spec spans both sibling repos; a root `docs/` is the shared source of truth. (Move into the final repo when it is created.)

### ADR-15 — Feedback moderation instead of auto-publish
**Reason:** current auto-publish is abuse-prone (doc 19); default `is_published:false`.

### Open decisions (need stakeholder input → doc 32)
- Analytics vendor (GA4 vs Vercel/Plausible).
- Promote Packages/Destinations into primary nav.
- Keep or drop RotatingGlobe (amCharts).
- Surface Blogs admin tab.
- Keep Swiper or fully native scroll.
- Final brand naming ("Toe Tripper Trova" vs "Toe Tripper").
