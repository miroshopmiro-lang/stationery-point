// Rail station names follow Kochi Metro Rail Limited: https://corporate.kochimetro.org/stations/<name>
// Road references are in research/area-facts and the Kochi Comprehensive Mobility Plan.
const fromVyttilaJunction = 'From Vyttila Junction, follow S.A. Road towards Kadavanthra to Janatha Junction.';
const fromKadavanthra = 'From Kadavanthra Junction, follow S.A. Road towards Vyttila to Janatha Junction.';
const toVyttilaByMetro = (station) => `Take the metro from ${station} to Vyttila.`;

export const areaDirections = {
  'stationery-kakkanad-infopark': {
    'By Water Metro': `Take the Water Metro from Kakkanad to the Vyttila terminal at the Mobility Hub. ${fromVyttilaJunction}`,
  },
  'stationery-shop-panampilly-nagar': {
    'By road': 'Join S.A. Road and continue through Kadavanthra towards Janatha Junction.',
  },
  'stationery-shop-vyttila-nh-bypass': { 'By road': fromVyttilaJunction },
  'stationery-shop-thykoodam': { 'By metro': toVyttilaByMetro('Thaikoodam') },
  'stationery-shop-maradu': {
    'By road': `From Kundannoor, take the NH 66 bypass north to Vyttila Junction. ${fromVyttilaJunction}`,
  },
  'stationery-shop-petta': {
    'By road': `Take the Vyttila–Petta Road to Vyttila Junction. ${fromVyttilaJunction}`,
    'By metro': toVyttilaByMetro('Petta'),
  },
  'stationery-shop-vennala': {
    'By road': `Join the NH 66 bypass towards Vyttila Junction. ${fromVyttilaJunction}`,
  },
  'stationery-shop-eroor': { 'By road': fromVyttilaJunction },
  'stationery-palarivattom': {
    'By road': `Take the NH 66 bypass towards Vyttila Junction. ${fromVyttilaJunction}`,
    'By metro': toVyttilaByMetro('Palarivattom'),
  },
  'stationery-edappally': {
    'By road': `Take the NH 66 bypass south to Vyttila Junction. ${fromVyttilaJunction}`,
    'By metro': toVyttilaByMetro('Edapally'),
  },
  'art-supplies-thripunithura': { 'By metro': toVyttilaByMetro('Thrippunithura') },
  'stationery-shop-chambakkara': {
    'By road': `Follow the Vyttila–Petta Road towards Vyttila Junction. ${fromVyttilaJunction}`,
  },
  'stationery-shop-kadavanthra': {
    'By road': 'Follow S.A. Road towards Vyttila to Janatha Junction.',
    'By metro': toVyttilaByMetro('Kadavanthra'),
  },
  'stationery-shop-poonithura': { 'By road': fromVyttilaJunction },
  'stationery-shop-thevara': {
    'By road': `Via Kundannoor, join the NH 66 bypass towards Vyttila Junction. ${fromVyttilaJunction}`,
  },
  'stationery-ravipuram': {
    'By road': 'From M.G. Road, take S.A. Road towards Vyttila. Continue through Kadavanthra Junction to Janatha Junction.',
  },
  'stationery-shop-jawahar-nagar': { 'By road': fromKadavanthra },
  'stationery-shop-gandhi-nagar': {
    'By road': 'Join S.A. Road towards Vyttila and continue to Janatha Junction.',
  },
  'stationery-shop-giri-nagar': { 'By road': fromKadavanthra },
  'stationery-shop-ponnurunni': {
    'By road': `Follow the Palarivattom–Vyttila road towards Vyttila Junction. ${fromVyttilaJunction}`,
  },
  'stationery-shop-thammanam': {
    'By road': `Follow Thammanam Road towards Vyttila Junction. ${fromVyttilaJunction}`,
  },
  'stationery-shop-janatha-road': { 'By road': fromVyttilaJunction },
  'stationery-shop-sa-road': { 'By road': 'Follow S.A. Road to Janatha Junction. The shop is in Katti Tower on Jr Janatha Road, opposite Metro Pillar No. 837.' },
  'art-supplies-manorama-junction': { 'By road': 'From Manorama Junction, follow S.A. Road towards Vyttila through Kadavanthra Junction to Janatha Junction.' },
  'school-stationery-pallimukku': { 'By road': 'From M.G. Road, take S.A. Road towards Vyttila. Continue through Kadavanthra Junction to Janatha Junction.' },
  'stationery-shop-valanjambalam': { 'By road': 'Take S.A. Road towards Vyttila. Continue through Kadavanthra Junction to Janatha Junction.' },
  'stationery-shop-kathrikadavu': { 'By metro': 'Take the metro from Kaloor to Vyttila.' },
  'stationery-shop-kaloor': { 'By metro': 'Take the metro from Kaloor or J. L. N. Stadium to Vyttila.' },
  'office-stationery-kacheripady': { 'By road': 'From M.G. Road, take S.A. Road towards Vyttila. Continue through Kadavanthra Junction to Janatha Junction.' },
  'stationery-shop-marine-drive': { 'By road': 'From M.G. Road, take S.A. Road towards Vyttila. Continue through Kadavanthra Junction to Janatha Junction.' },
};
