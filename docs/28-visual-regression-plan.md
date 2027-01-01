# 28 — Visual Regression Plan

> Compare the rebuild against the **Trova `_legacy`** design (visual truth) and against approved baselines over time.

## Baseline source
- **Design truth:** the live/rendered `_legacy` Framer pages (open the HTML locally or the published Framer site) for layout, spacing, type, color, and animation reference.
- Since legacy is hiking-themed, compare **layout/structure/spacing/typography/motion**, not literal imagery/content (content differs — Toe Tripper).

## Checkpoints (per page × 3 viewports)
Viewports: **Desktop 1440×900**, **Tablet 810×1080**, **Mobile 390×844** (also spot-check 320, 1920).

Pages: home, packages (list+detail), destinations (list+detail), blog (list+article), services (×3), travel-themes, gallery, feedback, contact, about, legal (×2), 404, admin login.

## What to compare
| Aspect | Method |
|--------|--------|
| Position/layout | screenshot diff + manual overlay vs legacy |
| Dimensions/spacing | measure section padding/gaps vs doc 09 |
| Typography | family/size/weight/line-height/letter-spacing vs doc 09 |
| Colors | token values vs doc 09 (sample with devtools) |
| Images | correct aspect ratios, no CLS |
| Animations | record + compare timing/easing vs doc 07 (hero cascade, reveals, scroll) |
| Interactions | menus, dropdowns, FAQ, testimonial scroll, modals, hover states |
| Responsive | breakpoint behavior vs doc 08 |

## Tooling
- **Playwright** `toHaveScreenshot()` for automated per-route diffs; commit baselines after visual sign-off.
- Optional **Chromatic/Percy** for review workflow.
- Manual side-by-side against legacy for the initial sign-off of each template (home, listing, detail, gallery, contact) — this is the human fidelity gate.

## Process
1. Build template → manual compare vs legacy → approve baseline.
2. Automated diffs on subsequent changes; investigate diffs > tolerance (~0.1–0.2%).
3. Animation review recorded (screen capture) against doc 07 values.
4. Sign-off recorded in doc 31 (decision log) when a template is accepted.

## Tolerances
- Static layout: tight (small AA/subpixel tolerance).
- Text-heavy/CMS pages: allow content differences; assert structure.
- Animated frames: assert start/end states + duration bands, not every frame.
