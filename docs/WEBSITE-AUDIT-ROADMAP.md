# PTCA Website: Audit & Roadmap (December 2026)

Audit of ptcapakistan.pk (Astro 5 + Cloudflare Workers + Sanity + Neon).
Each item has a status: **Done** (shipped), **Next**, **Later**.

## Architecture (target)

```
Editors ──> /studio/ (Sanity Studio, embedded)  ──publish──> Sanity Content Lake (API CDN)
                                                                    │
Visitors ──> Cloudflare edge ──> static assets (dist/)  ◄── prerendered pages (courses, calculators, about…)
                    │
                    └──> Worker (src/worker.ts → Astro SSR)
                           ├─ /studio/*          Studio SPA fallback
                           ├─ /blog/, /blog/:slug  rendered per request from Sanity (live)
                           ├─ /_server-islands/LatestPosts  homepage "From the blog"
                           ├─ /sitemap.xml, /rss.xml        live, include Sanity posts
                           └─ /api/contact, /api/enroll     leads → Neon Postgres
```

Rule: marketing pages stay static (fast, image-optimised at build). Anything
editors change in Sanity is rendered on request, so publishing never needs a
redeploy.

## Phase 1: Blog & CMS (Done)

| # | Problem found | Fix |
|---|---|---|
| 1 | Cloudflare deploys failed: `_redirects` `/studio/*` rule rejected as a loop | Rule removed; Worker serves Studio deep links |
| 2 | Published Sanity posts never appeared (blog built only at deploy) | `/blog/` and `/blog/:slug/` render per request |
| 3 | Deleted posts stayed live as stale pages | Unknown slug now returns a real 404 |
| 4 | Internal links (`https://ptcapakistan.pk/...`) opened in a new tab as "external" | Own-domain links rendered as relative, same-tab, styled links |
| 5 | Article links hard to see | Green, underlined, hover highlight; external links get ↗ |
| 6 | Blog grid used `auto-fit`, so one post stretched full width | Fixed 3 / 2 / 1 columns (desktop / tablet / phone) |
| 7 | Homepage "Resources" and RSS read old markdown, not Sanity | Homepage server island + RSS now read Sanity |
| 8 | `/sitemap.xml` 301'd to the static index, which had no blog posts | Live sitemap with Sanity posts |
| 9 | Article page basic | Featured post, category filter, reading time, progress bar, sticky TOC, share, author box, related posts, OG image from cover |

Pending owner action: Sanity → API → CORS origins → add `https://ptcapakistan.pk` with credentials.

## Phase 2: SEO hygiene (Next)

- Shorten titles over 60 chars: blog salary-tax post, `/corporate-training/`, ai-ecommerce, company-secretary, erpnext, resources ITR guide.
- Shorten meta descriptions over 160 chars: `/calculators/`, eobi, loan-emi, profit-margin, trademark-fee, `/mentors/`, `/mentors/asim-zaman/`.
- One content system: move `/resources/` markdown guide into Sanity, 301 `/resources/*` → `/blog/*`.
- One sitemap: drop `@astrojs/sitemap` index or the custom one, update robots.txt.
- Blog category pages `/blog/category/:slug/` (indexable topic hubs) + pagination after 12 posts.
- FAQ block in Sanity → FAQPage schema on articles.

## Phase 3: Editor experience (Next)

- Studio "Internal link" picker (choose a post/course instead of pasting URLs).
- Author documents with photo + role; set author on every post (E-E-A-T).
- Editor guide: use real Bullet/Number lists, H2/H3 for TOC, alt text on images.
- Upgrade Sanity Studio v3 → v4; fix styled-components peer warning.
- Studio favicon paths (`/static/*` → `/studio/static/*`).

## Phase 4: Code quality & performance (Later)

- Fix 15 TypeScript errors (`Icon size` typed as number, passed strings) in corporate-training, CorporateInquiryForm, index.
- Remove committed scratch files: `temp_check.css`, `scripts/.leads-bundle.mjs`, `scripts/fix-html.*`, `.plan/`, `.workbuddy-ai/`.
- `npm audit` (12 reported vulnerabilities) and dependency refresh.
- Self-host Inter / Plus Jakarta Sans (remove Google Fonts round-trips).
- Move large inline `style=""` blocks into stylesheets (index, corporate-training).
- Lighthouse / Core Web Vitals pass on mobile; GA4 + Search Console verification of blog indexing.
