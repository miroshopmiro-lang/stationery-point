#!/usr/bin/env node
/*
 * Tests the tracking in a real browser, against a real build, with the site's own CSP applied.
 *
 * Needs three builds, each `npm run build` then a rename (Git Bash):
 *   VITE_TRACKING_ANY_HOST=1 npm run build && mv dist dist-test
 *   npm run build && mv dist dist-live      # exactly the go-live setup
 *   VITE_GA4_ID= npm run build                                       # no ID
 *   node tools/test-tracking.mjs
 *
 * Use the real ID, not a made-up one: the settings of the Google tag itself (tagmanager.google.com,
 * GTM-MNHJFT5P) change what is sent, and a made-up ID does not have them.
 *
 * Google's real gtag.js is loaded, but every measurement request is caught here and answered
 * locally, so nothing reaches Google and the payloads we read are exactly what would be sent.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const SHOTS = process.env.SHOTS || '';
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json' };

function serve(dir) {
  const csp = readFileSync(join(dir, '_headers'), 'utf8').match(/^\/\*\r?\n(?:  .*\r?\n)*?  Content-Security-Policy: (.*)/m)[1].trim();
  const server = createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const tries = [path, `${path}.html`, '/index.html'].map((p) => join(dir, p));
    for (const f of tries) {
      if (!(await stat(f).catch(() => null))?.isFile()) continue;
      res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream', 'Content-Security-Policy': csp, 'Referrer-Policy': 'strict-origin-when-cross-origin' });
      return res.end(await readFile(f));
    }
    res.writeHead(404).end();
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok({ server, base: `http://localhost:${server.address().port}`, csp })));
}

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : `\n      ${detail}`}`);
};

const VIEWS = {
  desktop: { viewport: { width: 1440, height: 900 } },
  phone: { viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};

async function open(browser, view, site) {
  const ctx = await browser.newContext(VIEWS[view]);
  const hits = []; const google = []; const problems = [];
  await ctx.route(/google-analytics\.com|analytics\.google\.com|\/g\/collect/, (r) => {
    const q = r.request(); const u = new URL(q.url());
    const lines = (q.postData() || '').split('\n').filter(Boolean);
    (lines.length ? lines : ['']).forEach((l) => {
      const all = Object.fromEntries([...u.searchParams, ...new URLSearchParams(l)]);
      hits.push({ ...all, raw: decodeURIComponent(`${q.url()} ${l}`) });
    });
    return r.fulfill({ status: 204 });
  });
  await ctx.route(/wa\.me|whatsapp\.com|maps\.google\.com|google\.com\/maps|instagram\.com|kochimetro/, (r) => r.fulfill({ status: 200, contentType: 'text/html', body: 'stub' }));
  // Sanity only answers known origins, and the test port is random: same data, header added.
  await ctx.route(/api(cdn)?\.sanity\.io/, async (r) => {
    try {
      const res = await r.fetch({ headers: { ...r.request().headers(), origin: 'http://localhost:5173' } });
      await r.fulfill({ response: res, headers: { ...res.headers(), 'access-control-allow-origin': '*' } });
    } catch { await r.abort().catch(() => {}); }
  });
  ctx.on('request', (q) => { if (/googletagmanager|google-analytics/.test(q.url())) google.push(q.url()); });
  const page = await ctx.newPage();
  const watch = (p) => {
    p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) problems.push(`${m.type()}: ${m.text()}`); });
    p.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  };
  watch(page);
  ctx.on('page', (p) => { if (p !== page) p.close().catch(() => {}); });
  // tel: links would open a dialler prompt; count the tap, skip the navigation.
  await page.addInitScript(() => addEventListener('click', (e) => { if (e.target.closest?.('a[href^="tel:"]')) e.preventDefault(); }));
  const go = (path) => page.goto(site.base + path, { waitUntil: 'load' });
  const wait = (ms) => page.waitForTimeout(ms);
  return { ctx, page, hits, google, problems, go, wait };
}

const ga = (h) => Object.fromEntries(Object.entries(h).filter(([k]) => /^epn?\./.test(k)).map(([k, v]) => [k.replace(/^epn?\./, ''), v]));
const line = (h) => {
  const p = ga(h);
  return [h.en, h.en === 'page_view' ? new URL(h.dl).pathname + new URL(h.dl).search : p.placement, p.intent, p.category_id, p.product_id && 'product', p.list_items, p.results, p.link_domain].filter(Boolean).join(' ');
};
const SECRETS = ['Test Person', '9999', 'secret@', 'my private message', 'crayon', 'zzqx', 'text=', 'q='];

async function journey(browser, view, site, choice) {
  const label = `${view}, ${choice}`;
  const t = await open(browser, view, site);
  const { page, hits, go, wait } = t;
  const tap = async (sel) => { const l = page.locator(sel).locator('visible=true').first(); await l.scrollIntoViewIfNeeded(); await l.click(); await wait(250); };
  // The hero rotates; a plain DOM click on whichever slide is up is enough there.
  await go('/?utm_source=google&utm_medium=organic&utm_campaign=gbp_profile&utm_term=Test%20Person&phone=9999');
  const notice = page.locator('[aria-label="Cookie notice"]');
  await notice.waitFor();
  await wait(600);
  if (SHOTS) await page.screenshot({ path: join(SHOTS, `notice-${view}-${choice}.png`) });
  if (choice === 'accept') {
    const cover = await page.evaluate(() => {
      const n = document.querySelector('[aria-label="Cookie notice"]').getBoundingClientRect();
      const w = document.querySelector('[data-track-place="floating_button"]').getBoundingClientRect();
      return !(n.bottom <= w.top || n.top >= w.bottom || n.right <= w.left || n.left >= w.right);
    });
    check(`${label}: notice does not cover the WhatsApp button`, !cover);
  }
  check(`${label}: nothing loaded before a choice`, t.google.length === 0 && (await t.ctx.cookies()).length === 0, t.google.join());
  await tap('[data-track-place="header"] a[href*="wa.me"]'); // before consent: must not be counted later
  await page.getByRole('button', { name: choice === 'accept' ? 'Accept' : 'Decline', exact: true }).click();
  await wait(1500);
  check(`${label}: notice gone after choosing`, (await notice.count()) === 0);

  const want = ['page_view /?utm_source=google&utm_medium=organic&utm_campaign=gbp_profile'];
  await tap('[data-track-place="header"] a[href*="wa.me"]'); want.push('whatsapp_click header general');
  await page.locator('[data-track-place="header"] a[href*="maps.google"]').locator('visible=true').first().click(); await wait(250); want.push('directions_click header');
  await tap('[data-track-place="send_list_section"] button:has-text("Paste a supply list")').catch(() => {});
  await page.locator('[data-track-place="send_list_section"] textarea').fill('crayon box x2\nzzqx thing');
  await tap('[data-track-place="send_list_section"] a:has-text("Send full list")'); want.push('whatsapp_click send_list_section typed_list 2');
  await tap('[data-track-place="visit_shop"] a[href*="maps.google"]'); want.push('directions_click visit_shop');
  await tap('[data-track-place="visit_shop"] a[href^="tel:"]'); want.push('call_click visit_shop');
  await tap('footer a[href*="instagram"]'); want.push('instagram_click footer');

  // Header search: hands over to the catalogue without a page load.
  const search = page.locator('header input[type=search]').locator('visible=true').first();
  await search.fill('zzqxzzqx'); await search.press('Enter');
  await wait(1700); want.push('page_view /catalog', 'catalog_search none');
  await tap('[data-track-place="empty_result"]'); want.push('whatsapp_click empty_result item_question');
  await page.locator('#catalog-search').fill('');
  await wait(300);
  await page.locator('#catalog-search').pressSequentially('crayon', { delay: 60 });
  await wait(1700); want.push('catalog_search found');
  await page.locator('#catalog-search').fill('');
  await tap('a[href="/catalog?category=art-supplies"]'); want.push('view_category art-supplies');
  const card = '[data-track-place="product_card"]';
  await tap(`${card} button[aria-label^="Add "]`); want.push('add_to_list product_card product');
  await tap(`${card} button[aria-label^="Increase"]`); // quantity only: not another add
  await tap(`${card} a[href*="wa.me"]`); want.push('whatsapp_click product_card product product');
  await page.getByRole('button', { name: /Open enquiry list/ }).click(); await wait(500);
  await page.locator('[data-track-place="my_list"] a[href*="wa.me"]').dblclick(); await wait(300); // double tap = one
  want.push('whatsapp_click my_list saved_list 1');
  await page.getByRole('button', { name: 'Close enquiry list' }).click(); await wait(400);

  const menu = async (name) => {
    await page.getByRole('button', { name: 'Menu' }).locator('visible=true').first().click();
    await page.locator('#main-menu').getByRole('link', { name, exact: true }).click(); await wait(400);
  };
  await tap('footer a[href="/areas-we-serve"]'); await wait(300); want.push('page_view /areas-we-serve');
  await tap('main a[href="/stationery-shop-maradu"]'); await wait(300); want.push('page_view /stationery-shop-maradu');
  await tap('[data-track-place="page_top"] a[href*="wa.me"]'); want.push('whatsapp_click page_top area_quote');
  await tap('[data-track-place="page_top"] a[href*="google.com/maps"]'); want.push('directions_click page_top');
  await page.goBack(); await wait(400); want.push('page_view /areas-we-serve');
  await menu('Contact Store'); want.push('page_view /contact');
  await page.locator('#c-name').fill('Test Person'); await page.locator('#c-phone').fill('9999999999');
  await page.locator('#c-email').fill('secret@example.com');
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click(); await wait(300); // no message yet: blocked, not counted
  await page.locator('#c-message').fill('my private message');
  await page.getByRole('button', { name: 'Send on WhatsApp' }).click(); await wait(300); want.push('whatsapp_click contact_form contact_form');
  await tap('[data-track-place="contact_top"] a[href^="tel:"]'); want.push('call_click contact_top');
  await tap('[data-track-place="floating_button"]'); want.push('whatsapp_click floating_button general');
  await wait(6500); // Google sends in batches

  if (choice === 'decline') {
    check(`${label}: nothing sent, nothing loaded, no cookies`, !hits.length && !t.google.length && !(await t.ctx.cookies()).length, JSON.stringify(t.google));
    await page.reload(); await wait(800);
    check(`${label}: choice remembered after reload`, (await notice.count()) === 0);
  } else {
    const auto = hits.filter((h) => ['user_engagement', 'scroll', 'session_start', 'first_visit'].includes(h.en));
    const got = hits.filter((h) => !auto.includes(h)).map(line);
    check(`${label}: ${want.length} events, each once, in order, right data`, JSON.stringify(got) === JSON.stringify(want),
      want.map((w, i) => (w === got[i] ? '' : `want "${w}" got "${got[i]}"`)).filter(Boolean).slice(0, 6).join('\n      ') + `\n      got ${got.length}: ${got.join(' | ')}`);
    const leaks = hits.flatMap((h) => SECRETS.filter((s) => h.raw.includes(s)).map((s) => `${h.en}: ${s}`));
    check(`${label}: no names, numbers, messages, search words or link text sent`, leaks.length === 0, leaks.join(', '));
    check(`${label}: no advertising signals`, hits.every((h) => h.gcs === 'G101' && h.npa !== '0'), JSON.stringify(hits[0] && { gcs: hits[0].gcs, npa: hits[0].npa }));
    const cookies = (await t.ctx.cookies()).map((c) => c.name);
    check(`${label}: only the two Google Analytics cookies set`, cookies.length === 2 && cookies.every((c) => c.startsWith('_ga')), cookies.join());
    // Change of mind, from the footer.
    await tap('footer button:has-text("Cookie settings")');
    await page.getByRole('button', { name: 'Decline', exact: true }).click(); await wait(500);
    const before = hits.length;
    await tap('[data-track-place="header"] a[href*="wa.me"]'); await wait(6000);
    const after = hits.slice(before).filter((h) => h.en !== 'user_engagement');
    check(`${label}: after withdrawing, nothing more is sent and cookies are deleted`, after.length === 0 && (await t.ctx.cookies()).length === 0, `${after.map(line)} / ${(await t.ctx.cookies()).map((c) => c.name)}`);
    if (process.env.VERBOSE && view === 'phone') hits.forEach((h) => console.log('   ', line(h), JSON.stringify(ga(h)), h.dt, h.dr || ''));
  }
  const real = t.problems.filter((p) => !/frame|preload/i.test(p));
  check(`${label}: no console or CSP errors`, real.length === 0, [...new Set(real)].join('\n      '));
  await t.ctx.close();
}

// Google Analytics must be impossible to reach when no ID is set.
async function noId(browser, site) {
  const t = await open(browser, 'phone', site);
  await t.go('/privacy'); await t.wait(800);
  const text = await t.page.locator('main').innerText();
  check('no ID: no notice, no Google Analytics, no cookies', (await t.page.locator('[aria-label="Cookie notice"]').count()) === 0 && !t.google.length && !(await t.ctx.cookies()).length);
  check('no ID: privacy policy mentions Cloudflare counts, not Google Analytics', /Cloudflare Web Analytics/.test(text) && !/Google Analytics/.test(text));
  check('no ID: no console or CSP errors', t.problems.length === 0, t.problems.join('\n      '));
  await t.ctx.close();
}

// Coming back after Accept: the page counts once, the notice stays away, a team device is left out.
async function returning(browser, site) {
  const t = await open(browser, 'phone', site);
  await t.go('/catalog?category=stationery&q=');
  await t.page.getByRole('button', { name: 'Accept', exact: true }).click(); await t.wait(6500);
  const first = t.hits.splice(0).filter((h) => h.en !== 'user_engagement').map(line);
  await t.page.reload(); await t.wait(7000);
  const second = t.hits.splice(0).filter((h) => !['user_engagement', 'scroll'].includes(h.en)).map(line);
  const want = JSON.stringify(['page_view /catalog', 'view_category stationery']);
  check('returning visitor: first visit and reload each count the page once', JSON.stringify(first) === want && JSON.stringify(second) === want, `${first} / ${second}`);
  check('returning visitor: not asked again', (await t.page.locator('[aria-label="Cookie notice"]').count()) === 0);
  t.google.length = 0;
  await t.go('/?sp_team=1'); await t.wait(1500);
  await t.go('/about'); await t.wait(1500);
  check('team device (?sp_team=1): nothing loaded', t.google.length === 0, t.google.join());
  await t.ctx.close();
}

// The go-live build (ID set, nothing else): silent on localhost, working on the real address.
// The real address is answered from the local folder, so the live site is never touched.
async function liveHost(browser, dir) {
  const site = await serve(dir);
  const t = await open(browser, 'phone', site);
  await t.go('/'); await t.wait(1000);
  check('go-live build: silent on localhost and preview links', (await t.page.locator('[aria-label="Cookie notice"]').count()) === 0 && !t.google.length);
  const real = 'https://stationerypoint.in';
  await t.ctx.route(`${real}/**`, async (r) => {
    const res = await fetch(r.request().url().replace(real, site.base));
    const headers = Object.fromEntries(res.headers); delete headers['transfer-encoding'];
    await r.fulfill({ status: res.status, headers, body: Buffer.from(await res.arrayBuffer()) });
  });
  t.problems.length = 0;
  await t.page.goto(`${real}/contact?utm_source=instagram&utm_medium=social&utm_campaign=bio`);
  await t.page.getByRole('button', { name: 'Accept', exact: true }).click(); await t.wait(1500);
  await t.page.locator('[data-track-place="contact_top"] a[href*="wa.me"]').click(); await t.wait(6500);
  const got = t.hits.filter((h) => h.en !== 'user_engagement').map(line);
  check('go-live build on stationerypoint.in: page and WhatsApp tap counted once', JSON.stringify(got) === JSON.stringify(['page_view /contact?utm_source=instagram&utm_medium=social&utm_campaign=bio', 'whatsapp_click contact_top general']), got.join(' | '));
  const names = async () => (await t.ctx.cookies()).filter((c) => c.domain.includes('stationerypoint')).map((c) => c.name);
  const had = await names();
  await t.page.locator('footer button:has-text("Cookie settings")').click();
  await t.page.getByRole('button', { name: 'Decline', exact: true }).click(); await t.wait(800);
  check('go-live build on stationerypoint.in: cookies set, then deleted on Decline', had.length === 2 && (await names()).length === 0, `${had} / ${await names()}`);
  check('go-live build on stationerypoint.in: no console or CSP errors', t.problems.length === 0, t.problems.join('\n      '));
  await t.ctx.close(); site.server.close();
}

// The X never means yes: first visit = decline; reopened from the footer = keep the earlier choice.
async function closing(browser, site) {
  const t = await open(browser, 'phone', site);
  const notice = t.page.locator('[aria-label="Cookie notice"]');
  const close = t.page.getByRole('button', { name: 'Close cookie notice' });
  const saved = () => t.page.evaluate(() => Object.values(localStorage).join().match(/"choice":"(\w+)"/)?.[1]);
  const pad = () => t.page.evaluate(() => parseFloat(getComputedStyle(document.body).paddingBottom));
  await t.go('/'); await notice.waitFor(); await t.wait(400);
  const box = await notice.boundingBox();
  check('notice: full width, flush with the bottom, page makes room', box.x === 0 && Math.round(box.y + box.height) === 812 && Math.abs(await pad() - box.height) < 1.5, JSON.stringify([box, await pad()]));
  await close.click(); await t.wait(1500);
  check('X on a first visit: same as Decline', (await saved()) === 'denied' && t.google.length === 0 && !(await t.ctx.cookies()).length && (await notice.count()) === 0 && (await pad()) === 0);
  const settings = t.page.locator('footer button:has-text("Cookie settings")');
  await settings.click(); await t.page.getByRole('button', { name: 'Accept', exact: true }).click(); await t.wait(1500);
  await settings.click(); await close.click(); await t.wait(500);
  check('X after Accept: keeps Accept', (await saved()) === 'granted' && (await t.ctx.cookies()).length > 0 && (await notice.count()) === 0);
  await t.ctx.close();
}

// Every outside link on every page must say where it sits.
async function placements(browser, site) {
  const xml = readFileSync('public/sitemap.xml', 'utf8');
  const paths = [...xml.matchAll(/<loc>https?:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1] || '/').concat('/catalog?category=stationery');
  const t = await open(browser, 'desktop', site);
  t.ctx.removeAllListeners('page');
  const missing = []; const queue = [...new Set(paths)]; let links = 0; const total = queue.length;
  const worker = async () => {
    const p = await t.ctx.newPage();
    while (queue.length) {
      const path = queue.shift();
      await p.goto(site.base + path, { waitUntil: 'domcontentloaded' });
      await p.waitForSelector('footer');
      const r = await p.evaluate(() => [...document.querySelectorAll('a[href^="tel:"],a[href*="wa.me"],a[href*="google.com"],a[href*="instagram"]')]
        .map((a) => [a.closest('[data-track-place]')?.dataset.trackPlace, a.textContent.slice(0, 40)]));
      links += r.length;
      r.filter(([pl]) => !pl).forEach(([, tx]) => missing.push(`${path}: ${tx}`));
    }
  };
  await Promise.all([1, 2].map(worker));
  check(`placements: all ${links} contact links on ${total} pages are named`, missing.length === 0, missing.slice(0, 12).join('\n      '));
  await t.ctx.close();
}

for (const d of ['dist', 'dist-test', 'dist-live']) if (!existsSync(d)) { console.error(`${d} missing, see the top of this file`); process.exit(1); }
const [plain, withId] = await Promise.all([serve('dist'), serve('dist-test')]);
const browser = await chromium.launch();
// Two at a time: enough to be quick, light enough for an 8 GB laptop.
// Pass names to run part of it: node tools/test-tracking.mjs accept-phone links
const all = {
  'accept-desktop': () => journey(browser, 'desktop', withId, 'accept'),
  'accept-phone': () => journey(browser, 'phone', withId, 'accept'),
  'decline-desktop': () => journey(browser, 'desktop', withId, 'decline'),
  'decline-phone': () => journey(browser, 'phone', withId, 'decline'),
  'no-id': () => noId(browser, plain),
  returning: () => returning(browser, withId),
  closing: () => closing(browser, withId),
  'live-host': () => liveHost(browser, 'dist-live'),
  links: () => placements(browser, withId),
};
const picked = process.argv.slice(2);
const jobs = Object.keys(all).filter((k) => !picked.length || picked.includes(k));
const results = [];
await Promise.all([0, 1].map(async () => {
  while (jobs.length) results.push(...(await Promise.allSettled([all[jobs.shift()]()])));
}));
results.filter((r) => r.status === 'rejected').forEach((r) => check('scenario ran to the end', false, r.reason.message.slice(0, 900)));
await browser.close(); plain.server.close(); withId.server.close();
console.log(failed ? `\n${failed} FAILED` : '\nALL PASSED');
process.exit(failed ? 1 : 0);
