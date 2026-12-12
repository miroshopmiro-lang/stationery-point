// Site-wide season switch. 'christmas' turns on the Christmas theme (colours in src/index.css
// under html[data-season], copy in the components that import isXmas). Set to '' after 6 Jan 2027
// AND remove data-season from index.html.
export const SEASON = 'christmas';
export const isXmas = SEASON === 'christmas';

/*
 * CHRISTMAS 2026, seasonal layer. Remove after 6 Jan 2027 (see LOG.md 10 Dec 2026).
 *
 * Plain JS, no imports, so the React app and tools/prerender-landing.mjs read the same data.
 * Products themselves live in src/data/products/2NN-xmas-*.json (category "christmas",
 * `group` = one of the ids below), photographed by Sam on 8 Dec 2026.
 *
 * Structure copied from hobbycraft.co.uk's Christmas update (research/christmas-2026/
 * hobbycraft/FINDINGS.md): a Christmas item first in the nav, a "Made for Christmas" tile row
 * under the hero, and a Christmas page with chip links over the grid. Everyday stock framed
 * as gifts comes from dickblick.com's "Featured Gifts" and smiggle's "Top Gifts".
 *
 * TRUTH RULE: no discounts, no delivery promise, no "selling fast", and NO PRICES (Abhinand,
 * 10 Dec 2026): the site says "below MRP" and every card asks for the price on WhatsApp.
 */

export const CHRISTMAS_PATH = '/christmas';

// Christmas greens and red. Used only inside the Christmas components, the rest of the site
// keeps the brand palette (hobbycraft keeps its own chrome unchanged the same way).
export const XMAS = { green: '#0F4D3A', greenDeep: '#0B3B2D', red: '#B3202E', gold: '#C9A24A' };

export const christmasGroups = [
  { id: 'candles', title: 'Candles', tile: '/christmas-2026/xmas-94-800.webp' },
  { id: 'decorations', title: 'Decorations', tile: '/christmas-2026/xmas-37-800.webp' },
  { id: 'figurines', title: 'Figurines', tile: '/christmas-2026/xmas-32-800.webp' },
  { id: 'ornaments', title: 'Tree ornaments', tile: '/christmas-2026/xmas-51-800.webp' },
  { id: 'wreaths', title: 'Wreaths & garlands', tile: '/christmas-2026/xmas-68-800.webp' },
  { id: 'wrap', title: 'Gift bags & ribbons', tile: '/christmas-2026/xmas-62-800.webp' },
  { id: 'party', title: 'Party & stickers', tile: '/christmas-2026/xmas-58-800.webp' },
];

// The four homepage tiles ("Made for Christmas").
export const homeTileIds = ['candles', 'decorations', 'figurines', 'wreaths']; // wrap has its own hero slide

// Everyday stock that makes a good present, by product id (already in the catalogue).
export const giftIdeaIds = [11, 8, 7, 53, 29, 30, 79, 16, 41, 32, 74, 80];

export const christmasPage = {
  title: 'Christmas Candles, Decorations & Gift Bags | Stationery Point, Vyttila',
  description:
    'Christmas candles, decorations, figurines, wreaths, tree ornaments, gift bags and ribbons at Stationery Point, Vyttila, Kochi. See the range, then WhatsApp us or visit the shop.',
  h1: 'Christmas at Stationery Point',
  lead:
    'Candles, decorations, figurines, wreaths, tree ornaments, gift bags and ribbons, in the shop at Janatha Junction, Vyttila. Send us a WhatsApp with what you need and we will keep it ready.',
};
