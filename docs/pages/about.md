# PAGE: About

- **URL:** `/about`
- **PURPOSE:** Brand story, credibility, team.
- **SOURCE:** Content → Dev `app/about/*` (AboutHero, AboutMetrics, AboutTeam). Design → Legacy `about/index.html` (hero → story → guide/other details → FAQ → CTA).

## LAYOUT
1. Header
2. AboutHero (story headline + image)
3. Story / mission section
4. AboutMetrics (counters — founded 2020, trips, clients)
5. AboutTeam (members)
6. FAQ (optional)
7. CtaBanner + Footer + FloatingCTA

## COMPONENTS
`PageHero`, `Metrics`/`Counter`, `TeamCard`, `FAQ`, `CtaBanner`, `RichText` (if story is CMS).

## DATA
Static (team/metrics). Optionally CMS later.

## ANIMATIONS
Section reveals; counters count-up; image Ken-Burns/parallax (subtle).

## RESPONSIVE
Team grid 3→2→1; metrics row→grid→stack.

## SEO
Static metadata (dev has it); `AboutPage` + Organization JSON-LD; canonical.

## ACCESSIBILITY
Single H1; team images alt; counters text equivalent.

## LOADING / ERROR
Static; standard states if data-driven.

## IMPLEMENTATION NOTES
Remove the dead local newsletter stub in dev's about page. Preserve metrics/team content.
