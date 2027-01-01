# PAGE: Blog (list + article)

- **URL:** `/blog`, `/blog/[slug]`
- **PURPOSE:** Content marketing / travel stories; drive enquiry.
- **SOURCE:** Content → Dev `app/blog/*` + Supabase `blogs`. Design → Legacy `journal/*`.

## LAYOUT — list
1. Header
2. PageHero — "All Blogs" / "Fresh stories from Toe Tripper"
3. BlogCard grid (hero image, author avatar+name, category badge, title, excerpt) → `/blog/[slug]`
4. Pagination (if needed)
5. CtaBanner + Footer + FloatingCTA

## LAYOUT — article (`[slug]`)
1. Header
2. Article hero (category badge, title, excerpt, author block, hero image)
3. RichText body (`content_html`)
4. "Ready to plan your next trip?" CTA → CustomizeItineraryModal
5. Related posts (optional)
6. NewsletterCTA/CtaBanner + Footer

## COMPONENTS
`PageHero`, `BlogCard`, `RichText`, `AuthorBlock`, `LeadForm/CustomizeItineraryModal`, `Pagination`, `CtaBanner`.

## DATA
- List: `getPublishedBlogs()`.
- Article: `getBlogBySlug(slug)` (gate `status==='published'`); `generateStaticParams()`.

## ANIMATIONS
Card hover; grid stagger; article reveal on scroll.

## RESPONSIVE
Grid 3→2→1; article single-column readable measure (~65ch).

## SEO (critical)
`generateMetadata(slug)` from `seo_title`/`seo_description` + hero OG. JSON-LD `BlogPosting`/`Article` (author, datePublished). Breadcrumbs. Canonical.

## ACCESSIBILITY
Semantic `<article>`; single H1 = title; sanitized RichText; readable contrast.

## LOADING / ERROR
Skeletons; "Post Not Found" via `notFound()`; empty list state.

## DEPENDENCIES
RichText sanitization (doc 19); `next/image` remotePatterns.

## IMPLEMENTATION NOTES
`blogs` already stores `seo_title`/`seo_description` — wire into metadata (dev never did). Server-render.
