# Audit round 1 brief (10 Dec 2026)

Site: Stationery Point, a stationery / art / party-supplies shop, Ground Floor, Katti Tower,
Jr Janatha Road, Janatha Junction, Vyttila, Kochi. Live: https://stationerypoint.in
(also https://stationery-point.pages.dev). Repo: `G:\Stationery point` (React + Vite SPA,
`tools/prerender-landing.mjs` writes static HTML for landing/area pages after build).

The repo has UNCOMMITTED work not yet live: a site-wide Christmas theme and 8 NEW area pages
(Thevara, Ravipuram, Jawahar Nagar, Gandhi Nagar, Giri Nagar, Ponnurunni, Thammanam, Janatha Road).
Audit the repo for content (src/data/areaPages.js, src/data/landingPages.js, index.html,
public/robots.txt, public/sitemap.xml, public/llms.txt, tools/prerender-landing.mjs) and the
live site for what Google actually sees. Say which one each finding comes from.

## Checklist
Read `C:\Users\risha\.claude\skills\local-ai-search\SKILL.md` (ids A1..E5) and, for detail,
`G:\Stationery point\research\seo-learning\LEDGER.md`. Google's docs beat any guide.

## Hard rules
- Read only. Do not edit any repo file. Do not commit, deploy, or start servers.
- Every finding must cite a checklist id AND concrete evidence: `file:line`, or a live URL plus
  what you saw (status code, exact element). No evidence = do not report it.
- No invented numbers. No generic SEO advice that isn't tied to a checklist id.
- The shop never shows prices on the site (owner's decision). Do not recommend adding prices.
- Do not treat llms.txt as a Google ranking factor (D2).

## Output
Write your findings to `G:\Stationery point\research\seo-learning\audit-r1\<area>.md` as a table:
`| # | id | severity (high/med/low) | finding | evidence | fix |`
Then a short "checked and fine" list (what passed, with evidence), and "could not check" (what
you could not verify and why, e.g. needs Search Console or Business Profile login).
Return a 5-line summary.
