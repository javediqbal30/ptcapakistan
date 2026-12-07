# City landing pages

Location pages live at `/taxation-institute-in-<city>/`; the province-wise
directory is `/taxation-training-pakistan/`.

| Piece | File |
|---|---|
| City registry (all 168 cities, province, hub) | `src/data/cities.ts` |
| Unique page content (35 hubs) | `src/data/cityPages.ts`, `cityPagesPunjab.ts`, `cityPagesOther.ts` |
| Page model + build-time SEO validation | `src/lib/cityPages.ts` |
| Template | `src/pages/taxation-institute-in-[city].astro` |
| Directory | `src/pages/taxation-training-pakistan.astro` |
| QA audit + inventory | `scripts/audit-city-pages.mjs` → `docs/seo/city-seo-inventory.csv`, `city-seo-report.json` |

## Model

- **Hub cities** get a page with their own lead, local context, audience,
  access, careers and FAQs.
- **Other towns** are not given thin pages. They are listed on their hub page
  ("also serves learners in…") and link to it from the directory.
- PTCA's only campus is Karachi. Pages never claim a branch, address,
  faculty, rating or result anywhere else.

## Rules enforced at build time

- Title ≤ 55 characters (longest fitting pattern, never truncated); unique.
- Meta description 110–150 characters, mentions the city; unique.
- At least 3 city-specific FAQs; nearby links point only to published pages.
- Registry slugs unique and URL-safe.

## Promote a town to its own page

1. In `cities.ts`, move the town out of its hub's list and add it as a hub key.
2. Add its content in a `cityPages*.ts` file (facts must be verifiable).
3. `npm run build:site && node scripts/audit-city-pages.mjs` and fix any failure.
