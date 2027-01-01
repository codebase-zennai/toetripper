# 15 — Navigation Architecture

> Keep **Dev's information architecture**; render with **Trova's navigation visuals**.

## Information architecture (from Dev `Navbar.js`) — PRESERVE

```
Header
├── Logo → /
├── Home → /
├── About → /about
├── Services ▾ (dropdown)
│     ├── MICE and Events → /services/mice-incentive
│     ├── Corporate Travel Desk → /services/corporate-travels
│     └── Experiential Holidays → /services/experiential-holidays
├── Stories ▾ (dropdown)
│     ├── Cherished Travel Moments → /feedback
│     └── Photo Booth → /gallery
├── Contact → /contact
└── (CTA) e.g. "Plan My Trip" / "Get in touch"
```

Additional top-level destinations reachable via home/sections and footer:
`/packages`, `/destinations`, `/blog`, `/travel-themes`.

> **Decision needed (doc 32):** Should `/packages`, `/destinations`, `/blog`, `/travel-themes` be promoted into the primary nav (they are core to a travel site) or remain in footer/section links? Recommend adding **Packages** and **Destinations** to the primary nav.

## Trova nav (visual donor only)
Trova header: Logo "Trova", About, Our Hikes, Gallery, Journal, CTA "Book Your Hike". This is the **look** to adopt — but its **hiking labels/links are discarded** in favor of the Dev IA above.

## Footer navigation
Adopt Legacy footer structure (columns) with Toe Tripper content:
- **Explore:** Packages, Destinations, Travel Themes, Gallery
- **Company:** About, Services, Blog, Contact
- **Legal:** Privacy Policy, Terms & Conditions
- Socials: Instagram, LinkedIn (dev values) — **remove "Arbi" placeholder links**.
- CTA banner above footer (Legacy "Your next adventure starts here" → Toe Tripper copy).

## Behavior by breakpoint (doc 08)

| Aspect | Desktop (≥1200) | Tablet (810–1199) | Mobile (≤809) |
|--------|-----------------|-------------------|---------------|
| Layout | full horizontal nav + dropdowns + CTA | condensed or hamburger | hamburger + logo + CTA |
| Dropdowns | Radix Menu (hover + keyboard) | menu or drawer groups | expandable groups in drawer |
| Hamburger | — | optional | **required** → overlay drawer |
| Sticky | sticky, bg on scroll | sticky | sticky |
| Reveal | appear on load (doc 07) | same | same |
| Active state | underline/color per current route | same | highlighted item |

## Requirements
- **Mega menu / dropdowns** must be keyboard-accessible and screen-reader friendly (Radix). Trova/legacy dropdown behavior lived in the remote runtime — re-author with accessibility built in.
- **Active state** based on `usePathname`.
- **Scroll behavior:** transparent-over-hero → solid on scroll (re-author from legacy observation, doc 07 F6).
- **Mobile drawer:** animated open/close (doc 07 F7), focus trap, body scroll lock, close on route change/Esc.
