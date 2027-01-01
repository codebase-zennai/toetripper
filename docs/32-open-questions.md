# 32 — Open Questions / Needs Investigation

> Rule 14: document uncertainty, do not guess. Each item: what's unknown, evidence, required action.

### Q1 — Packages database schema (DDL) missing
**Unknown:** `CREATE TABLE` for `packages`, `package_highlights`, `package_itinerary`, `package_inclusions`, `package_exclusions`, `package_images`.
**Evidence:** `supabase/` has only `ALTER` statements referencing `public.packages`; no create scripts. API relies on nested selects + `ON DELETE CASCADE`.
**Action:** export the live schema from Supabase; commit reconstructed DDL before Phase 5.

### Q2 — package-images storage bucket provisioning
**Unknown:** where/how bucket `package-images` was created.
**Evidence:** upload route uses it; no bucket-creation SQL (unlike gallery which auto-creates).
**Action:** confirm bucket exists + policies; add provisioning script.

### Q3 — Is the anon Supabase client used anywhere?
**Unknown:** `lib/supabase/client.js` (anon) has no confirmed import.
**Action:** grep final usage; if unused, remove; if RLS is enabled later, wire it for public reads.

### Q4 — Real admin credentials / auth provider
**Unknown:** intended production admin auth (currently hardcoded `1234/1234`; dead demo `admin@example.com/admin123`).
**Action:** decide provider (Supabase Auth recommended); provision admin user(s).

### Q5 — Web3Forms key ownership + rotation
**Unknown:** who owns the exposed key `daf9a9ea-...`; whether server routes' `WEB3FORMS_ACCESS_KEY` is the same.
**Action:** rotate key; store server-side; confirm recipient emails.

### Q6 — Analytics vendor + consent requirements
**Unknown:** preferred analytics; EU/consent obligations.
**Action:** choose GA4 vs Vercel/Plausible; define consent (doc 20/31).

### Q7 — FAQ content
**Unknown:** Toe Tripper FAQ copy (legacy FAQ is hiking-specific).
**Action:** author FAQ content per page or omit the section.

### Q8 — Imagery licensing
**Unknown:** rights to the 277 legacy hiking webp and Unsplash seed images for Toe Tripper production use.
**Action:** source owned/licensed Toe Tripper photography; replace seed URLs.

### Q9 — Legacy hiking URLs indexing / redirects
**Unknown:** were `/hikes/*`, `/journal/*`, or `terms-of-service` ever public under the Toe Tripper domain?
**Action:** check Search Console/analytics; add 301s only if indexed.

### Q10 — Nav promotion
**Unknown:** whether Packages/Destinations/Blog/Travel-Themes should be in primary nav (dev nav omits them).
**Action:** confirm IA with stakeholder (recommend adding Packages + Destinations).

### Q11 — RotatingGlobe / amCharts
**Unknown:** whether the 3D globe belongs in the Trova design.
**Action:** decide keep (dynamic import) vs drop (doc 02/17).

### Q12 — Blogs admin tab
**Unknown:** should the coded-but-hidden Blogs manager be surfaced?
**Action:** confirm; enable tab if blogs are actively authored.

### Q13 — Feedback publish policy
**Unknown:** auto-publish vs moderation preference.
**Action:** confirm (recommend moderation, doc 31 ADR-15).

### Q14 — Contact recipients / routing
**Unknown:** correct routing among nikita@/packages@/traveldesk@/info@ per form type.
**Action:** confirm which inbox receives which submission.

### Q15 — Repo target for the final build
**Unknown:** build in a fresh repo, or clean up `toetripper-trova`, or `toetripper-dev`?
**Action:** decide; move `docs/` into the chosen repo.

### Q16 — Secrets hygiene
**Unknown:** whether any `.env` with real secrets is committed.
**Action:** verify `.gitignore`; scan history; rotate anything exposed.

### Q17 — Brand naming
**Unknown:** exact final brand ("Toe Tripper Trova", "Toe Tripper", or "Trova by Toe Tripper").
**Action:** confirm for logo, titles, metadata, footer.

### Q18 — Booking depth
**Unknown:** is booking just outbound GetYourGuide links, or is a real booking/checkout flow expected?
**Evidence:** dev only stores `get_your_guide_link`; no checkout found.
**Action:** confirm scope (Rule 13 — do not invent).
