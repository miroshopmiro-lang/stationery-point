# Audit round 1: area pages (B, plus C2/C3/C4/C6)

Auditor: area-pages agent, 10 Dec 2026. Read only. Sources are marked **[repo]** (working tree,
including the uncommitted 8 new pages) or **[live]** (curl of https://stationerypoint.in, 10 Dec 2026).

Scope: 22 entries in `src/data/areaPages.js` (14 live + 8 new: Thevara, Ravipuram, Jawahar Nagar,
Gandhi Nagar, Giri Nagar, Ponnurunni, Thammanam, Janatha Road), 6 entries in
`src/data/landingPages.js`, their render in `src/components/ShopPage.jsx`,
`tools/prerender-landing.mjs` and `src/components/Footer.jsx`.

## How similarity was measured

Script (scratchpad, not in repo) over each area page's h1 + lead + tilesHeading + 4 FAQs, area name
masked:

- **Wording overlap is low** (max 4-word-shingle Jaccard against any other page: 0.17, Kakkanad vs
  NH Bypass; most pages 0.02-0.09). The copy was reworded per page.
- **The facts are the same.** Every one of the 88 FAQ answers and 22 leads draws on the same pool of
  about a dozen shop-wide facts: send a list on WhatsApp, we reply with prices, we pack it for
  collection, photo/PDF/typed accepted, no fixed minimum, GST invoice, below MRP, corporate-only
  delivery, diaries 100 pcs / about 10 days, address + Metro Pillar 837, free parking, hours.
  Counts across the 22 pages: "send" 22/22, "we reply with" 20/22, "collect" 16/22, "pack" 15/22,
  "GST invoice" 10/22, "photo" 10/22, "pdf" 9/22, "free parking" 8/22, "no fixed minimum" 6/22.
- **No page states a fact about its area.** No landmark, school, street, route or customer from that
  area appears in any of the 22 pages (by design: the truth rule at `areaPages.js:8-12` bans
  unverified travel facts). Only 6 of 88 FAQ questions even name the area, and 4 of those are
  "do you deliver to X?".
- The same fact reworded, example (GST, 9 pages):
  - Kakkanad `:45`, NH Bypass `:123`, Palarivattom `:345`: "Yes. Bulk and office orders get a GST invoice and volume pricing below MRP." (verbatim, 3 pages)
  - Petta `:230` "Office and bulk orders get a GST invoice and volume pricing below MRP."
  - Vennala `:271` "Yes, office and bulk orders get a GST invoice. Ask for it when you send the list."
  - Kadavanthra `:489` "Office and bulk orders get a GST invoice. Give the firm name when you send the list."
  - Ravipuram `:600` "We issue a GST invoice for office and bulk orders. Add your business name to the list message."
  - Gandhi Nagar `:682` "Yes, for office orders. Write the business name on the list and we prepare a GST invoice."
  - Thammanam `:785` "Office and bulk orders get a GST invoice, and you can give your business name in the list."
- Lead template "<persona> in <Area> can <order X> ... we reply with prices ... pack ... collect":
  12 of 22 leads match `/ in <Area> can /` (Maradu, Vennala, Eroor, Palarivattom, Thripunithura,
  Kadavanthra, Poonithura, Thevara, Jawahar Nagar, Gandhi Nagar, Giri Nagar, Thammanam); 11 leads
  contain "reply with (a) price".
- WhatsApp prefill template "Hi Stationery Point, I am in <Area>. My list: " verbatim on 8 pages.
- FAQ H2 is generated: "Questions from {area}" (`ShopPage.jsx:152`, `prerender-landing.mjs:137`).
- Collections: 3 pairs have identical tile sets (Kakkanad = NH Bypass; Petta = Kadavanthra;
  Palarivattom = Edappally). Everything else around the 150 words of page copy is the same
  homepage block on every page: hero photos, rail, SendListSection, Testimonials, VisitShop
  (`ShopPage.jsx:101-105, 111, 146-147, 179`).
- The 22 pages fall into 4 persona clusters, each of which already has a topic page:
  office (Kakkanad, NH Bypass, Palarivattom, Edappally, Ravipuram, Gandhi Nagar, Thammanam, half of
  Vennala/Kadavanthra/Petta) -> `/office-stationery-kochi`, `/wholesale-stationery-kochi`,
  `/corporate-diaries-kochi`; school list (Panampilly, Thykoodam, Maradu, Eroor, Poonithura,
  Jawahar Nagar, Ponnurunni, Chambakkara) -> `/school-stationery-kochi`; art/party (Thripunithura,
  Thevara, Giri Nagar) -> `/art-and-craft-supplies-kochi`, `/return-gifts-kochi`; the shop's own
  location (NH Bypass, Janatha Road) -> home / `/contact`.

Conclusion: these are B2 template pages with the copy reworded rather than a few words swapped.
Rewording does not add information. None passes the section-B test "facts only that page has".

## Findings

| # | id | severity | finding | evidence | fix |
|---|---|---|---|---|---|
| 1 | B1, B2, B6 | high | 22 area pages, one per Kochi locality, all funnelling to the one shop, with no area-specific fact on any page. Page-unique content is about 150 words of reworded shop-wide facts (see measurement above); the rest is the homepage's sections. Matches the doorway definition ("pages aimed at specific cities/regions that funnel to one destination") and scaled content. | [repo] `src/data/areaPages.js:21-836`; `ShopPage.jsx:101-179` (shared blocks). [live] 14 of them return 200 with own title + canonical, e.g. `/stationery-kakkanad-infopark` 200, canonical self. | Do not ship the 8 new pages. Merge the 14 live ones into the 4 topic pages they duplicate (301 each slug to its topic page, see verdict table), keep at most 1-2 locality pages that get a real first-hand fact from Sam. |
| 2 | B5 | high | Volume risk: 22 near-duplicate pages vs 6 topic pages and ~6 core routes, so the thin pages are the majority of the site's indexable URLs. Adding the 8 new ones raises it from 14 to 22. | [repo] `public/sitemap.xml:129` (thevara), `:164` (janatha-road), 8 new `<loc>`s added. [live] `sitemap.xml` has 24 `<loc>`; 14 are area pages. | Same as #1; shrink before growing. |
| 3 | B3 | high | Footer renders every area page name in one block on every page of the site: 6 guide links then all 22 area names (14 live today). Also the prerendered homepage has the same list as one line of 20 names. | [repo] `src/components/Footer.jsx:60-67` (`areaPages.map(...)` inside `<nav aria-label="Local guides">`); `tools/prerender-landing.mjs:280, 296`. [live] `https://stationerypoint.in/` raw HTML line 148: "Wholesale stationery · ... · Kakkanad & Infopark · Panampilly Nagar · Vyttila NH Bypass · Thykoodam · Maradu · Petta · Vennala · Eroor · Palarivattom · Edappally · Thripunithura · Chambakkara · Kadavanthra · Poonithura · About · Contact". | Remove the `areaPages.map` from the footer and the homepage prerender link line. Link the topic pages instead (6 links). |
| 4 | B1, B9 | high | Area pages are reachable only from the footer block, the homepage prerender line and each other's 2 "related" chips. Not in the header nav or the menu drawer, no browseable "areas" hierarchy. 3 new pages have zero inbound links from other area pages (Giri Nagar, Thammanam, Janatha Road); 7 have one. | [repo] `Header.jsx:27-35` (nav: Home, Christmas, Catalog, 2027 Diaries, About, Contact), `Header.jsx:39-55` (category nav); inbound `related` count computed from `areaPages.js` `related` arrays: Giri Nagar 0, Thammanam 0, Janatha Road 0, Chambakkara/Poonithura/Thevara/Ravipuram/Jawahar Nagar/Gandhi Nagar/Ponnurunni 1. | Resolved by the merge in #1. If any locality page is kept, link it from a real place in nav (e.g. Contact / Visit the shop), not a footer list. |
| 5 | B9, D1 | med | In the raw HTML Google first gets, area pages carry no links to other area pages or to the topic pages: the prerendered body links only Home, collection tiles and a Maps link. The `related` / `landingLinks` chips exist only after React mounts. | [repo] `tools/prerender-landing.mjs:131-143` (no `page.related` / `page.landingLinks`), vs `ShopPage.jsx:44-47, 165-175`. [live] `/stationery-kakkanad-infopark` raw `<main>`: links are `/`, 6 `/catalog?q=...` / `/corporate-diaries-kochi`, `tel:` and a Maps URL only. | If a locality page survives, prerender its links to the topic page it belongs to. |
| 6 | C2 | high | No page carries original first-hand information about its area or customers from it (no "offices in Infopark we supply", no school whose list we pack, no landmark). Information gain over the topic pages is nil. | [repo] all 22 entries `areaPages.js:21-836`; e.g. Eroor `:289-313` repeats `/school-stationery-kochi` (`landingPages.js:189-221`) with the area named. | Only a fact from Sam can fix this (a real customer type, a school list he packs, a delivery he actually does). Without one, merge. |
| 7 | C6 (truth rule) | med | Ravipuram (new) asserts a geography the site does not publish anywhere else: "Offices, shops and clinics along the southern stretch of MG Road", title targets MG Road, FAQ "Can a shop on MG Road...". Breaks the truth rule ("every claim is one the site already publishes"), and the title adds a second locality keyword. | [repo] `areaPages.js:581` (title "MG Road Office Restock in Ravipuram"), `:587` (lead), `:595` (FAQ); repeated in `public/llms.txt:30`. `grep -i "MG Road"` finds no other source in `src/`. | Drop the page (verdict table). If kept, remove MG Road. |
| 8 | C6 (truth rule) | med | Thevara (new) claims stock the site does not list anywhere: "record and lab notebooks", "project files", "drawing material for a sketch course", aimed at "college students". The catalogue has no record, lab or file item (0 of 184 product files match "record", "lab", "file"); only one college notebook. | [repo] `areaPages.js:547` (eyebrow), `:548` (h1), `:550` (lead), `:558-563` (FAQs); `public/llms.txt:29`; product grep over `src/data/products/*.json`. | Drop the page. If kept, cut to items the catalogue lists. |
| 9 | C6 (truth rule) | low | Thammanam (new) claims "accounts notebooks" / "notebooks for our accounts books"; nothing else on the site publishes account books and no product matches "account", "ledger" or "long book". | [repo] `areaPages.js:768, 772, 788-789`; `public/llms.txt:35`. | Drop the page, or ask Sam whether he stocks account books. |
| 10 | C6 (truth rule) | low | GST invoice claim widened page by page beyond what the site publishes. Published: GST invoice "for bulk orders" (`landingPages.js:87, 133`; `SendListSection.jsx:30`; the area truth rule itself, `areaPages.js:10`). Area pages say "office orders", "a clinic or a shop", and "Can a home office get a GST invoice? Yes, for office orders". | [repo] `areaPages.js:682` (Gandhi Nagar, new), `:600` (Ravipuram, new), `:785` (Thammanam, new), also live pages `:45, :123, :230, :271, :345, :489`. | Use one sentence, the published one, or get Sam to confirm GST invoices on any office order. |
| 11 | C6 | med | Brand list conflicts across pages. Area pages say "Brustro, Camlin, Faber-Castell, Doms" (and Eroor: "colour pencil brands ... Camlin, Faber-Castell, Doms and Brustro"). The art topic page lists "Camel, DOMS, Faber-Castell, Posca, Uni, Fevicryl and Addgel". Brustro is marked "unconfirmed ... ask Sam" in the brand file; the catalogue's colour pencils are Camel and DOMS only. | [repo] `areaPages.js:82` (Panampilly), `:312` (Eroor), `:411` (Thripunithura); `landingPages.js:174`; `src/data/brands.json:28`; also `collections.json:144` "Brustro, Camlin, Faber-Castell and more, always in stock". | One brand list, from the catalogue plus what Sam confirms; drop Brustro until he does; drop "always in stock". |
| 12 | C6 | med | Delivery fact contradicts itself. Area pages and the shop's own sections say "Delivery for corporate orders only, T&C apply"; the homepage tile says "delivered across Kochi". The area truth rule relies on the corporate-only wording. | [repo] `SendListSection.jsx:44`, `PromoTiles.jsx:34`, `areaPages.js:10-11` vs `collections.json:156`, `prerender-landing.mjs:286`. [live] `https://stationerypoint.in/` raw HTML line 138: "Volume pricing below MRP, GST invoices, delivered across Kochi." | Change the homepage line to the corporate-only wording (cross-ref: homepage owner). |
| 13 | B2 | low | 11 area pages list collection ids that do not exist (`school`, `office`, `art`), which are silently dropped, so tile sections are smaller than written and even more alike (e.g. Petta "School and office orders from Petta" renders no school or office tile, 4 tiles of 6). | [repo] ids missing from `src/data/collections.json`; dropped by `CollectionCards.jsx:46` and `prerender-landing.mjs:136` (`.filter(Boolean)`). Pages: Thykoodam `:147`, Maradu `:184`, Petta `:221`, Vennala `:258`, Eroor `:295`, Palarivattom `:332`, Edappally `:369`, Thripunithura `:406`, Chambakkara `:443`, Kadavanthra `:480`, Poonithura `:517`. | Moot if merged; otherwise use real ids. |
| 14 | B2, B7 | low | Two pages target the shop's own location: "Vyttila NH Bypass" (live) and "Janatha Road" (new). Both repeat the address / Metro Pillar 837 / free parking facts already on home and `/contact`, and Janatha Road's tile heading "Everything the Janatha Road shop carries" shows 6 tiles. | [repo] `areaPages.js:97-132`, `:799-835` (`:812` tilesHeading); `prerender-landing.mjs:228-238` (contact body). | Keep one Vyttila page at most (verdict table). |
| 15 | D6 (cross-ref) | low | Every area page's prerender emits `FAQPage` JSON-LD. FAQ rich results are gone, so it brings no Google feature; it does mark the 4 reworded FAQs as the page's main structured content. | [repo] `prerender-landing.mjs:152`. [live] `/stationery-kakkanad-infopark` contains `FAQPage` (1 match). | Technical agent's call; no B-section impact if pages are merged. |
| 16 | D1 (cross-ref) | low | The 8 new slugs are not live yet but already answer 200 with the homepage shell and a homepage canonical (SPA catch-all), so if the sitemap ships before the build they would read as duplicates of `/`. | [live] `/stationery-shop-thevara` and `/stationery-shop-janatha-road`: 200, `<title>Stationery Point, Vyttila \| Below MRP Stationery & Art</title>`, `<link rel="canonical" href="https://stationerypoint.in/" />`. | Do not deploy the new sitemap entries (moot if the 8 are dropped). |

## Per-page verdicts (area pages)

Pass test (section B): facts only that page has / satisfies a direct arrival / linked from navigation /
true contact details / human checked. **All 22 fail the first and third tests.** All pass "true
contact details" (same NAP as `landingPages.js:20-27`).

| # | page (slug) | status | verdict | reason |
|---|---|---|---|---|
| 1 | Kakkanad & Infopark (`stationery-kakkanad-infopark`) | live | rewrite (conditional) | Only page with an area-specific service claim ("Do you deliver to Infopark and Kakkanad? Yes", `:40-41`) and a real office audience. Keep only if Sam confirms he delivers there and gives one first-hand fact (offices served, typical order). Otherwise merge into `/office-stationery-kochi`. Tiles identical to NH Bypass. |
| 2 | Panampilly Nagar (`stationery-shop-panampilly-nagar`) | live | merge -> `/school-stationery-kochi` | School list + art + return gifts, all topic-page facts. Unconfirmed Brustro claim `:82`. |
| 3 | Vyttila NH Bypass (`stationery-shop-vyttila-nh-bypass`) | live | rewrite (the one locality page) | The shop really is in Vyttila; a Vyttila page can carry true local facts (Metro Pillar 837, Katti Tower, parking, which side of the junction). Fold in Janatha Road's front-door FAQ. Today it is the Kakkanad page with a different lead (4-gram Jaccard 0.17, identical tiles, 2 verbatim FAQ answers). |
| 4 | Thykoodam (`stationery-shop-thykoodam`) | live | merge -> Vyttila page / `/school-stationery-kochi` | Generic everyday + school list; FAQ "Where is the shop from Thykoodam?" answers with the address only `:159-160`. |
| 5 | Maradu (`stationery-shop-maradu`) | live | merge -> `/school-stationery-kochi` | School list / craft / return gifts; "apartment families" is the only area colour, no fact. |
| 6 | Petta (`stationery-shop-petta`) | live | merge -> `/school-stationery-kochi` | "Riding the metro from Petta" is the only angle; tiles identical to Kadavanthra; 2 of 6 tile ids dropped. |
| 7 | Vennala (`stationery-shop-vennala`) | live | merge -> `/office-stationery-kochi` | School + small office mix; nothing about Vennala. |
| 8 | Eroor (`stationery-shop-eroor`) | live | merge -> `/school-stationery-kochi` | Full school list, same as the topic page; brand answer `:312` includes unconfirmed Brustro and Faber-Castell colour pencils not in the catalogue. |
| 9 | Palarivattom (`stationery-palarivattom`) | live | merge -> `/corporate-diaries-kochi` or `/office-stationery-kochi` | Office + diaries; tiles identical to Edappally; GST answer verbatim with Kakkanad. |
| 10 | Edappally (`stationery-edappally`) | live | merge -> `/wholesale-stationery-kochi` | Monthly restock = office topic page's "Regular orders" section (`landingPages.js:116-119`). |
| 11 | Thripunithura (`art-supplies-thripunithura`) | live | merge -> `/art-and-craft-supplies-kochi` | Art persona; brands and canvas FAQ duplicate the art topic page; brand list conflicts with it (#11). |
| 12 | Chambakkara (`stationery-shop-chambakkara`) | live | merge -> Vyttila page | Everyday items + return gifts; 1 inbound related link. |
| 13 | Kadavanthra (`stationery-shop-kadavanthra`) | live | merge -> `/office-stationery-kochi` | Firm + school mix; tiles identical to Petta; 2 of 6 tile ids dropped. |
| 14 | Poonithura (`stationery-shop-poonithura`) | live | merge -> `/school-stationery-kochi` | Exam pens + school + craft; nothing about Poonithura. |
| 15 | Thevara (`stationery-shop-thevara`) | new | drop (do not ship) | Truth-rule break: record/lab notebooks, project files, sketch course not on the site or in the catalogue (#8). |
| 16 | Ravipuram (`stationery-ravipuram`) | new | drop (do not ship) | Truth-rule break: "southern stretch of MG Road" not published anywhere (#7); office persona already covered. |
| 17 | Jawahar Nagar (`stationery-shop-jawahar-nagar`) | new | drop (do not ship) | School-list persona, 8th page of that cluster; no claim breaks the truth rule, but no new fact. |
| 18 | Gandhi Nagar (`stationery-shop-gandhi-nagar`) | new | drop (do not ship) | Office persona again; widens the GST claim to home offices (#10). |
| 19 | Giri Nagar (`stationery-shop-giri-nagar`) | new | drop (do not ship) | Kids art + return gifts; "pack by budget per head" is published (`PromoTiles.jsx:45`) so no truth break, but no new fact; 0 inbound related links. |
| 20 | Ponnurunni (`stationery-shop-ponnurunni`) | new | drop (do not ship) | Home top-up list; no claim breaks the rule, no new fact; Ponnurunni is part of Vyttila, covered by the Vyttila page. |
| 21 | Thammanam (`stationery-shop-thammanam`) | new | drop (do not ship) | "Accounts notebooks" unpublished (#9); office persona again; 0 inbound related links. |
| 22 | Janatha Road (`stationery-shop-janatha-road`) | new | merge into Vyttila NH Bypass page (do not ship separately) | All claims true (it is the shop's own street, `:809, :818`), but it is the shop's address page a second time; its front-door FAQ is worth moving into the one Vyttila page. 0 inbound related links. |

Merging the live 14 means a 301 from each slug to its target, removal from sitemap/llms.txt/footer,
and moving any genuinely useful FAQ line onto the target page. The redirects are the main fix; this
audit does not edit anything.

## Landing (topic) pages, for reference

| page | verdict | reason |
|---|---|---|
| `/wholesale-stationery-kochi` | keep | Catalogue-backed product list (`prerender-landing.mjs:55`), named paper brands `landingPages.js:67`. Merge target for office-bulk area pages. |
| `/office-stationery-kochi` | keep | Specific facts: GSM, brands, ink makes (`landingPages.js:112`). Merge target. |
| `/art-and-craft-supplies-kochi` | keep | Specific brands and items (`:154-166`); fix the brand-list conflict with the area pages (#11). |
| `/school-stationery-kochi` | keep | Merge target for the school-list cluster. |
| `/corporate-diaries-kochi` | keep | Sam's own terms (`:227-229`), the most first-hand page on the site. In header nav (`Header.jsx:32`). |
| `/return-gifts-kochi` | keep, thin | `products: null` (`:305`) and the header notes no return-gift item exists (`Header.jsx:51-52`); the page is a process description. Fine as a merge target, worth one real example from Sam. |

Only `/corporate-diaries-kochi` is in the header; the other 5 topic pages are, like the area pages,
footer-only (B9). Once area pages merge into them, link them from the menu.

## Checked and fine

- **True contact details (B pass test):** every area page renders the same NAP from `landingPages.js:20-27` in the prerender (`prerender-landing.mjs:138-141`) and `VisitShop` in React. [live] Kakkanad raw HTML shows the full address, Metro Pillar 837, hours, `tel:+918848838132`.
- **No travel times or distances** on any of the 22 pages: directions go to a Google Maps link with the area as origin (`areaPages.js:17-19`). The 8 new pages invent no landmark or distance; the only geographic claim is Ravipuram's MG Road (#7).
- **Delivery promises in the 8 new pages:** none claims delivery; they all say "pack for collection". The live pages' delivery FAQs all keep "corporate orders only (T&C apply)" (`:41, :86, :119, :238, :341, :382`).
- **Giri Nagar "budget per head"** is published elsewhere (`PromoTiles.jsx:45`, `landingPages.js:284`).
- **Thripunithura canvas claim** is backed by the catalogue (Canvas Board 14x18, Canvas Streched).
- **B7 unique titles and descriptions:** all 22 area titles and descriptions differ; [live] Kakkanad and Eroor serve their own `<title>` and self canonical.
- **B8 heading order:** prerender is h1 > h2 > h3 (`prerender-landing.mjs:134-137`); React area page h1 then h2 sections.
- **C3:** area FAQ answers open with a direct "Yes." / "No." / the fact (e.g. `:41, :45, :164, :748`).
- **C4:** each page covers order method, minimum, invoice/parking/hours follow-ups, and the shared VisitShop block answers where and when.
- **No prices** on any area page (owner's rule respected).

## Could not check

- Whether Sam actually delivers to Infopark/Kakkanad, issues GST invoices on small office orders, stocks Brustro, record/lab notebooks or account books: needs Sam. These decide whether finding #1's "rewrite" verdicts can become "keep".
- Whether Google has indexed the 14 live area pages, or which queries (if any) they get impressions for: needs Search Console. That data should decide the 301 targets and whether any area page has earned keeping.
- Whether Google has flagged anything (manual action for doorway/scaled content): needs Search Console Manual Actions.
- The rendered live footer was not screenshotted; the B3 finding rests on `Footer.jsx:60-67` and the live raw homepage line 148.
- `/corporate-diaries-kochi` shows diary prices (`landingPages.js:236, 239`), while the brief says the shop shows no prices. The code comment says the prices are Sam's own (`:227-229`); whether that is an approved exception is for the owner, not this audit.
