/*
 * The "Areas we serve" page (/areas-we-serve), added 10 Dec 2026. It replaces the block of 22
 * area names that sat in the footer of every page (Google's spam policy counts blocks of place
 * names as keyword stuffing). Areas are grouped by the road or line that brings people to
 * Janatha Junction, so the page is a real way-finding index, not a list of names.
 *
 * Plain JS, no imports, so tools/prerender-landing.mjs can read it too.
 */
export const AREAS_PATH = 'areas-we-serve';

export const areaGroups = [
  {
    title: 'Vyttila Junction and around',
    note: 'The shop is at Janatha Junction, opposite Metro Pillar No. 837, the first junction on S.A. Road after Vyttila Junction heading towards Kadavanthra.',
    slugs: [
      'stationery-shop-janatha-road',
      'stationery-shop-vyttila-nh-bypass',
      'stationery-shop-thykoodam',
      'stationery-shop-ponnurunni',
      'stationery-shop-poonithura',
    ],
  },
  {
    title: 'Along S.A. Road, towards M.G. Road',
    note: 'S.A. Road runs from M.G. Road through Kadavanthra and over Elamkulam Bridge to Janatha Junction.',
    slugs: [
      'stationery-shop-kadavanthra',
      'stationery-shop-gandhi-nagar',
      'stationery-shop-giri-nagar',
      'stationery-shop-jawahar-nagar',
      'stationery-shop-panampilly-nagar',
      'stationery-ravipuram',
    ],
  },
  {
    title: 'North, along the NH 66 bypass and the metro',
    note: 'The Kochi Bypass runs from Edappally down to Vyttila Junction. The metro from Edapally and Palarivattom stops at Elamkulam and Vyttila.',
    slugs: [
      'stationery-shop-thammanam',
      'stationery-shop-vennala',
      'stationery-palarivattom',
      'stationery-edappally',
      'stationery-kakkanad-infopark',
    ],
  },
  {
    title: 'South and east',
    note: 'The bypass comes up from Kundannoor, and the metro from Thrippunithura runs through Petta and Thaikoodam to Vyttila.',
    slugs: [
      'stationery-shop-petta',
      'stationery-shop-chambakkara',
      'stationery-shop-maradu',
      'stationery-shop-thevara',
      'stationery-shop-eroor',
      'art-supplies-thripunithura',
    ],
  },
];
