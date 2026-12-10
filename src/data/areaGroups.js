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
    title: 'Vyttila and nearby areas',
    note: 'From Vyttila Junction, follow S.A. Road towards Kadavanthra to Janatha Junction.',
    slugs: [
      'stationery-shop-janatha-road',
      'stationery-shop-vyttila-nh-bypass',
      'stationery-shop-thykoodam',
      'stationery-shop-ponnurunni',
      'stationery-shop-poonithura',
    ],
  },
  {
    title: 'S.A. Road and Kadavanthra',
    note: 'From Kadavanthra Junction, follow S.A. Road towards Vyttila to Janatha Junction.',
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
    title: 'North of Vyttila and Kakkanad',
    note: 'The NH 66 bypass connects Edappally to Vyttila Junction. From Kakkanad, the Water Metro provides a connection to Vyttila.',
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
    note: 'From Kundannoor, the NH 66 bypass runs north to Vyttila Junction. The metro from Thrippunithura and Petta stops at Vyttila.',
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
