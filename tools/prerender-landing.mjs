#!/usr/bin/env node
/*
 * POST-BUILD: write a real HTML file for each local landing page.
 *
 * Why: the site is a single-page app with a catch-all redirect, so every new URL would
 * otherwise serve the same empty index.html. Google can run JavaScript, but a per-URL file
 * with its own title, description, canonical, structured data and readable content is the
 * dependable way to get a page indexed for its own search. Cloudflare Pages serves a real
 * file before it applies the redirect, so dist/<slug>.html wins.
 *
 * The content comes from src/data/landingPages.js (same source the React page uses) and the
 * product names from the real catalogue JSON. React replaces the static markup when it mounts.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { landingPages, selectProducts, NAP, SITE_URL } = await import(
  pathToFileURL(join(root, 'src', 'data', 'landingPages.js')).href
);

if (!existsSync(join(dist, 'index.html'))) {
  console.error('prerender-landing: dist/index.html not found. Run vite build first.');
  process.exit(1);
}
let rawShell = readFileSync(join(dist, 'index.html'), 'utf8');
const shell = rawShell.replace(/<div id="root">[\s\S]*?<\/div>/, '<div id="root"></div>');

const categories = JSON.parse(readFileSync(join(root, 'src', 'data', 'categories.json'), 'utf8')).items;
const catTitle = new Map(categories.map((c) => [c.id, c.title]));
const dataDir = join(root, 'src', 'data', 'products');
const products = readdirSync(dataDir)
  .filter((f) => f.endsWith('.json'))
  .map((f) => JSON.parse(readFileSync(join(dataDir, f), 'utf8')))
  .filter((p) => !p.placeholder)
  .map((p) => ({ ...p, categoryLabel: catTitle.get(p.category) ?? '' }))
  .sort((a, b) => (a.id ?? 9999) - (b.id ?? 9999));

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function bodyHtml(page) {
  const picks = selectProducts(products, page.products);
  const others = page.related.map((s) => landingPages.find((p) => p.slug === s)).filter(Boolean);
  return `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <p><a href="/">Home</a> / ${esc(page.navLabel)}</p>
  <h1>${esc(page.h1)}</h1>
  <p>${esc(page.lead)}</p>
  ${page.sections
    .map((s) => `<section><h2>${esc(s.h2)}</h2>${s.body.map((b) => `<p>${esc(b)}</p>`).join('')}</section>`)
    .join('\n  ')}
  ${picks.length ? `<section><h2>From the catalogue</h2><ul>${picks.map((p) => `<li>${esc(p.name)}</li>`).join('')}</ul><p><a href="${esc(page.catalogLink.to)}">${esc(page.catalogLink.label)}</a></p></section>` : `<p><a href="${esc(page.catalogLink.to)}">${esc(page.catalogLink.label)}</a></p>`}
  <section><h2>Common questions</h2>${page.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>
  <section><h2>Visit the shop</h2>
    <p>${esc(NAP.name)}<br>${esc(NAP.address)}<br>${esc(NAP.landmark)}</p>
    <p>${esc(NAP.hours)}</p>
    <p>Phone: <a href="tel:${esc(NAP.phoneTel)}">${esc(NAP.phoneDisplay)}</a></p>
  </section>
  <p>${others.map((o) => `<a href="/${o.slug}">${esc(o.navLabel)}</a>`).join(' · ')} · <a href="/catalog">Full catalogue</a></p>
</main>`;
}

function jsonLd(page) {
  const url = `${SITE_URL}/${page.slug}`;
  return JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${url}#page`,
          url,
          name: page.title,
          description: page.description,
          isPartOf: { '@type': 'WebSite', url: `${SITE_URL}/`, name: NAP.name },
          about: { '@id': `${SITE_URL}/#store` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: page.navLabel, item: url },
          ],
        },
      ],
    },
    null,
    2
  );
}

let written = 0;
for (const page of landingPages) {
  const url = `${SITE_URL}/${page.slug}`;
  let html = shell;
  const swap = (re, to) => {
    if (!re.test(html)) throw new Error(`prerender-landing: pattern not found for ${page.slug}: ${re}`);
    html = html.replace(re, () => to);
  };
  swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`);
  swap(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}" />`);
  swap(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  swap(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  swap(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  swap(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(page.title)}" />`);
  swap(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(page.description)}" />`);
  swap(/<div id="root"><\/div>/, `<div id="root">${bodyHtml(page)}</div>`);
  // Page-specific structured data goes next to the shop's own Store block.
  swap(/<\/head>/, `<script type="application/ld+json">\n${jsonLd(page)}\n</script>\n</head>`);

  // <slug>.html, not <slug>/index.html: Pages serves /<slug> from it with a 200. A folder
  // index makes /<slug> 308 to /<slug>/, so the canonical and sitemap URL would be a redirect.
  writeFileSync(join(dist, `${page.slug}.html`), html);
  written += 1;
}
console.log(`prerender-landing: wrote ${written} landing pages to dist/`);
// Area pages (src/data/areaPages.js): same head treatment, static body from the same data.
const collFile = JSON.parse(readFileSync(join(root, 'src', 'data', 'collections.json'), 'utf8'));
const collById = new Map([...collFile.collections, ...(collFile.extra || [])].map((c) => [c.id, c]));
const { areaPages, directionsUrl } = await import(pathToFileURL(join(root, 'src', 'data', 'areaPages.js')).href);
const { areaDirections } = await import(pathToFileURL(join(root, 'src', 'data', 'areaLocal.js')).href);
const { areaGroups } = await import(pathToFileURL(join(root, 'src', 'data', 'areaGroups.js')).href);
for (const page of areaPages) {
  const url = `${SITE_URL}/${page.slug}`;
  const directions = Object.entries(areaDirections[page.slug]);
  const guide = page.localGuide;
  let html = shell;
  const swap = (re, to) => {
    if (!re.test(html)) throw new Error(`prerender-landing: pattern not found for ${page.slug}: ${re}`);
    html = html.replace(re, () => to);
  };
  const body = `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <p><a href="/">Home</a> / <a href="/areas-we-serve">Areas we serve</a> / ${esc(page.navLabel)}</p>
  <h1>${esc(page.h1)}</h1>
  <p>${esc(page.lead)}</p>
  <section><h2>${esc(page.localHeading || `Directions from ${page.area}`)}</h2><dl>${directions.map(([mode, instruction]) => `<dt>${esc(mode)}</dt><dd>${esc(instruction)}</dd>`).join('')}</dl><p><a href="${esc(directionsUrl(page.directionsFrom))}">Open directions in Google Maps</a></p></section>
  ${guide ? `<section aria-labelledby="local-guide">
    <h2 id="local-guide">${esc(guide.heading)}</h2>
    <ul>${guide.items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>
    ${guide.source ? `<p><a href="${esc(guide.source.href)}">${esc(guide.source.label)}</a></p>` : ''}
  </section>` : ''}
  <section><h2>${esc(page.tilesHeading)}</h2><ul>${page.collections.map((id) => collById.get(id)).filter(Boolean).map((c) => `<li><a href="${esc(c.to)}">${esc(c.title)}</a></li>`).join('')}</ul></section>
  <section><h2>Common questions</h2>${page.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>
  <section><h2>Visit the shop</h2>
    <p>${esc(NAP.name)}<br>${esc(NAP.address)}<br>${esc(NAP.landmark)}</p>
    <p>${esc(NAP.hours)}</p>
    <p>Phone: <a href="tel:${esc(NAP.phoneTel)}">${esc(NAP.phoneDisplay)}</a></p>
  </section>
</main>`;
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', '@id': `${url}#page`, url, name: page.title, description: page.description,
        isPartOf: { '@type': 'WebSite', url: `${SITE_URL}/`, name: NAP.name }, about: { '@id': `${SITE_URL}/#store` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Areas we serve', item: `${SITE_URL}/areas-we-serve` },
        { '@type': 'ListItem', position: 3, name: page.navLabel, item: url } ] },
      { '@type': 'FAQPage', mainEntity: page.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
  }, null, 2);
  swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`);
  swap(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}" />`);
  swap(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  swap(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  swap(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  swap(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(page.title)}" />`);
  swap(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(page.description)}" />`);
  swap(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  swap(/<\/head>/, `<script type="application/ld+json">\n${ld}\n</script>\n</head>`);
  writeFileSync(join(dist, `${page.slug}.html`), html);
}
console.log(`prerender-landing: wrote ${areaPages.length} area pages to dist/`);


// The app's other routes get their own shell too. Without one, /catalog, /about and /contact
// serve index.html with the homepage canonical, and Google folds them into the homepage.
// Christmas 2026 page (remove after the season).
const { christmasPage, christmasGroups } = await import(pathToFileURL(join(root, 'src', 'data', 'christmas.js')).href);

const christmasImages = new Set(christmasGroups.map((group) => group.tile));
for (const { image } of products) {
  if (!image?.startsWith('/christmas-2026/')) continue;
  christmasImages.add(image);
  christmasImages.add(image.replace(/\.webp$/, '-480.webp'));
  christmasImages.add(image.replace(/\.webp$/, '-800.webp'));
}
const christmasCategoryImage = categories.find((category) => category.id === 'christmas')?.image;
if (christmasCategoryImage) {
  christmasImages.add(christmasCategoryImage);
  christmasImages.add(christmasCategoryImage.replace(/\.webp$/, '-600.webp'));
}
for (const { image, imageMobile, _season } of collFile.hero) {
  if (_season && image?.startsWith('/hero/hero-xmas-')) {
    christmasImages.add(image);
    if (imageMobile) christmasImages.add(imageMobile);
  }
}
const missingChristmasImages = [...christmasImages].filter((image) => !existsSync(join(dist, image)));
if (missingChristmasImages.length) {
  throw new Error(`Missing Christmas images in dist:\n${missingChristmasImages.join('\n')}`);
}

const routes = [
  { path: 'christmas', title: christmasPage.title, description: christmasPage.description },
  { path: 'areas-we-serve', title: 'Areas We Serve in Kochi | Stationery Point, Vyttila', description: 'Stationery Point at Janatha Junction, Vyttila: how to reach the shop from 22 parts of Kochi, by S.A. Road, the NH 66 bypass or the metro.' },
  {
    path: 'catalog',
    title: 'Stationery Catalogue | Stationery Point, Vyttila, Kochi',
    description: 'Browse notebooks, pens, art and craft supplies, office and school stationery at Stationery Point, Vyttila, Kochi. Priced below MRP. Enquire on WhatsApp.',
  },
  {
    path: 'about',
    title: 'About Stationery Point | Stationery Shop in Vyttila, Kochi',
    description: 'Stationery Point is a stationery, art and craft shop at Katti Tower, Janatha Junction, Vyttila, Kochi, selling below MRP to shoppers, schools and offices.',
  },
  {
    path: 'contact',
    title: 'Contact and Directions | Stationery Point, Vyttila, Kochi',
    description: 'Visit Stationery Point at Ground Floor, Katti Tower, Jr Janatha Rd, Vyttila, Kochi, or message us on WhatsApp for prices and bulk orders.',
  },
  { path: 'privacy', title: 'Privacy Policy | Stationery Point', description: 'How Stationery Point handles the details you send through this website.' },
  { path: 'terms', title: 'Terms of Use | Stationery Point, Vyttila', description: 'Terms of use for the Stationery Point website: enquiries, prices and stock, and delivery.' },
];
const xmasBody = () => {
  const xp = products.filter((p) => p.category === 'christmas');
  const groups = christmasGroups
    .map((g) => ({ g, items: xp.filter((p) => p.group === g.id) }))
    .filter((x) => x.items.length);
  return `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <h1>${esc(christmasPage.h1)}</h1>
  <p>${esc(christmasPage.lead)}</p>
  ${groups.map(({ g, items }) => `<section><h2>${esc(g.title)}</h2><ul>${items.map((p) => `<li>${esc(p.name)}</li>`).join('')}</ul></section>`).join('\n  ')}
  <section><h2>Visit the shop</h2><p>${esc(NAP.name)}<br>${esc(NAP.address)}<br>${esc(NAP.landmark)}</p><p>${esc(NAP.hours)}</p></section>
  <p><a href="/">Home</a> · <a href="/catalog">Catalogue</a> · <a href="/contact">Contact</a></p>
</main>`;
};
const areaBySlugP = Object.fromEntries(areaPages.map((p) => [p.slug, p]));
const routeBodies = {
  christmas: xmasBody(),
  'areas-we-serve': `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <p><a href="/">Home</a> / Areas we serve</p>
  <h1>Areas we serve around Kochi</h1>
  <p>Stationery Point is at Janatha Junction, Vyttila. Select your area for directions to the shop.</p>
  ${areaGroups.map((g) => `<section><h2>${esc(g.title)}</h2><p>${esc(g.note)}</p><ul>${g.slugs.map((sl) => areaBySlugP[sl]).filter(Boolean).map((p) => `<li><a href="/${p.slug}">${esc(p.navLabel)}</a></li>`).join('')}</ul></section>`).join('\n  ')}
  <section><h2>Visit the shop</h2><p>${esc(NAP.name)}<br>${esc(NAP.address)}<br>${esc(NAP.landmark)}</p><p>${esc(NAP.hours)}</p></section>
</main>`,
  catalog: `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <h1>Stationery Catalogue</h1>
  <p>Browse notebooks, pens, art and craft supplies, office and school stationery at Stationery Point, Vyttila, Kochi. Priced below MRP.</p>
  <section><h2>Categories</h2><ul>${categories.map((c) => `<li><a href="/catalog?category=${esc(c.id)}">${esc(c.title)}</a></li>`).join('')}</ul></section>
  <p><a href="/">Home</a> · <a href="/about">About</a> · <a href="/contact">Contact</a></p>
</main>`,
  about: `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <h1>About Stationery Point</h1>
  <p>Stationery Point is a stationery, art and craft shop at Katti Tower, Janatha Junction, Vyttila, Kochi, selling below MRP to shoppers, schools and offices.</p>
  <section><h2>Visit the shop</h2>
    <p>${esc(NAP.name)}<br>${esc(NAP.address)}<br>${esc(NAP.landmark)}</p>
    <p>${esc(NAP.hours)}</p>
    <p>Phone: <a href="tel:${esc(NAP.phoneTel)}">${esc(NAP.phoneDisplay)}</a></p>
  </section>
  <p><a href="/">Home</a> · <a href="/catalog">Catalogue</a> · <a href="/contact">Contact</a></p>
</main>`,
  contact: `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <h1>Contact and Directions</h1>
  <p>Visit Stationery Point at Ground Floor, Katti Tower, Jr Janatha Rd, Vyttila, Kochi, or message us on WhatsApp for prices and bulk orders.</p>
  <section><h2>Visit the shop</h2>
    <p>${esc(NAP.name)}<br>${esc(NAP.address)}<br>${esc(NAP.landmark)}</p>
    <p>${esc(NAP.hours)}</p>
    <p>Phone: <a href="tel:${esc(NAP.phoneTel)}">${esc(NAP.phoneDisplay)}</a></p>
  </section>
  <p><a href="/">Home</a> · <a href="/catalog">Catalogue</a> · <a href="/about">About</a></p>
</main>`,
  privacy: `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <h1>Privacy Policy</h1>
  <p>How Stationery Point handles the details you send through this website.</p>
  <p><a href="/">Home</a></p>
</main>`,
  terms: `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <h1>Terms of Use</h1>
  <p>Terms of use for the Stationery Point website: enquiries, prices and stock, and delivery.</p>
  <p><a href="/">Home</a></p>
</main>`,
};

for (const r of routes) {
  const url = `${SITE_URL}/${r.path}`;
  let html = shell;
  const swap = (re, to) => {
    if (!re.test(html)) throw new Error(`prerender-landing: pattern not found for ${r.path}: ${re}`);
    html = html.replace(re, () => to);
  };
  swap(/<title>[\s\S]*?<\/title>/, `<title>${esc(r.title)}</title>`);
  swap(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(r.description)}" />`);
  swap(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  swap(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(r.title)}" />`);
  swap(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(r.description)}" />`);
  swap(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(r.title)}" />`);
  swap(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(r.description)}" />`);
  if (routeBodies[r.path]) {
    swap(/<div id="root"><\/div>/, `<div id="root">${routeBodies[r.path]}</div>`);
  }
  writeFileSync(join(dist, `${r.path}.html`), html);
}
console.log(`prerender-landing: wrote ${routes.length} route shells to dist/`);

// Homepage (6 Nov 2026): its server HTML was an empty shell, so for a search on the shop's
// own name Google found more readable text on the area and wholesale pages than on the home
// page. Same treatment as the landing pages: real text from the homepage itself in #root,
// which React replaces on mount. Head tags stay as they are in index.html.
{
  const cats = categories;
  const links = [...landingPages.map((p) => `<a href="/${p.slug}">${esc(p.navLabel)}</a>`), '<a href="/areas-we-serve">Areas we serve</a>'].join(' · ');
  const body = `
<main id="main-content" class="static-page" style="max-width:960px;margin:0 auto;padding:24px 16px;font-family:Poppins,system-ui,sans-serif;color:#1c1a3a">
  <h1>Stationery Point, stationery and art supplies shop in Vyttila, Kochi</h1>
  <p>Below MRP every day. Notebooks to backpacks, sorted in one trip. Every item priced below MRP, every time.</p>
  <section><h2>The art supplies Kochi's students ask for, below MRP.</h2><p>Camlin, Faber-Castell and more, always in stock.</p></section>
  <section><h2>Bulk orders. GST invoice. No minimum.</h2><p>Volume pricing below MRP, GST invoices, and delivery for corporate orders.</p></section>
  <section><h2>2027 diaries</h2><p>Buying for your company? Order 100 or more with your company name on the cover.</p></section>
  <section><h2>Shop by category</h2><ul>${cats.map((c) => `<li><a href="/catalog?category=${esc(c.id)}">${esc(c.title)}</a></li>`).join('')}</ul><p><a href="/catalog">Full catalogue</a></p></section>
  <section><h2>Send your whole list at once</h2><p>Paste your supply list and we'll come back with prices and availability on WhatsApp. Volume pricing and GST invoices for bulk orders.</p></section>
  <section><h2>What Kochi says about us</h2><p>4.8 from 150+ Google reviews</p></section>
  <section><h2>Visit the shop</h2>
    <p>${esc(NAP.name)}<br>${esc(NAP.address)}<br>${esc(NAP.landmark)}</p>
    <p>${esc(NAP.hours)}</p>
    <p>Phone: <a href="tel:${esc(NAP.phoneTel)}">${esc(NAP.phoneDisplay)}</a></p>
  </section>
  <p>${links} · <a href="/about">About</a> · <a href="/contact">Contact</a></p>
</main>`;
  const home = readFileSync(join(dist, 'index.html'), 'utf8');
  writeFileSync(join(dist, 'index.html'), home.replace(/<div id="root">[\s\S]*?<\/div>/, () => `<div id="root">${body}</div>`));
  console.log('prerender-landing: wrote homepage content to dist/index.html');
}
