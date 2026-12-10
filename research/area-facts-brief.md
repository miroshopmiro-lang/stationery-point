# Brief: verified local facts per area (10 Dec 2026)

The shop: Stationery Point, Ground Floor, Katti Tower, Jr Janatha Road, Janatha Junction,
Vyttila, Kochi 682019, opposite Kochi Metro Pillar No. 837.

For each area you are given, find 3-6 FACTS THAT ARE TRUE OF THAT AREA ONLY and are useful to
someone there buying stationery, school supplies, art supplies, office supplies or gifts.
Good kinds of fact:
- Its Kochi Metro station(s), if any, by official name, and which metro station is the shop's
  nearest (verify on the Kochi Metro station list which stations sit either side of Janatha
  Junction / Pillar 837). A route like "metro from X station to Y station" is fine. NO travel
  times, NO distances, NO "minutes away".
- The main road(s) that connect the area to Vyttila (e.g. Sahodaran Ayyappan Road, NH 66 bypass,
  Thammanam-Pullepady Road), by their real names.
- Named schools, colleges, office parks, markets, courts, hospitals or government offices that
  are IN the area (real names, as on their own sites or Wikipedia). These tell us what kind of
  lists people there send (school lists, college record books, office supplies, legal files).
- What the area is mainly known as (residential colony, college area, IT hub, temple town,
  market, industrial), from a source.

## Hard rules
- Every fact needs a source URL you actually opened (Wikipedia, the institution's site, Kochi
  Metro / KMRL site, Google Maps listing page if fetchable, a news article). No source = leave it out.
- Do not claim anything about the shop beyond the address above. Do not claim the shop serves any
  named school or office.
- No distances, travel times, "nearby", "closest", "short drive".
- If an area is too small to have reliable sourced facts, say so plainly; don't pad.

## Output
Write to `G:\Stationery point\research\area-facts\<your-batch>.md`, one section per area:
`## <Area>` then a list: `- FACT: ... | SOURCE: <url> | USE: <how a stationery page could use it>`.
Return a short summary of which areas were thin.
