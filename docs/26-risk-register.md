# 26 — Migration Risk Register

Probability/Impact: L/M/H. Priority = P0 (highest) → P3.

| # | Risk | Prob | Impact | Priority | Mitigation | Phase/Owner |
|---|------|------|--------|----------|------------|-------------|
| R1 | **Packages schema (parent + 5 child tables) DDL missing from repo** | H | H | P0 | Export live DB schema; recreate DDL + cascade before data work | P5 / backend |
| R2 | **Animation fidelity loss** — real physics live in remote Framer bundle | H | M | P0 | Re-author by observing live legacy; encode timings (doc 07); QA (doc 28) | P4/P10 |
| R3 | **Insecure admin + open APIs** carried forward | H | H | P0 | Real auth + server guards before launch (doc 19) | P6 / security |
| R4 | **Web3Forms key exposed in client** | H | M | P0 | Move server-side; rotate key | P6 |
| R5 | **SEO regression** (client `[slug]` pages, `example.com`, no JSON-LD in trova) | M | H | P1 | RSC + generateMetadata + JSON-LD + real domain (doc 16) | P7 |
| R6 | **Content loss during rebuild** | M | H | P1 | Content matrix + traceability (docs 04/30) enforced | P5 |
| R7 | **Placeholder Trova hiking content leaks** to prod | M | H | P1 | Remove hardcoded hike/journal folders; use CMS; QA | P5/P12 |
| R8 | **Heavy deps bloat bundle** (amCharts, SweetAlert2, Formik, Swiper) | M | M | P1 | Replace/drop/dynamic-import (doc 02/17) | P2/P11 |
| R9 | **Hydration/RSC boundary errors** | M | M | P1 | Strict client/server split (doc 24); test | P4–P6 |
| R10 | **Image assets** — 277 hiking webp + Unsplash seed, not Toe Tripper | H | M | P1 | Curate assets; source owned imagery (doc 10) | P5 |
| R11 | **Next 16.3.x breaking changes** vs training data | M | M | P1 | Read `node_modules/next/dist/docs/`; small verifications | P1 |
| R12 | **Mobile regressions** (many breakpoints) | M | M | P2 | Responsive QA (doc 08/09) | P9 |
| R13 | **Third-party embeds blocked by CSP** (Maps, IG/LinkedIn) | M | L | P2 | Allow-list frame-src (doc 19/21) | P8 |
| R14 | **Stored XSS via TipTap HTML** | L | H | P1 | Sanitize on store/render (doc 19) | P6 |
| R15 | **Feedback auto-publish abuse** | M | M | P2 | Moderation + spam protection (doc 14/19) | P6 |
| R16 | **Dead code confusion** (lib/auth, lib/db, unused client) | M | L | P3 | Remove during foundation; don't port | P1 |
| R17 | **Duplicated/inconsistent API response shapes** | M | L | P2 | Standardize `{success,data,error}` (doc 13) | P6 |
| R18 | **Legacy hiking URLs indexed** under toetripper domain | L | M | P2 | Confirm + 301 if needed (doc 32) | P7 |
| R19 | **Scope creep** (adding features not in dev/trova) | M | M | P2 | Rule 3/4/13; stick to traceability matrix | all |
| R20 | **Two Next versions (16.1.1 vs 16.3.4)** drift | L | L | P3 | Pin single version (doc 02) | P1 |
