# Technical audit, round 2 (built dist, 2026-12-10)

Scope: 36 HTML files in `dist/` (index, 22 area pages, 6 landing pages, 7 route shells: areas-we-serve, christmas, catalog, about, contact, privacy, terms). `dist/admin/index.html` (Sanity Studio, disallowed and noindex) is out of scope. Checked with Python scripts over the files; nothing was rebuilt or edited.

## Failures and notes

| check | file | problem | fix |
|---|---|---|---|
| 5 sitemap coverage | dist/privacy.html | `/privacy` is not in sitemap.xml (page is indexable: no noindex) | Optional. Either add it to the sitemap, or leave it out on purpose. Legal pages don't need to be in the sitemap |
| 5 sitemap coverage | dist/terms.html | `/terms` is not in sitemap.xml (page is indexable: no noindex) | Same as privacy |
| 5 sitemap (advisory) | dist/sitemap.xml | No `<lastmod>` on any of the 34 URLs. Google ignores changefreq and priority, so the sitemap gives no freshness signal | Add `<lastmod>` with the build date, or the content date for each page |
| 7 _redirects (advisory) | public/_redirects | `/* /index.html 200` is a catch-all, so an unknown or misspelt URL (for example an old area slug) returns the homepage with 200. That is a soft 404, not a 404 | Not a blocker. Optionally add a real 404 page, or 301 any retired slugs above the catch-all |
| 1 og:image (advisory) | all 36 pages | Every page uses the same og:image (`/storefront.jpg`). The file exists | Fine for launch. Per-page images are optional |

Nothing blocks launch. The privacy/terms sitemap omission is the only item that the brief asked for and that doesn't pass, and the brief marks it optional.

## Pass list

1. **Title, description and canonical**: all 36 pages have exactly one `<title>` and one meta description, and both are unique across all 36. Every canonical is `https://stationerypoint.in/<path>` (index gives `https://stationerypoint.in/`). Every og:url matches its canonical.
2. **H1**: every page has exactly one `<h1>` inside `#root`, and none outside it.
3. **JSON-LD**: every `application/ld+json` block parses (2 per shell page, 3 per area or landing page). There is no `aggregateRating` anywhere. All 22 area pages have a BreadcrumbList with 3 items, and the last item is the page's own URL. Every `telephone` is `+918848838132`.
4. **Internal links and images**: every root-relative href in the server HTML resolves to a dist file or a SPA route in src/App.jsx (8 fixed routes, plus 6 landing slugs and 22 area slugs). The server HTML has no `<img>` tags. The icon, favicon and asset links all exist, and so does the absolute `storefront.jpg` used in og and schema. All 262 image paths in the JS bundle also exist in dist. Router links in the bundle point only to defined routes.
5. **Sitemap**: all 34 sitemap URLs have a matching dist HTML file, with no duplicates. Every page HTML except privacy and terms is in the sitemap. That includes /areas-we-serve and all 22 area slugs.
6. **robots.txt and llms.txt**: robots.txt has `Sitemap: https://stationerypoint.in/sitemap.xml` and disallows /admin/. All 32 links in llms.txt resolve to dist HTML files. That includes /areas-we-serve and all 22 area pages.
7. **_redirects and _headers**: nothing breaks /areas-we-serve or the 8 new area slugs. Cloudflare Pages serves real files before redirects, so `/areas-we-serve` is served from `areas-we-serve.html` and each area slug from its own `.html`. The `/admin/*` rule doesn't overlap. In _headers, the CSP `script-src 'self'` does not affect JSON-LD, which is a data block and doesn't run. No inline executable scripts exist. The cache rules cover only /hero, /collections and /category-tiles, so HTML is not cached long.
8. **Dev strings**: none of "localhost", "TODO", "lorem", "undefined", "NaN" or "[object Object]" appears in any dist HTML. The JS bundle has no "localhost", "TODO", "lorem" or "NaN". Its 2 "undefined" hits and 2 "[object Object]" hits are inside React's minified internals (`typeof` checks and the "Objects are not valid as a React child" error message), so they are not content.
