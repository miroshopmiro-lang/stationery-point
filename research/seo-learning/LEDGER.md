# Lessons ledger: local + AI search (built 10 Dec 2026)

Sources: 9 Lawrence Hitches pages (ai-search, what-gets-cited, how-to-appear-in-ai-overviews,
chatgpt-optimization, ai-visibility-optimization, ai-seo-studies, ai-seo-research,
seo-official-guidelines-cheatsheet, claude-seo-skills, utm-source-chatgpt-explained) and 6
official Google pages (GBP local ranking 7091, GBP guidelines 3038177, LocalBusiness structured
data, AI features and your website, spam policies, creating helpful content). Read by six agents
the same day; full raw reports are in this session's transcript.

## Evidence grades
- **O** Official: Google's own docs, read directly. Rule.
- **T** Tested: his own study with a stated method. Strong hint, not a rule (agency data, observational).
- **P** Opinion: his recommendation, no data. Cheap ones are worth doing; never cite as fact.
- **X** Unsourced number. Never repeat it to a client.

Where his opinion conflicts with Google's docs, Google wins.

---

## A. Local / Google Business Profile (the biggest lever for a shop)

| # | Lesson | Grade | Source |
|---|---|---|---|
| A1 | Local ranking = relevance, distance, prominence. Distance cannot be bought or changed; prominence = review count, rating, sites linking to the business. | O | GBP 7091 |
| A2 | Keep every profile field complete and true: full address, regular hours, **special hours for holidays** (Christmas, New Year), category, attributes (e.g. parking). | O | 7091, 3038177 |
| A3 | Choose the **fewest** categories, the most specific first; categories say what the business IS, never keywords. | O | 3038177 |
| A4 | Business name = the real-world name on the signboard. No keywords, areas, slogans, phone numbers or "near X". Breaking this can suspend the profile. | O | 3038177 |
| A5 | Description: what the business does, history; **no links of any type** (rule); should not focus on prices, promotions or sales (guideline). The 750-character limit is his claim, not found on Google's pages. | O (750 unverified) | 3038177, verified 10 Dec |
| A6 | Reply to reviews. | O | 7091 |
| A7 | Add current photos and videos of the business and what it sells. | O | 7091 |
| A8 | One profile per location; a storefront may also set a service area. | O | 3038177 |
| A9 | Phone must be a local number the business controls; website must represent this location. | O | 3038177 |
| A10 | Promotions/contests in posts must link to their terms and keep every promise. | O | 3038177 |
| A11 | GBP and Merchant Center data is what lets local businesses show in Google's AI answers. | O | AI features doc |
| A12 | In-store Products on GBP are for the US, Canada, UK and Ireland only. **Not available in India: never promise it.** | O, verified 10 Dec | 3038177 |

## B. Site structure and area pages (direct risk to our 22 area pages)

| # | Lesson | Grade | Source |
|---|---|---|---|
| B1 | **Doorway pages are spam:** pages aimed at specific cities/regions that funnel to one destination, or near-identical pages that sit closer to search than a browseable hierarchy. | O | Spam policies |
| B2 | **Scaled content abuse:** many pages generated with AI or templates where only a few words change and little value is added. | O | Spam policies |
| B3 | Keyword stuffing includes **blocks of city/area names** a page is trying to rank for. | O | Spam policies |
| B4 | Acceptable area pages (implied): distinct first-hand facts per page, reachable from the site's navigation, would satisfy someone who arrived directly, true contact details, human-curated. | O (implied) | Spam + helpful content |
| B5 | Helpful-content signals apply site-wide: many unhelpful pages can pull down every page. | O | Helpful content |
| B6 | Don't publish an extra page for every query variation to chase AI answers. | O | AI features doc |
| B7 | Give every page a unique, descriptive title and meta description. | O (+T prevalence) | Cheatsheet; what-gets-cited |
| B8 | One clear heading hierarchy per page; no skipped levels. | O | Cheatsheet; AI features doc |
| B9 | No important page left with few internal links; keep a browseable hierarchy. | O / T | Spam policies; what-gets-cited |

## C. Content that gets cited (AI search + classic)

| # | Lesson | Grade | Source |
|---|---|---|---|
| C1 | AI Overviews draw mainly from pages already ranking top 10. Fix rankings first, AI second. | T (Ahrefs relayed) | how-to-appear |
| C2 | Write original, first-hand content; add facts the top results don't have (information gain), not words. | O / T | AI features doc; how-to-appear |
| C3 | Open each section with a direct, declarative answer to its heading. | P / third-party T | what-gets-cited; visibility |
| C4 | Answer the likely follow-up questions on the same page. | P | how-to-appear |
| C5 | Don't chunk or rewrite content "for AI"; write for people at natural length. | O | AI features doc |
| C6 | Keep facts accurate and updated when they change; never fake freshness by changing dates. | O | AI features; helpful content |
| C7 | Show who made the content; never invent authors or credentials. | O | Helpful content |
| C8 | Prices and buy-now signals on informational pages correlate with fewer citations. (Fits Sam's no-prices rule.) | third-party T, weak | what-gets-cited |
| C9 | Interactive tools (calculators, checkers) earned ~7.5x their share of AI referral traffic. | T (1.2M sessions, observational) | ai-seo-studies |
| C10 | Earn genuine mentions of the brand on other sites; never plant fake ones. | O (no fakes) / X (the strength figures) | AI features doc; visibility |
| C11 | Most single SEO changes did nothing measurable (median test = zero). Expect slow, structural wins. | T (108 tests, one site) | ai-seo-studies |

## D. Technical and markup

| # | Lesson | Grade | Source |
|---|---|---|---|
| D1 | Pages must be crawlable, indexable and snippet-eligible; JS-rendered content must reach the rendered HTML. | O | AI features doc |
| D2 | **llms.txt and "AI markup" are not used by Google Search.** Keep ours as cheap insurance for other engines; never sell it as a ranking factor. | O | AI features doc |
| D3 | Structured data must match visible text; schema is not required for AI features but still earns rich results. | O | AI features; LocalBusiness doc |
| D4 | LocalBusiness: most specific subtype (Store / OfficeEquipmentStore etc.), name, full PostalAddress, telephone with +91, url, geo to 5 decimals, openingHoursSpecification matching visible hours. | O | LocalBusiness doc |
| D5 | Reviews a business controls about itself (incl. third-party widgets) make its LocalBusiness pages ineligible for star ratings. Don't mark up our own Google reviews as aggregateRating. | O, verified 10 Dec | review-snippet doc |
| D6 | **FAQ rich results no longer show in Google at all** (deprecated 7 May 2026, docs removed 15 Jun 2026). His cheatsheet's gov/health rule is the 2023 version and is out of date. FAQPage markup brings no Google feature; visible FAQ text still helps readers and AI answers. | O, verified 10 Dec | Search Central changelog |
| D7 | Don't block AI crawlers (OAI-SearchBot, GPTBot, ClaudeBot, PerplexityBot) unless that is the intent; Google-Extended only controls training. | P / O (Google-Extended) | visibility; cheatsheet |
| D8 | Verify in Bing Webmaster Tools and enable IndexNow; Copilot uses Bing's index, ChatGPT is claimed to. | P (Copilot part well known) | chatgpt-optimization; cheatsheet |
| D9 | Hidden text, cloaking, sneaky redirects = spam. | O | Spam policies |

## E. Measurement

| # | Lesson | Grade | Source |
|---|---|---|---|
| E1 | GA4 custom channel "AI Search": session source regex covering chatgpt, openai, perplexity, copilot, gemini, claude. | P (procedure) | utm page |
| E2 | Search Console: track impressions vs clicks separately; branded searches as an awareness proxy. | T / P | ai-seo-studies |
| E3 | A fixed prompt set (20-30 buyer questions) run on a schedule in ChatGPT, Perplexity, Gemini, logging who is cited. | P | visibility |
| E4 | Log every change with its date and read results at 30 and 60 days against a baseline. | T (method) | ai-seo-studies |
| E5 | For a walk-in shop, the real outcome is GBP actions (calls, directions, WhatsApp clicks), already tracked by the Local Rank Guru grid. | (ours) | Bible §5 |

## Not usable (never repeat to Sam)
Every unsourced figure: AI Overviews on 30-40% of queries, 33% position-1 inclusion, 14% declarative
lift, 0.664 vs 0.218 mention correlations, 76.4% freshness, "52% more citations", "first 250
characters of the GBP description carry most weight", "30% of sites block AI bots". Also his
claims that schema "significantly" lifts Copilot and that Reddit/Quora answers feed training data.

## First reads on Stationery Point (to test in the audit, not yet verified)
1. **B1-B4 vs our 22 area pages.** Several were written from one template with the area swapped and
   generic facts. Highest risk on the site. Each page needs facts only that area page has, or
   it should be merged or dropped.
2. The footer link block lists every area page by name: check against B3.
3. A2: GBP special hours for 25 Dec / 1 Jan, and a Christmas photo set.
4. D5/D6: check our JSON-LD for self-serving ratings and FAQ markup.
5. D8 + E1: Bing Webmaster, IndexNow and the GA4 AI channel are probably not set up.

## Verification pass (10 Dec 2026)
An auditor agent re-read the official pages for six load-bearing claims.
Confirmed: doorway definition (B1), llms.txt not used by Google (D2), self-serving reviews (D5),
links banned in GBP description (A5). Corrected: FAQ rich results are gone entirely (D6, his
cheatsheet is out of date); the GBP price rule is a guideline, and the 750-character limit was not
found (A5); in-store Products is not available in India (A12).
Lesson about the source: his cheatsheet lags Google's changelog by months. Check any "official"
rule of his against Google's page before acting on it.
