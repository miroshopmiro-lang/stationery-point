# Audit r1: local-gbp (checklist A + D4 NAP) - 10 Dec 2026
Source tags: [repo] = files in G:\Stationery point (uncommitted work included); [live] = fetched 10 Dec 2026.
No Business Profile login, so the profile itself was not seen. WebFetch of Google Maps returned only the title "Google Maps" (no listing data).

## Findings
| # | id | severity | finding | evidence | fix |
|---|----|----------|---------|----------|-----|
| 1 | D4 / A1 | high | The IndiaMART link in sameAs is dead. It sends a broken citation link from the Store entity. | [live] curl and WebFetch of https://www.indiamart.com/stationerypoint-vyttila/ both return 404, title "Page Not Found". Listed at index.html:95 [repo] and live HTML line 87. | Find the real IndiaMART catalog URL, or remove the entry from sameAs. If no IndiaMART listing exists, remove the claim. |
| 2 | D4 | med | The JustDial listing could not be verified. Its NAP and hours may differ from the site. | [live] curl returns 200 but an empty shell (title and meta tags empty, no phone/address text). WebFetch returns 403. The URL slug says "Opposite Metro Pillar No 837", which matches STORE.landmark (src/lib/utils.js:21). | Owner's manager opens the JustDial listing by hand and compares name, address, phone, hours with the table below. |
| 3 | D3 / D5 | high | The Store JSON-LD contains an aggregateRating of the business's own reviews (4.8, 150). D5 says not to. It is in the live page too. | index.html:58-64 [repo]; [live] `grep -c aggregateRating` on the homepage = 1. Values mirror STORE.rating "4.8" / reviewCount "150+" (utils.js:25-26); the site shows "150+" but schema says exactly "150". | Remove the aggregateRating block. Keep the visible rating text only if it matches the real Google figure. |
| 4 | A2 / D4 | med | Sunday hours conflict risk. The site says Closed on Sunday everywhere, but a Google review in reviews.json mentions shopping for bulk items "on a Sunday" (reviewer SNIJO, dated "a year ago"). Either the shop opened on some Sundays or the review is about a different day. The Google profile's Sunday hours must be confirmed by hand. | reviews.json:24 [repo]. Sunday closed in: utils.js:23, VisitShop.jsx:43-47, About.jsx:20, landingPages.js:26 and 134, areaPages.js:90, 127, 152. index.html:54-60 lists Mon-Sat only (no Sunday entry; correct way to express closed). | Ask the owner for the true Sunday policy. Make profile, JSON-LD, STORE.hours, and all FAQ text agree. If open some Sundays, use special hours on the profile and drop "Closed on Sunday" claims. |
| 5 | D4 | low | Address line differs between sources: JSON-LD streetAddress omits locality/state (they are in separate fields, which is fine); STORE.address adds "Ernakulam"; areaPages/landingPages use "Jr Janatha Road" in one place and "Jr Janatha Rd" in another. Footer/Contact/VisitShop render STORE.address; landing pages use their own copy. | index.html:42 vs utils.js:19; landingPages.js:22 ("Jr Janatha Rd", no Ernakulam) vs landingPages.js:91 ("Jr Janatha Road", no postcode). | Pick one canonical string (match the Google profile exactly), reuse the STORE constant everywhere. Low impact; do after the profile string is known. |
| 6 | D4 | low | Name spelling: site name is "Stationery Point". Instagram's page title is "Stationery Point Kochi". The schema alternateName lists "Stationery Point Kochi" and "Stationery Point Vyttila". Reviews written "Stationary Point". The profile name must be the signboard name only (A4). | index.html:30; [live] Instagram title "Stationery Point Kochi (@stationerypoint._)", 209 followers, 175 posts; reviews.json first review text. | Check the profile name by hand (A4). Optionally rename Instagram display name to "Stationery Point". alternateName is allowed, keep it. |
| 7 | D4 | low | Schema description claims "Wholesale pricing" and additionalType WholesaleStore. The profile primary category must match what customers see (retail stationery). Mixed signals if the profile category is wholesale. | index.html:32-35 and description line 34. | Confirm the profile's primary category (item A3 below). |
| 8 | D4 | info | Phone is consistent on-site: +91 88488 38132 / +918848838132 / WhatsApp 918848838132 across JSON-LD, STORE, landing pages, Footer, Contact, VisitShop. | index.html:38; utils.js:15-17; landingPages.js:24-25; Footer.jsx:51; VisitShop.jsx:61. | None. Check it equals the profile phone and JustDial phone by hand. |

## NAP comparison table
| Field | JSON-LD (index.html) | STORE / Footer / Contact / VisitShop | Landing/area pages | JustDial | IndiaMART | Instagram | Google profile |
|---|---|---|---|---|---|---|---|
| Name | Stationery Point | Stationery Point | Stationery Point | not readable | 404 | "Stationery Point Kochi" | NOT CHECKED |
| Address | Ground Floor, Katti Tower, Jr Janatha Rd, Janatha Junction, Vyttila; Kochi; Kerala 682019 | same plus "Ernakulam" | "Jr Janatha Rd" or "Road" varies | not readable | 404 | none in og data | NOT CHECKED |
| Phone | +918848838132 | +91 88488 38132 | same | not readable | 404 | not shown | NOT CHECKED |
| Hours | Mon-Sat 09:30-20:00 | Mon-Sat 9:30 AM-8 PM, Sunday Closed | same | not readable | 404 | not shown | NOT CHECKED |
| geo | 9.96825, 76.31200 (5 decimals, OK) | maps link uses a name query, no coordinates | n/a | n/a | n/a | n/a | compare pin by hand |

## Checklist for the owner's manager (tick by hand inside the Business Profile)
- [ ] A2 Every field is filled: address, phone, website, hours, service/product list, opening date, attributes.
- [ ] A2 Regular hours equal Mon-Sat 9:30 AM-8:00 PM and the Sunday answer from finding 4 (Closed or real hours).
- [ ] A2 Special hours set for 25 Dec 2026 and 1 Jan 2027 (open/closed, and any shorter hours). Also check other local holidays.
- [ ] A2 Attributes ticked only where true (wheelchair access, parking, payments, "identifies as"). Photos of parking if claimed.
- [ ] A2 The website field is https://stationerypoint.in/ (no tracking junk, not the pages.dev domain).
- [ ] A3 Primary category is the most specific true one (likely Stationery store). Extra categories are few and describe what the business is (e.g. Art supply store, Party supply store, Wholesaler only if it truly sells wholesale). No keyword categories.
- [ ] A4 Business name is exactly the signboard name "Stationery Point": no "Vyttila", "Kochi", "below MRP", slogans or phone.
- [ ] A5 Description has no links, no phone/URL, and does not lead on prices or promotions.
- [ ] A6 Every review has an owner reply, including the 4-star one (SNIJO) and any older ones. Note response rate and the date of the last reply.
- [ ] A6 Review count and rating in the profile match the site's "4.8, 150+" claim (reviews.json says re-pulled 26 Sep 2026; re-check, update the text or remove stale numbers).
- [ ] A7 Fresh photos and a video: storefront, interior, shelves, owner/staff, seasonal/Christmas display. Note the date of the newest photo.
- [ ] A9 Phone on the profile is +91 88488 38132 (a number the shop answers; check it is the primary, not a WhatsApp-only line).
- [ ] A10 Any posts/offers have terms and an end date, and the promise is kept in store. Note the date of the last post.
- [ ] A12 Confirm nobody is trying to add In-store Products (not available in India), no leftover product catalog from other tools.
- [ ] A8/other: the pin sits on Katti Tower (compare with 9.96825, 76.31200); no duplicate listings (search the name and phone in Maps); the listing is verified and not marked "temporarily closed".
- [ ] D4 JustDial and Instagram bio: same name, phone, address, hours as the profile (item 2 and 6).
- [ ] D4 Replace or remove the dead IndiaMART link (item 1).

## Checked and fine
- Phone consistent in every on-site source (see finding 8).
- geo has 5 decimals: index.html:50-51 [repo].
- openingHoursSpecification present, Mon-Sat 09:30-20:00, matching visible text on the pages: index.html:54-60; utils.js:23.
- Schema uses a Store with additionalType StationeryStore, a full PostalAddress with postal code and country IN: index.html:25-47 [repo]; live HTML has the same lines 38-42.
- Hours are identical in all text copies found (no Mon-Sat variants).
- Instagram sameAs URL resolves: [live] https://www.instagram.com/stationerypoint._ returns 200 with matching handle.
- storefront.jpg (schema image) returns 200: [live].
- No prices recommended.

## Could not check
- The Business Profile itself (categories, name, hours, special hours, attributes, description, replies, photos, posts, Q&A, duplicates): needs login, and Google Maps does not render for fetch tools.
- JustDial listing contents (empty shell for curl, 403 for WebFetch): needs a browser.
- Yelp/BBB equivalents and Tier 1 Indian directories beyond the sameAs links; local pack rank (needs a geo-grid tool); review velocity.
- Whether the 8 new area pages' NAP matches (only areaPages.js hours text checked; other area findings belong to another agent).
