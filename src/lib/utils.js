import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Respect the user's reduced-motion preference for JS-driven animations (GSAP).
export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const STORE = {
  name: 'Stationery Point',
  phoneDisplay: '+91 88488 38132',
  phoneTel: '+918848838132',
  whatsapp: '918848838132',
  instagram: 'https://www.instagram.com/stationerypoint._',
  address:
    'Ground Floor, Katti Tower, Jr Janatha Rd, Janatha Junction, Vyttila, Kochi, Ernakulam, Kerala 682019',
  landmark: 'Opposite Metro Pillar No. 837',
  hours: 'Monday – Saturday: 9:30 AM – 8:00 PM | Sunday: Closed',
  rating: '4.8',
  reviewCount: '150+',
  // Google Maps "Share > Embed a map" code for Sam's listing (CID 0x329b5112fc1ecd92), taken
  // 12 Dec 2026, so the embed is tied to the Business Profile itself, not a name search.
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.5859523580443!2d76.3121209!3d9.9683647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b08736626aa9469%3A0x329b5112fc1ecd92!2sStationery%20Point%20%7C%20Office%20%26%20School%20Stationery%20%7C%20Art%20%26%20Craft%20%7C%20Party%20Products!5e0!3m2!1sen!2sin!4v1797082250766!5m2!1sen!2sin',
  mapsLink: 'https://maps.google.com/?cid=3646597465267686802',
};

// Web3Forms access key for the contact form's email send. The key only decides which
// inbox receives the enquiry, so it is safe in client code. Empty = the email button hides.
export const WEB3FORMS_KEY = '';

// One WhatsApp message for a whole enquiry list: [{ name, qty }, ...]
export function waListLink(items) {
  const lines = items.map((i, idx) => `${idx + 1}. ${i.name} (Qty: ${i.qty})`);
  const msg = `Hi Stationery Point, I would like to enquire about these items:\n\n${lines.join('\n')}\n\nPlease share prices and availability.`;
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`;
}

export function waLink(productName) {
  const base = `https://wa.me/${STORE.whatsapp}?text=`;
  if (!productName) {
    return `${base}${encodeURIComponent('Hi Stationery Point, I would like to make an enquiry from your website.')}`;
  }
  const msg = `Hi Stationery Point, I am interested in inquiring about the ${productName} from your website.`;
  return `${base}${encodeURIComponent(msg)}`;
}

// Pre-filled WhatsApp enquiries for the service CTAs (bulk quote, return gifts, school kits).
// Replaced the /contact form on 23 Sep 2026: a form is one step too many for buyers who
// already live on WhatsApp. Each template asks for what Sam needs to quote in one reply
// (research.md: blank chats flood with "price please?"). Data files point at these as
// "wa:<key>"; CtaLink resolves them.
export const WA_ENQUIRIES = {
  bulk:
    'Hi Stationery Point, I would like a bulk quote.\n\nSchool / company:\nItems and quantities:\nNeeded by:\nGST invoice needed (yes/no):\nPickup, or delivery (corporate orders only):',
  'return-gifts':
    'Hi Stationery Point, I would like to plan return gifts.\n\nOccasion:\nNumber of gifts:\nBudget per gift (Rs):\nNeeded by:\nPickup, or delivery (corporate orders only):',
  'school-kits':
    'Hi Stationery Point, I would like a school kit.\n\nSchool and class:\nNumber of kits:\nNeeded by:\n\nI can send the book list as a photo.',
  // Christmas 2026 (remove after the season).
  christmas:
    'Hi Stationery Point, I saw your Christmas range on the website.\n\nWhat I need:\nQuantity:\nWhen I will come to the shop:',
};

export function waEnquiry(key) {
  return `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(WA_ENQUIRIES[key])}`;
}
