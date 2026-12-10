# Brief: 8 new area pages (batch 3, 10 Dec 2026)

Repo: `G:\Stationery point`. Add 8 entries to the `areaPages` array in `src/data/areaPages.js`,
directly before the closing `];` (after the Poonithura entry). Copy the EXACT shape of the
existing entries (read the Kadavanthra and Poonithura entries first): slug, area, navLabel,
title, description, eyebrow, h1, lead, waMessage, directionsFrom, tilesHeading, collections,
rail, faqs (exactly 4), related (2 slugs), landingLinks.

## Hard rules (the TRUTH RULE at the top of areaPages.js, plus these)
- Use ONLY the local facts given for each area below. Do not add landmarks, schools, colleges,
  temples, roads, distances, travel times, "minutes away", "nearby", "closest", "same day",
  "home delivery", prices, discounts or stock claims. No Christmas content.
- Claims about the shop may only be these: address (Ground Floor, Katti Tower, Jr Janatha Road,
  Janatha Junction, Vyttila; opposite Metro Pillar No. 837), below MRP, GST invoice and volume
  pricing for bulk/office orders, no fixed minimum to ask, delivery for corporate orders only
  (T&C apply), lists accepted as photo/PDF/typed on WhatsApp, we reply with prices and pack the
  order for collection, free parking, 2027 diaries with company name from 100 pieces in about
  10 days.
- `collections` may only use these ids: copier-paper, craft-material, sketch, colour-pencils,
  crayons, brushes, tapes, notebooks, pens, whiteboards, school-bags, diaries, return-gifts.
  5 to 7 ids each, chosen for that area's angle.
- `rail` is 'diaries' (office angle) or 'new' (everything else).
- `landingLinks` only from: office-stationery-kochi, school-stationery-kochi,
  corporate-diaries-kochi, art-and-craft-supplies-kochi. (Check the slugs exist in
  src/data/landingPages.js; use only ones that exist.)
- `related`: 2 slugs of OTHER area pages (existing or new) that make sense geographically from
  the facts below.
- Each page must have a DIFFERENT angle, h1, lead and 4 FAQs written for that angle. FAQs must
  be real questions that kind of customer asks, answered only with the allowed shop claims.
  Never reuse an FAQ wording from another page. Plain, short sentences. No em dashes.
- title under 65 characters ending "| Stationery Point"; description 140-160 characters.

## The 8 areas, facts and angle
1. **Thevara** (slug `stationery-shop-thevara`). Facts: southern part of Ernakulam city, on the
   backwaters; known as a college area with many students and hostels. Angle: college students:
   assignment and project supplies, record and lab notebooks, drawing and sketch material, pens
   for exams. directionsFrom 'Thevara, Kochi'.
2. **Ravipuram** (slug `stationery-ravipuram`). Facts: along the southern stretch of MG Road;
   offices, shops and clinics. Angle: MG Road offices and shops restocking: copier paper, pens,
   files and tapes, a GST invoice, the shop collects your list in one message. rail 'diaries'.
   directionsFrom 'Ravipuram, Kochi'.
3. **Jawahar Nagar** (slug `stationery-shop-jawahar-nagar`). Facts: a residential colony beside
   Kadavanthra. Angle: parents doing the school list in one go: send the school's list as a photo,
   we price every line and pack it. directionsFrom 'Jawahar Nagar, Kadavanthra, Kochi'.
4. **Gandhi Nagar** (slug `stationery-shop-gandhi-nagar`). Facts: next to Kadavanthra, a mix of
   homes and government and private offices. Angle: home offices and small offices: printer
   paper, pens, files, whiteboards, plus the 2027 company diaries. rail 'diaries'.
   directionsFrom 'Gandhi Nagar, Kochi'.
5. **Giri Nagar** (slug `stationery-shop-giri-nagar`). Facts: a quiet residential area near
   Kadavanthra. Angle: children's hobbies and birthday parties: art and craft for kids
   (crayons, colour pencils, craft material) and return gifts for a party, packed by budget
   per head (the return-gifts service: "Pick a budget per head and a quantity. We pack them").
   directionsFrom 'Giri Nagar, Kochi'.
6. **Ponnurunni** (slug `stationery-shop-ponnurunni`). Facts: a residential neighbourhood that
   adjoins Vyttila. Angle: everyday top-ups for the family and home: notebooks, pens, tapes,
   a quick list on WhatsApp packed for collection. Do NOT say how close it is.
   directionsFrom 'Ponnurunni, Vyttila, Kochi'.
7. **Thammanam** (slug `stationery-shop-thammanam`). Facts: a residential area between
   Vyttila and Palarivattom, with small shops and businesses. Angle: small shops and local
   businesses buying their own supplies: tapes, pens, copier paper, notebooks for accounts,
   GST invoice, no fixed minimum. directionsFrom 'Thammanam, Kochi'.
8. **Janatha Road** (slug `stationery-shop-janatha-road`). Facts: this is the road the shop is
   on. The shop is at Ground Floor, Katti Tower, Jr Janatha Road, Janatha Junction, Vyttila,
   opposite Metro Pillar No. 837, with free parking. Angle: the stationery shop on your own road:
   how to find the front door (the landmarks above), walk in or send a list first, everything
   the shop carries (school, office, art). eyebrow like 'On Janatha Road, Vyttila'.
   directionsFrom 'Janatha Road, Vyttila, Kochi'.

## Also do (mechanical)
- `index.html`: add 8 `{ "@type": "AdministrativeArea", "name": "<Area>" }` lines to the
  `areaServed` array (keep JSON valid: commas).
- `public/sitemap.xml`: add 8 `<url>` entries for `https://stationerypoint.in/<slug>`, copying
  the format and changefreq/priority of the existing area-page entries.
- `public/llms.txt`: add the 8 pages in the same format as the existing area-page lines.

## Done means
- `node tools/check-links.mjs` passes and `bash tools/verify-build.sh` prints BUILD OK.
- `node -e "import('./src/data/areaPages.js').then(m=>console.log(m.areaPages.length))"` prints 22.
- Report: the 8 slugs and h1s, and anything you were unsure about. Do not commit.
