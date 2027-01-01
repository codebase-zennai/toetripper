# 22 — Error / Loading / Empty State Design

> Document non-happy paths. Trova's static export has none of these; Dev has ad-hoc loading/empty states. Design them into the Trova system.

| State | Where it occurs | Current (Dev) | Target design (Trova system) |
|-------|-----------------|---------------|------------------------------|
| **Loading (route)** | list/detail data fetch | `LoadingSpinner` / local flags | `loading.tsx` per route + **skeletons** matching card/hero layout; brand spinner as fallback |
| **Loading (in-component)** | grids, marquees | local spinner | skeleton cards with shimmer (respect reduced-motion) |
| **Empty (list)** | no packages/destinations/blogs/gallery/testimonials | "empty" text | branded empty state: illustration/icon + message + CTA (e.g. "No packages yet — talk to us") |
| **Error (data fetch)** | API/Supabase failure | caught, often silent/empty | `error.tsx` boundary per segment + friendly retry; log server-side (no PII) |
| **API failure (form)** | Web3Forms/API down | inline text | inline error + retain input + retry; toast |
| **Image failure** | broken Supabase/remote URL | default browser broken img | `next/image` with fallback placeholder / blur; graceful alt |
| **404 Not Found** | bad route / missing slug | dev `not-found.js` (links to / and /packages) | Trova-styled 404 (from legacy 404) + search/links |
| **500 / unexpected** | render/server error | none | global `error.tsx` / `global-error.tsx`, branded, report to logging |
| **Slug not found** | `[slug]` pages | "Package/Post Not Found" + back link | `notFound()` → route `not-found.tsx` with related items |
| **Network / slow** | slow connection | none | skeletons + streaming (Suspense); optimistic where safe |
| **Form validation** | invalid input | Yup/HTML | inline field errors (RHF+Zod), error summary, `aria-invalid` (doc 18) |
| **Submitting** | form in-flight | local | disabled button + spinner + "Sending…"; prevent double submit |
| **Success (form)** | after submit | inline/motion alert | confirmation panel + toast + analytics event (doc 20) |
| **Auth failure (admin)** | wrong creds | toast (currently trivial) | proper error on real auth; lockout/rate-limit |
| **Instagram redirect** | destination `link_type=instagram` | client redirect | brief "Redirecting to Instagram…" state before navigation |

## Requirements
- Every route segment that fetches data has both `loading.tsx` and `error.tsx`.
- All states use the design system (doc 09) — no unstyled browser defaults.
- All states are accessible (`aria-live` for async status, focus management on error).
- Reduced-motion: skeleton shimmer and spinners degrade to static.
