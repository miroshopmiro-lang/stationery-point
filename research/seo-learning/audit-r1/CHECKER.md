# CHECKER: areaLocal.js fact audit (10 Dec 2026)

Method: every sentence in `src/data/areaLocal.js` was matched to a fact in `research/area-facts/batch1-3.md`. Then the source was opened: Wikipedia pages as raw wikitext (`action=raw`), plus kochimetro.org (metro-stations, phase-2-status, phase-1-extensions-status, champakkara-bridge), icsf.net, bhavansgirinagar.ac.in, careers360, CBSE SARAS, the OSM way and Nominatim, and Onmanorama, all through WebFetch or curl.

Rule (d): a sentence that names one school, college or office and then invites *its* list is marked FIX. A sentence that names several schools and adds "whatever the school" or "any school" passes.

KMRL line order (kochimetro.org/metro-stations, confirmed): ... Edapally, Changampuzha Park, Palarivattom, JLN Stadium, Kaloor, Town Hall, M.G Road, Maharaja's College, Ernakulam South, Kadavanthra, Elamkulam, Vyttila, Thaikoodam, Petta, Vadakkekotta, SN Junction, Thrippunithura. All the stop counts in the file match this order.

Shared `SA` sentence ("Janatha Junction is the first junction on S.A. Road after Vyttila Junction, heading towards Kadavanthra"): **OK**. Wikipedia S.A_Road lists the landmarks as Vyttila Jn, Janatha Jn, Elamkulam Bridge, Elamkulam Jn, Kadavanthra Jn.

| slug | sentence (short) | verdict | reason + source |
|---|---|---|---|
| kakkanad-infopark | intro: district HQ; Infopark govt IT park 2004; SmartCity, CSEZ, KINFRA | OK | Kakkanad ("administrative headquarters of Ernakulam district", CSEZ, KINFRA HiTech Park, SmartCity); InfoPark Kochi (founded 18 Jul 2004, owner Govt of Kerala) |
| kakkanad-infopark | "Teams at Infopark, SmartCity and the SEZ can send the whole month's list" | FIX | Rule (d): it addresses named office parks directly, as if the shop serves them. Reword to "Office teams in Kakkanad's IT parks..." or drop the names |
| kakkanad-infopark | Civil Station houses Collectorate and RTO; files, paper, pens | OK | Kakkanad wiki: "Civil Station (hosting the District Collectorate, the RTO etc.)". The office invite is generic |
| kakkanad-infopark | Schools: Bhavan's Adarsha Vidyalaya, Assisi Vidya Niketan, Christu Jayanthi; "Whatever the school" | OK | List_of_schools_in_Ernakulam_district: rows 11, 17, 28, all at Kakkanad |
| kakkanad-infopark | route: Water Metro Kakkanad to Vyttila; Kakkanad metro line still being built | OK | Kochi_Water_Metro (Vyttila–Kakkanad line began 27 Apr 2023); kochimetro.org/phase-2-status (piling for Kakkanad/SEZ stations; the page is dated 2023, but "being built" is fair) |
| panampilly-nagar | intro: laid out 1978, one of Kochi's first planned colonies; offices on Main Avenue and near South Overbridge | OK | Panampilly_Nagar: "planned residential settlement in 1978 ... second planned colony in Kochi"; "Main Avenue and in areas near the South Overbridge" |
| panampilly-nagar | Offices on Main Avenue send one list | OK | Generic, no named office |
| panampilly-nagar | Passport office is in Panampilly Nagar | OK | Kadavanthra wiki: "The Passport office in Panampilly Nagar" |
| panampilly-nagar | Panampilly Nagar Govt. HS "or any other school" | OK | Schools list row 16 |
| panampilly-nagar | route: S.A. Road past South Overbridge, Kadavanthra Jn, Elamkulam Bridge to Janatha Jn | OK | S.A_Road landmark order |
| vyttila-nh-bypass | intro: NH 66 bypass meets S.A. Road, Vyttila–Petta Rd, Thammanam Rd | OK | Vyttila wiki |
| vyttila-nh-bypass | six-lane Vyttila flyover opened 2021 carries the bypass | OK | Vyttila_flyover: "six lane flyover runs above the Vyttila junction", opened 9 Jan 2021 |
| vyttila-nh-bypass | Driving: leave the bypass at Vyttila Jn, S.A. Road, Janatha first junction | OK | S.A_Road order |
| vyttila-nh-bypass | Mobility Hub, metro station and water metro "stand together at the junction" | OK | Vyttila_Mobility_Hub: metro is a 160 m walk and the water metro is on the east side of the hub; Vyttila wiki: the hub is north-east of the intersection. "At the junction" is a slight stretch but not a distance claim |
| vyttila-nh-bypass | Schools: Toc H, Christ King CGHS, St. Rita's HS; "any school's list" | OK | Schools list rows 120, 49, 50 |
| vyttila-nh-bypass | route: on the metro line between Vyttila and Elamkulam stations | OK | KMRL order + S.A_Road order (inference, as in batch1-3) |
| thykoodam | Thaikoodam station on the same line as Vyttila and Elamkulam | OK | kochimetro.org station list |
| thykoodam | "On OpenStreetMap, Janatha Junction itself falls inside the Thykoodam locality" | FIX | Nominatim now returns Janatha Junction (node 3744952958) with **suburb = Vyttila**. Only the *road* "Vyttila Janatha Road" resolves to Thykoodam. Reword to "OSM maps Vyttila Janatha Road in the Thykoodam locality" or cut |
| thykoodam | From Thaikoodam: Vyttila 1 stop, Elamkulam 2 | OK | KMRL order |
| thykoodam | Neighbourhoods around Vyttila: Janatha, Ponnurunni, Kaniampuzha | OK | Vyttila wiki: "Janatha, Power-house, Thykoodam, Kaniampuzha, and Ponnurunni" |
| maradu | intro: municipality 2010, office at Kundannoor; NH 66, NH 85, NH 966 B meet under a six-lane flyover | OK | Maradu wiki: municipality Nov 2010; "municipal office is in Kundanoor"; three NHs intersect at Kundannoor Junction; "A new 6 lane flyover has also been opened" |
| maradu | Schools: Mangayil Govt. VHSS and Gregorian Public School | OK | Schools list rows 12 (state), 39 (Gregorian, in the CBSE table) |
| maradu | Thalappoli at Maradu Kottaram Bhagavathy Temple "is the big local festival" | OK | Maradu wiki describes the Thalappoli and calls it famous for its fireworks |
| maradu | route: bypass north from Kundannoor to Vyttila | OK | Kochi_Bypass (Edapally to Aroor via Palarivattom, Vyttila, Kundannoor) |
| petta | intro: own metro station; Vyttila–Petta Road links to Vyttila Jn | OK | KMRL list; Vyttila wiki |
| petta | From Petta: Vyttila 2 stops, Elamkulam 3 | OK | KMRL order |
| petta | "Since 2022 the line runs on past Petta to SN Junction **and Thrippunithura**" | FIX | Petta to SN Junction opened 1 Sep 2022 (kochimetro.org/phase-1-extensions-status); Thrippunithura opened **6 Mar 2024** (List_of_Kochi_Metro_stations; Thrippunithura wiki). Split the two dates |
| petta | route: Vyttila–Petta Road meets the bypass at Vyttila Jn | OK | Vyttila wiki |
| vennala | intro: Corporation ward, once its own panchayat, "filled with homes and flats along the NH 66 Kochi Bypass" | FIX | Ward and panchayat: OK (Vennala wiki). The wiki says builders came for its "proximity to Vyttila bus terminal" and never says "flats" or "along the bypass" (the bypass article only lists Holiday Inn, Vennala). Reword to "where builders have developed residential neighbourhoods" |
| vennala | Vennala Govt. HSS "or any other school" | OK | Schools list row 26 |
| vennala | Ernakulam Medical Centre is in Vennala; clinic and hospital offices | OK | Vennala wiki. Generic invite |
| vennala | Vennala Mahadeva temple and St. Mathews Church "keep a full festival calendar" | FIX | Both are named in the Vennala wiki, but "full festival calendar" has no source. Say they are in Vennala and drop the calendar claim |
| vennala | route: no metro station; down the bypass to Vyttila | OK | KMRL list has no Vennala; Kochi_Bypass |
| eroor | intro: suburb, part of Thrippunithura Municipality | OK | Eroor wiki |
| eroor | Bhavans Vidya Mandir, Eroor West, CBSE nursery to Class 12; "Whatever your child's class, send the list" | FIX | Facts are confirmed (careers360: CBSE, "Nursery to 12th", Eroor West). Rule (d): one named school followed by an invite for its class lists. Add "or any other school" or make the invite generic |
| eroor | three temples "hold festivals through the year" | FIX | The temple names and locations are confirmed (Eroor wiki). "Hold festivals through the year" has no source; drop it |
| eroor | route: head for Vyttila Jn | OK | Directions only |
| palarivattom | intro: residential and commercial; own metro station; rebuilt flyover at Pipeline Jn on the NH 66 bypass | OK | Palarivattom wiki ("major residential and commercial neighborhood"); KMRL list; Palarivattom Flyover scam wiki (Pipeline Junction, NH 66 Bypass, reopened 7 Mar 2021 after reconstruction) |
| palarivattom | same line to Elamkulam or Vyttila, no change | OK | KMRL order |
| palarivattom | Renai Medicity is in Palarivattom; generic hospital-office invite | OK | Renai_Medicity infobox: location = Palarivattom |
| palarivattom | Homes and offices share the neighbourhood | OK | Palarivattom wiki |
| palarivattom | route: bypass from Palarivattom to Vyttila | OK | Kochi_Bypass |
| edappally | intro: north end of the NH 66 bypass; LuLu, Oberon, Grand Mall | OK | Edappally wiki: "Bypass Junction in Edappally is the north end of the Cochin bypass"; malls listed |
| edappally | Edapally station, same line, no change | OK | KMRL ("Edapally") |
| edappally | Schools: Campion, St. George's Boys', St. Pius' Girls', Al Ameen; "any school's list" | OK | Edappally wiki school list |
| edappally | route: bypass straight from Edappally to Vyttila | OK | Kochi_Bypass |
| art-supplies-thripunithura | intro: capital of Kingdom of Cochin; Hill Palace; Sree Poornathrayeesa; end of the metro line | OK | Thrippunithura wiki; KMRL list ends at Thrippunithura |
| art-supplies-thripunithura | RLV College is in Thrippunithura; "Fine-arts students can send one list" | FIX | Fact confirmed (Thrippunithura wiki). Rule (d): the named college is followed by an invite to its students. Make it generic ("Art students in Thrippunithura...") |
| art-supplies-thripunithura | Vrishchikoltsavam at Sree Poornathrayeesa is the town's big festival | OK | Thrippunithura wiki |
| art-supplies-thripunithura | Schools: Chinmaya, The Choice School, govt Sanskrit, boys', girls' HS; "any list" | OK | Thrippunithura wiki |
| art-supplies-thripunithura | route: Thrippunithura, SN Jn, Vadakkekotta, Petta, Thaikoodam, Vyttila, Elamkulam | OK | KMRL order |
| chambakkara | intro: fish market, one of the oldest in the city, "beside the Champakkara Canal on NW 3" | FIX | icsf.net (Hindu repost): "one of the busiest and the oldest in the city", a fish market with "backwaters on the other three sides". It never mentions the canal. Canal = NW3 comes from kochimetro.org/champakkara-bridge. "Beside the canal" is unsourced; say "beside the backwaters" |
| chambakkara | Metro crosses Champakkara Canal on the Thaikoodam–Petta stretch | FIX | kochimetro.org/champakkara-bridge says new bridges were built over NW3 / Champakara Canal during the "Thykoodam-Petta stretch metro work". It does not say the metro line itself crosses there. Soften to "KMRL built bridges over the Champakkara Canal for its Thaikoodam–Petta work" |
| chambakkara | route: SA sentence | OK | S.A_Road |
| kadavanthra | intro: Kadavanthra Jn one of the busiest; S.A. Road over Elamkulam Bridge to Janatha Jn | OK | S.A_Road; Kadavanthra wiki |
| kadavanthra | Kadavanthra: Elamkulam 1 stop, Vyttila 2 | OK | KMRL order |
| kadavanthra | Offices: GCDA HQ, KSEB, BSNL, Kadavanthra PO; generic invite | OK | Kadavanthra wiki office list; S.A_Road ("GCDA headquarters ... located here") |
| kadavanthra | Schools: Kendriya Vidyalaya and Bhavans Vidya Mandir; "Send the school's list" | FIX | Facts confirmed (Kadavanthra wiki). Rule (d): "the school's list" points back at the two named schools. Use "any school's list" |
| kadavanthra | route: S.A. Road over Elamkulam Bridge; Janatha next junction | OK | S.A_Road order |
| poonithura | intro: Corporation ward; Poorna River separates it from Thrippunithura | OK | Poonithura wiki |
| poonithura | "Village Office stands beside Vyttila Mobility Hub" | FIX | Vyttila wiki only says the hub lies "in the area between Kaniyampuzha Road and Poonithura Village Office". "Beside" is a proximity claim the source does not make; reword to the source's wording |
| poonithura | Sree Krishna Swamy Temple: Ashtamirohini and eight-day Para Utsavam in Kumbham | OK | Poonithura wiki: Ashtamirohini; Para Utsavam in Kumbham (Feb–Mar), "The festival lasts for 8 days" |
| poonithura | route: from Mobility Hub side cross Vyttila Jn onto S.A. Road | OK | Directions only |
| thevara | intro: quiet waterfront area; Sacred Heart College founded 1944 | OK | Thevara wiki ("quiet waterfront locale"); Sacred Heart College, Kochi wiki ("established in 1944") |
| thevara | "Students at Sacred Heart College can send assignment and project lists" | FIX | Rule (d): it invites the named college's students. Make it generic ("College students in Thevara...") |
| thevara | KURTC HQ in Thevara; office teams invite | OK | Thevara wiki. The invite is generic |
| thevara | route: road through Kundannoor joins the bypass to Vyttila | OK | Thevara wiki: "The road via Kundannoor is an easy access to Cochin bypass" |
| ravipuram | intro: downtown ward on M.G. Road, south of S.A. Road, beside Cochin Shipyard, Atlantis Junction | OK | Ravipuram wiki ("ward in downtown Cochin", "adjacent to the Cochin Shipyard", along M.G. Road south of S.A. Road, Atlantis junction) |
| ravipuram | VFS Global visa centre in Ravipuram | OK | Ravipuram wiki (per batch3; wiki article confirmed) |
| ravipuram | Offices around Cochin Shipyard and M.G. Road | OK | Generic |
| ravipuram | route: S.A. Road from M.G. Road east via Kadavanthra, Elamkulam Bridge | OK | S.A_Road |
| jawahar-nagar | intro: Kadavanthra housing colony with Panampilly, Giri, Gandhi Nagar | OK | Kadavanthra wiki |
| jawahar-nagar | Kadavanthra: Elamkulam 1, Vyttila 2 | OK | KMRL order |
| jawahar-nagar | route: S.A. Road over Elamkulam Bridge; Janatha next | OK | S.A_Road |
| gandhi-nagar | intro: GCDA planned colony by end of 1970s; behind film Gandhinagar 2nd Street | OK | Gandhi_Nagar,_Kochi ("developed by the end of the 1970s by GCDA"; the 1986 film "had name of this colony as its title") |
| gandhi-nagar | KV Ernakulam on Gandhinagar campus since 1970; "Send the class list" | FIX | 1970 confirmed (Kendriya_Vidyalaya,_Ernakulam: "In 1970, it shifted to its current campus at Gandhinagar"). Rule (d): one named school + "the class list" implies the shop serves KV |
| gandhi-nagar | HQ of Supplyco and Consumerfed, Pollution Control Board office; generic invite | OK | Gandhi_Nagar,_Kochi list |
| gandhi-nagar | route: branches off S.A. Road | OK | S.A_Road ("housing colonies are all branched out from this arterial road") |
| giri-nagar | intro: Kadavanthra colony "on the Giri Nagar canal"; Bhavan's Girinagar CBSE, 1977 | FIX (minor) | 1977 and CBSE confirmed (bhavansgirinagar.ac.in). Kadavanthra wiki only says the Giri Nagar canal is Kadavanthra's western boundary, not that the colony sits on it. Drop "on the Giri Nagar canal" |
| giri-nagar | "Bhavan's Girinagar teaches Class I to XII. Whatever the class, send the list" | FIX | Class I to XII confirmed (school site). Rule (d): one named school + invite |
| giri-nagar | Kadavanthra: Elamkulam 1, Vyttila 2 | OK | KMRL order |
| giri-nagar | route: branches off S.A. Road | OK | S.A_Road |
| ponnurunni | intro: neighbourhood around Vyttila; on the Palarivattom–Vyttila road | OK | Vyttila wiki; Thammanam wiki ("Palarivattom-Vyttila connection road ... meets Ponnurunni") |
| ponnurunni | Schools: C.K.C Girls HS and St. Rita's HS; "Send the school list" | FIX (minor) | Confirmed (Vyttila wiki). Wording points back at the named schools; add "or any other school" |
| ponnurunni | Sree Narayaneshwaram Temple and Ignatious Noorono Jacobite Church | OK | Vyttila wiki |
| ponnurunni | route: Palarivattom–Vyttila road to Vyttila Jn | OK | Thammanam wiki |
| thammanam | intro: between Palarivattom and Vyttila; ward of colonies and flats; Thammanam Road into Vyttila Jn | OK | Thammanam wiki (ward; "equidistant" between the two junctions; "housing colonies, flats, apartments"); Vyttila wiki |
| thammanam | "Nalanda Public School ... CBSE senior secondary. Send its list" | FIX | Facts confirmed (CBSE SARAS 930245: Senior Secondary, Thammanam P.O.). Rule (d): "send its list" directly ties the shop to Nalanda |
| thammanam | church, temple and mosque close together; festivals all year | OK | Thammanam wiki ("a Church, a Temple and a Mosque along a stretch of just half a kilometre"). "Festivals run all year" is soft marketing; acceptable |
| thammanam | route: Thammanam Road one of four roads at Vyttila Jn | OK | Vyttila wiki |
| janatha-road | intro: first junction west of Vyttila Jn before Elamkulam Bridge; Malayalam name | OK | S.A_Road; OSM way 236004628 name:ml = സഹോദരൻ അയ്യപ്പൻ റോഡ് |
| janatha-road | "Junior Janatha Road runs off it, and that is where the shop is" | OK (client fact) | Vyttila wiki confirms the road name "Junior Janatha Road". That it branches at Janatha Jn rests on the shop's own address |
| janatha-road | Katti Tower, Jr Janatha Rd, opp. Pillar 837; pillar number works as an address | OK (client fact) | Address is client-supplied. Onmanorama 2017: pillars "turned the unofficial addresses for many areas along the Metro" |
| janatha-road | get off at Elamkulam or Vyttila; shop between them | OK | KMRL order + S.A_Road |
| janatha-road | Bus/boat: Hub, metro, water metro together at Vyttila Jn; S.A. Road towards Kadavanthra | OK | Vyttila_Mobility_Hub; Vyttila wiki |
| janatha-road | route: "Free parking is available at the shop." | CUT (or confirm) | No source anywhere in batch1-3. This is an operational claim that only Sam can confirm; cut it until he does |

## Round-1 re-tests

1. **index.html contains a Store aggregateRating: CONFIRMED.** `index.html` lines 60-66: `"aggregateRating": {"@type":"AggregateRating","ratingValue":"4.8","reviewCount":"150",...}` inside the store JSON-LD.
2. **The sameAs IndiaMART URL returns 404: CONFIRMED.** `curl -sI https://www.indiamart.com/stationerypoint-vyttila/` gives `HTTP/1.1 404 Not Found`. With `-L` it is still 404 at the same URL. It is listed in sameAs at index.html line 95.
3. **Footer.jsx links every area page by name: CONFIRMED.** `src/components/Footer.jsx` lines 64-66 map `areaPages` to `<Link to={/slug}>{a.navLabel}</Link>`. `src/data/areaPages.js` has 22 entries, each with a navLabel (Kakkanad & Infopark ... Janatha Road), so all 22 are linked by name.
4. **Homepage says bulk orders are "delivered across Kochi": CONFIRMED.** `src/data/collections.json:156` subtitle "Volume pricing below MRP, GST invoices, delivered across Kochi." and `tools/prerender-landing.mjs:288` `<h2>Bulk orders. GST invoice. No minimum.</h2><p>Volume pricing below MRP, GST invoices, delivered across Kochi.</p>`.
