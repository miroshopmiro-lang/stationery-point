# Audit r1: technical-schema (10 Dec 2026)

Sources: LIVE = curl of https://stationerypoint.in (raw HTML, no JS). REPO = files in G:\Stationery point.

## Findings

| # | id | severity | finding | evidence | fix |
|---|----|----------|---------|----------|-----|
| 1 | D1/D3 | high | LIVE: all 9 new-work URLs in the repo sitemap (`/christmas` plus the 8 new area pages) return HTTP 200 but serve the HOME page shell. Their canonical points to `/`, and title, description and body are the homepage's. Google would see 9 duplicates of the homepage and may fold them into `/`. Not yet live as real pages. | LIVE `curl -s https://stationerypoint.in/stationery-shop-thevara` is byte-identical to `/` (`cmp` equal, 10156 bytes). It has `<link rel="canonical" href="https://stationerypoint.in/">`. Same result for `/christmas`, `/stationery-ravipuram`, `/stationery-shop-jawahar-nagar`, `-gandhi-nagar`, `-giri-nagar`, `-ponnurunni`, `-thammanam`, `-janatha-road`. REPO `dist/` has no `stationery-shop-thevara*` file, so the prerender has not been run on the new work. | Deploy only after `npm run build` plus the prerender confirms `dist/stationery-shop-thevara/index.html` etc. exist. Do not submit the new sitemap before the pages are live with self-canonicals. |
| 2 | D1 | high | LIVE: unknown URLs return 200, not 404 (soft 404). `public/_redirects` has `/* /index.html 200`. Combined with #1, any typo URL is a 200 duplicate of the homepage. | LIVE `curl -sI https://stationerypoint.in/nonexistent-xyz` returns `HTTP/1.1 200 OK`, `text/html`. REPO `public/_redirects` line 5 is `/* /index.html 200`. | Add a `404.html` for Cloudflare Pages, or make the SPA show a noindex "not found" state for unknown routes. Without a 404 page, Pages serves the SPA for unmatched paths. |
| 3 | B7 | high | REPO and LIVE: `aggregateRating` (4.8 / 150) sits in the Store JSON-LD of the shop's own site. It is on the homepage and is copied into every prerendered area and landing page. Google's review-snippet policy does not allow self-serving reviews for LocalBusiness/Organization, so the markup earns no stars and carries manual-action risk. It is the shop's Google Maps figure, not reviews on the page. | LIVE homepage JSON-LD: `"aggregateRating": {"ratingValue":"4.8","reviewCount":"150"...}`. Same block on `/stationery-shop-maradu` and `/wholesale-stationery-kochi`. REPO `index.html:60-65`. The visible text is "4.8 from 150+ Google reviews", so it is also "150" in markup vs "150+" visible. | Remove `aggregateRating` from `index.html`. Keep the visible "4.8 from 150+ Google reviews" text. Let the Business Profile carry the rating. |
| 4 | B8 | med | LIVE: the full Store/LocalBusiness block (address, phone, hours, rating) is injected into every page via `index.html`. Area and landing pages add their own WebPage/Breadcrumb/FAQ graph with `about: {@id: .../#store}`, but the `#store` entity is defined again in each page's head, so the same `@id` appears with `url` = homepage on every page. This is harmless but redundant. | LIVE `/stationery-shop-maradu` has 3 ld+json scripts: Store (`@id .../#store`), WebSite, then the `@graph`. | Low priority. Optionally keep Store on the home, contact and about pages only, and reference it by `@id` elsewhere. |
| 5 | B7 | med | FAQPage markup is on area pages (e.g. Maradu, 4 Q&As that match the visible `<h3>` questions). Google restricts FAQ rich results to government and health sites. They will not show a rich result for this shop, though the markup is not harmful. Don't count it as a gain. | LIVE `/stationery-shop-maradu` `@graph` contains `"@type":"FAQPage"`. The visible `<h3>` questions match. `/wholesale-stationery-kochi` has the FAQ visible (3 h3) but no FAQPage in the graph (graph has WebPage and BreadcrumbList only). | Keep the Q&As as visible content. Treat FAQPage as optional. Do not spend effort adding it to the other pages. |
| 6 | D3 | med | LIVE: the sitemap has no `<lastmod>`. Google ignores changefreq and priority, and with no lastmod there is no freshness signal. | `grep -c lastmod public/sitemap.xml` returns 0. LIVE sitemap also has none. | Add an accurate `<lastmod>` per URL (only when content really changed). Drop changefreq and priority, or leave them as they are (harmless). |
| 7 | D4 | low | Homepage prerender holds only about 150 words of text in the raw HTML: short bullet-style stubs ("Volume pricing below MRP..."), a "What Kochi says about us" section holding only a rating line with no reviews, and the product list and testimonials loaded by JS. Content is crawlable, but the raw page is thinner than what users see. | LIVE `/` `<div id="root">` holds one `<main>` of stubs. | Acceptable as is. If desired, prerender the testimonial text and the hours block the same way as the area pages. |
| 8 | D6 | low | `priceRange: "₹"` in the Store JSON-LD. The shop shows no prices on the site. This is a generic symbol and is not a price claim, so it is fine, but it is the only price-like field. | REPO `index.html` (Store block, `priceRange`). | Optional: remove, since Google does not need it. |
| 9 | D1 | low | `http://` and `www` both 301 to https and the apex. No chain longer than one hop was seen. | LIVE `curl -sI http://stationerypoint.in/` returns 301. `https://www.stationerypoint.in/` returns 301. | None, listed for completeness. |

## Repo vs live (what is not yet live)

- `index.html`: REPO has `data-season="christmas"` on `<html>` and 8 extra `areaServed` entries (Thevara, Ravipuram, Jawahar Nagar, Gandhi Nagar, Giri Nagar, Ponnurunni, Thammanam, Janatha Road). LIVE does not have them. Otherwise the JSON-LD matches the repo.
- `public/sitemap.xml`: REPO has 33 URLs. LIVE has 24. The 9 extra are `/christmas` plus the 8 new area pages (see #1).
- `dist/` has no files for the new pages, so the prerender step has not been run on the new work.
- Note: the repo sitemap lists `/christmas` as priority 0.9, a seasonal page that will need to be removed or kept current after the season.

## Checked and fine

- Status codes: all 24 live sitemap URLs return 200 with 0 redirects. The 9 new repo URLs also return 200 but with the home shell (see #1).
- robots.txt (LIVE): `User-agent: *`, `Allow: /`, `Disallow: /admin/`, `Sitemap: https://stationerypoint.in/sitemap.xml`. Returns 200 `text/plain`. The `/admin/` response sets `X-Robots-Tag: noindex` (REPO `public/_headers:28`).
- Robots meta: `index, follow` on the pages sampled. No noindex on public pages.
- Titles, descriptions, canonicals, H1: of the 24 live sitemap URLs, 23 have a unique title and a self-referencing canonical (the 24th is `/christmas`, which shows the homepage title because it serves the shell, see #1). Each has one H1, and meta descriptions are 164-189 characters.
- Heading order on sampled pages: H1, then H2s, with H3 only under the FAQ H2 (Maradu, Wholesale).
- Prerender: main text is in the raw HTML on landing and area pages (about 224 words on Maradu, about 380 on Wholesale) and on the homepage.
- JSON-LD Store: `@type: Store` with `additionalType` StationeryStore and WholesaleStore. PostalAddress has streetAddress, addressLocality Kochi, addressRegion Kerala, postalCode 682019, addressCountry IN. Telephone is `+918848838132` (E.164). Geo is decimal (9.96825, 76.31200). `openingHoursSpecification` is Mon-Sat 09:30-20:00, which matches the visible hours "Monday to Saturday, 9:30 AM to 8:00 PM. Closed on Sunday." on the page and in `src/components/About.jsx:19`, `VisitShop.jsx:43`, `src/lib/utils.js:23`.
- Area pages: WebPage and BreadcrumbList are valid, with correct URLs.
- Security headers in REPO `public/_headers`: nosniff, X-Frame-Options DENY, HSTS, CSP, Referrer-Policy, Permissions-Policy.

## Could not check

- Whether Google has indexed the pages, or which canonical it picked (needs Search Console).
- Rich Results Test / schema validator output (no network tool for it here). Schema was read by eye.
- Whether the geo coordinates match the real pin on the Business Profile (needs a login to compare).
- Core Web Vitals and mobile rendering (out of scope for the checklist ids assigned).
- Whether the prerender will output correct pages for the 8 new areas. The build was not run, as the brief forbids it.
