# Audit r1: AI visibility + measurement (10 Dec 2026)

Area ids: C1, C3, C4, C5, C9, C10, D2, D7, D8, E1-E4. Source: **LIVE** = https://stationerypoint.in fetched 10 Dec 2026 ~13:06 GMT; **REPO** = `G:\Stationery point` working tree (includes the uncommitted Christmas work and 8 new area pages).

## Findings

| # | id | severity | finding | evidence | fix |
|---|----|----------|---------|----------|-----|
| 1 | E1 | high | The site has no analytics of any kind, so AI referrals (chatgpt.com, perplexity.ai, copilot, gemini) cannot be measured at all. An E1 "AI Search" channel can't be built until something is collecting data. | LIVE: homepage HTML has no gtag / googletagmanager / G- ID / Cloudflare beacon (grep returned 0 matches). REPO: `src/components/PrivacyPolicy.jsx:13-14` comment "No analytics ... none present"; `:76` tells visitors "We do not run analytics or ad-tracking scripts". `public/_headers` CSP `script-src 'self' https://static.cloudflareinsights.com` would block a GA4 tag anyway. | Owner's decision. Option 1 (cheapest): turn on Cloudflare Web Analytics. The CSP already allows `static.cloudflareinsights.com` and `cloudflareinsights.com`, it sets no cookies, and it reports referrers. Option 2: GA4 plus the E1 channel regex. This needs `googletagmanager.com` / `google-analytics.com` added to the CSP script-src and connect-src, and the privacy policy rewritten (`PrivacyPolicy.jsx:76` and the Cookies section) **before** the tag goes live. |
| 2 | D8 | med | No Bing verification or IndexNow found. Copilot answers come from Bing's index. | LIVE homepage `<head>` has no `msvalidate.01` meta. `/BingSiteAuth.xml`, `/indexnow.txt` and `/.well-known/indexnow` all return **200 text/html**, which is the SPA fallback, not a real file. REPO: no IndexNow key file in `public/` and no "indexnow" string anywhere in `src`, `tools`, `index.html`. `LOG.md` records Search Console (lines 519-527) but never mentions Bing. | Add the site in Bing Webmaster Tools using "import from Google Search Console" (no file needed). Then either turn on Cloudflare's Crawler Hints, which sends IndexNow pings, or add a `public/<key>.txt` key file and ping on deploy. |
| 3 | C10 | med | Two of the three `sameAs` entity links are broken, so they tie the Store entity to nothing. | LIVE + REPO `index.html:92-96`. `https://www.indiamart.com/stationerypoint-vyttila/` returns **HTTP 404** (browser UA, GET and HEAD). The Justdial URL has no listing ID: GET redirects to `justdial.com/Ernakulam/search?q=...&stype=company_list` (a search page) and HEAD returns 503. Instagram returns 200. | Replace both with the real listing URLs copied from the browser address bar while viewing the listing (the Justdial URL ends in `_BZDET`). Drop any listing that can't be found. |
| 4 | C10 | med | Off-site mentions contradict the site on phone and website, and AI engines read these directories. | REPO `LOG.md:610` (owner's own 6 Dec check): Justdial shows phone 08296207692 (site: +91 88488 38132), website stationerypoint.mini.store (old), and category "Battery Dealers". IndiaMART shows the address only as "Kochi, Ernakulam, Kerala". | In the Justdial listing (claimed), set the phone to +91 88488 38132 or list both numbers if both are real, set the website to https://stationerypoint.in, and remove "Battery Dealers". Fill in the full IndiaMART address. Genuine edits only, no planted mentions. |
| 5 | C4 | med | The site answers "Do you deliver?" in two different ways, so an AI answer could quote either. | LIVE homepage (REPO `tools/prerender-landing.mjs:286`, text from `src/data/collections.json:156`): "Volume pricing below MRP, GST invoices, delivered across Kochi." LIVE `/stationery-shop-petta`: "Delivery is for corporate orders only (T&C apply). Home and school orders are collected from the shop." `/stationery-shop-vyttila-nh-bypass`: "Yes, for corporate orders (T&C apply)." | Make the homepage line say the same thing as the area pages, e.g. "delivered across Kochi for corporate orders". Check the exact rule with Sam first. |
| 6 | C3 | low | The homepage lead paragraph is slogan copy. It doesn't directly answer what the shop sells, where it is or when it is open; those facts sit far down in "Visit the shop". "Below MRP" appears twice in three sentences. | LIVE homepage / REPO `tools/prerender-landing.mjs:284`: "Below MRP every day. Notebooks to backpacks, sorted in one trip. Every item priced below MRP, every time." | Rewrite the lead as one plain sentence for people, e.g. what it sells (school, office, art, craft, party, return gifts), where (Janatha Junction, Vyttila, opposite Metro Pillar No. 837) and hours (Mon-Sat 9:30-8). No prices. C5 applies: this is a better human intro, not a rewrite "for AI". |
| 7 | C3 | low | On every area page, the first H2 is followed only by a 3-6 item link list, with no sentence. The "2027 diaries" section on the homepage opens with a question and leaves out the lead time that area pages state ("about 10 days"). | REPO `tools/prerender-landing.mjs:136` (area template: `<h2>${tilesHeading}</h2><ul>...`) and `:287`. LIVE `/stationery-shop-kadavanthra`: "Office and school orders from Kadavanthra" followed by Copier Paper / Pens / Notebooks / 2027 Diaries links only. | Optional. Give each `tilesHeading` one factual sentence from that area's data. On the homepage diaries line, state the minimum of 100 and "about 10 days". |
| 8 | E3 | med | No fixed buyer-prompt set or citation log exists, so there is no baseline for AI visibility. | REPO: no prompt/citation log under `research/` (a grep for chatgpt/perplexity in research `*.md` only finds image-prompt files and LEDGER.md). This audit could not run the 5 buyer searches either (see "Could not check"). | Create `research/seo-learning/ai-prompts.md` with 20-30 fixed buyer prompts (the 5 in this brief plus area and product variants). Run them monthly in ChatGPT, Perplexity, Gemini and Copilot, and log who gets cited. |
| 9 | D2 | low | The live llms.txt is behind the repo. The repo copy adds the 8 new area pages. Its summary line leaves out party products, which the homepage lists. Nothing in it contradicts the site. | LIVE `/llms.txt` 200, 3338 bytes. `diff` against REPO `public/llms.txt` shows lines 29-36 (Thevara to Janatha Road) only in the repo. REPO `public/llms.txt:3` lists school, office, art, corporate diaries but not party products. LIVE homepage meta description: "party products and return gifts". The REPO /christmas page isn't listed either. | Deploying sends the 8 lines live; ship them only if those pages ship. Optionally add "party products" to line 3 and a /christmas line. Keep it as cheap insurance for non-Google engines, never as a ranking claim (D2). |

## Checked and fine

- **D7 robots.txt (LIVE = REPO).** `https://stationerypoint.in/robots.txt` returns 200 text/plain and is identical to `public/robots.txt:1-5`: `User-agent: *` / `Allow: /` / `Disallow: /admin/` / Sitemap. No AI crawler is named, so all of them are allowed, each for what it governs:
  - OAI-SearchBot: ChatGPT Search citations.
  - GPTBot: OpenAI training only.
  - ChatGPT-User: user-triggered fetches.
  - Claude-SearchBot: Claude search.
  - ClaudeBot: Anthropic training.
  - PerplexityBot: Perplexity.
  - Bingbot: Bing and Copilot.
  - Googlebot: Search and AI Overviews.
  - Google-Extended: Gemini training and grounding only, not Search or AIO.
  - CCBot: Common Crawl.

  Cloudflare is not injecting a managed robots.txt.
- **D7 edge.** Requests sent with the user-agent strings of OAI-SearchBot, GPTBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, bingbot, Googlebot and CCBot all got **200** on `/`, `/robots.txt` and `/stationery-shop-kadavanthra`, at the same byte sizes as a browser. No user-agent-based block.
- **D1/D7 raw HTML.** The homepage and 3 area pages (Kadavanthra, Vyttila NH Bypass, Petta) carry their full text, FAQs, NAP and hours in the raw HTML `<main>`. Crawlers that don't run JS still see the content.
- **D2 llms.txt.** Present (LIVE 200 text/plain) and well formed (H1, summary blockquote, H2 link lists). I spot-checked its claims against the live pages and found no contradiction: below MRP, diaries from 100, free parking (NH Bypass page), Metro Pillar No. 837 (Petta page), WhatsApp +91 88488 38132. `LOG.md:601` presents it as "for AI discovery", not as a ranking factor.
- **C3/C4 area pages.** FAQ answers open with a direct "Yes." or a fact, and they cover the likely follow-ups: GST bill, minimums, delivery, hours, parking, where from the metro. Seen on LIVE Kadavanthra, NH Bypass and Petta.
- **C5.** I found no AI-chunked or keyword-stuffed passages in the sampled pages. Copy is at natural length.
- **C9.** A list tool exists: "Send your whole list at once" plus the My List basket (`src/components/EnquiryBasket.jsx`). That is the site's interactive asset, so nothing more is needed now.
- **E2.** Search Console has been verified on the domain property since Oct (`LOG.md:519-527`), and there is a 28-day baseline that includes the branded query "stationery point" (`LOG.md:566`).
- **E4.** `LOG.md` is a dated change log, e.g. `:605` "2026-12-06 - 11 more area pages" and `:613` the Christmas entry. A 30/60-day readout of the 6 Dec pages is due around 5 Jan and 4 Feb 2027.
- **C1 (owner data, not re-verified).** `LOG.md:566`: home averaged position 6, and "stationery shop near me" sat at 4.7, as of 22 Oct. Home is already near the top 10 that AI Overviews draw from.

## Could not check

- **The 5 buyer searches** ("stationery shop Vyttila", "art supplies Kochi", "corporate diaries Kochi 2027", "return gifts shop Kochi", "stationery shop near Kadavanthra"). WebSearch was not available in this session. Fallbacks failed: Bing via WebFetch returned unrelated junk pages (MakeMyTrip and Outlook results, even for `site:stationerypoint.in`), which is a bot response. DuckDuckGo served a CAPTCHA and Brave returned 429. I have not reported who appears for these searches. Run them by hand in a logged-out browser, or with WebSearch, and log them as the start of E3.
- **Bing Webmaster / IndexNow** set up through DNS or a GSC import, which can't be seen from HTML. Needs a Bing Webmaster login.
- **Cloudflare AI Crawl Control / "Block AI bots"** checks real bot IPs, so spoofed user agents can't prove that real bots get through. Needs the Cloudflare dashboard (Security > Bots / AI Crawl Control).
- **Whether Cloudflare Web Analytics is already on** with manual injection disabled. Needs the Cloudflare dashboard.
- **Current Search Console figures** (E2) and the Business Profile's AI and Maps presence. Need logins.
- **Live AI citations** in ChatGPT, Perplexity, Gemini and Copilot (E3). Need manual runs.

## Passed to other areas (outside my ids)

- D1/technical: every unknown path returns **200 with the homepage HTML** (soft 404) because of `public/_redirects:7` `/* /index.html 200`. Seen live on `/llms-full.txt`, `/BingSiteAuth.xml` and `/stationery-shop-thevara` (not deployed yet; title = the homepage title).
- D5: LIVE homepage JSON-LD has `aggregateRating` 4.8 / 150 (`index.html`). This is the technical/schema agent's call.
