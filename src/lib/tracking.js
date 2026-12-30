/*
 * TRACKING. Every analytics event on the site goes through this file.
 *
 * Rules it keeps:
 *   - Nothing loads and nothing is sent until the visitor taps Accept (Google "basic" consent).
 *   - Never sent: names, phone numbers, message text, search words, pasted lists, or any link
 *     address (wa.me links carry the message). Page addresses go out without their query string.
 *   - A tap is counted once (see `isRepeat`), and a page view once per route change.
 *   - With no GA4_ID, or off the real domain, every function here does nothing.
 *
 * Links are counted by one listener on the document, so a new WhatsApp button is counted as
 * soon as it exists. Name where it sits with data-track-place on the link or any wrapper, and
 * what it asks for with data-track-intent. Event list: tracking document in the handover folder.
 */
import { GA4_ID, TRACKED_HOSTS, TRACK_ANY_HOST, CONSENT_DAYS } from '../config-tracking';
import { areaBySlug } from '../data/areaPages';
import { landingBySlug } from '../data/landingPages';
import { categories } from '../data/productData';
import { christmasGroups } from '../data/christmas';

const CONSENT_KEY = 'sp-analytics-consent';
const TEAM_KEY = 'sp-team-device';
const DAY = 86400000;

export const trackingConfigured = /^G-[A-Z0-9]{6,}$/.test(GA4_ID);

const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked: lasts this visit */ } },
  del(k) { try { localStorage.removeItem(k); } catch { /* ignore */ } },
};

// Opening the site once with ?sp_team=1 leaves this browser out of the numbers (0 undoes it).
function isTeamDevice() {
  const flag = new URLSearchParams(window.location.search).get('sp_team');
  if (flag === '1') store.set(TEAM_KEY, '1');
  if (flag === '0') store.del(TEAM_KEY);
  return store.get(TEAM_KEY) === '1';
}

export const trackingEnabled =
  typeof window !== 'undefined' &&
  trackingConfigured &&
  (TRACK_ANY_HOST || TRACKED_HOSTS.includes(window.location.hostname)) &&
  !isTeamDevice();

/* ---------- consent ---------- */

function readConsent() {
  try {
    const saved = JSON.parse(store.get(CONSENT_KEY) || 'null');
    if (!saved || !['granted', 'denied'].includes(saved.choice)) return null;
    return Date.now() - saved.at < CONSENT_DAYS * DAY ? saved.choice : null;
  } catch {
    return null;
  }
}

let consent = trackingEnabled ? readConsent() : null; // 'granted' | 'denied' | null (not asked)
let settingsOpen = false;
let snapshot = { consent, settingsOpen };
const listeners = new Set();
const emit = () => { snapshot = { consent, settingsOpen }; listeners.forEach((fn) => fn()); };

export const subscribeConsent = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const getConsentState = () => snapshot;

export function openCookieSettings() {
  settingsOpen = true;
  emit();
}

export function setConsent(choice) {
  if (!trackingEnabled) return;
  if (choice === 'denied') stopAnalytics();
  consent = choice;
  settingsOpen = false;
  store.set(CONSENT_KEY, JSON.stringify({ choice, at: Date.now() }));
  emit(); // the route tracker listens, and sends the current page once on Accept
}

/* ---------- Google Analytics ---------- */

let loaded = false;

function gtag() {
  // Google's script needs the real `arguments` object, not an array.
  window.dataLayer.push(arguments);
}

function startAnalytics() {
  window[`ga-disable-${GA4_ID}`] = false;
  if (loaded) {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  gtag('js', new Date());
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag('config', GA4_ID, {
    send_page_view: false, // the route tracker sends them, with clean addresses
    cookie_expires: CONSENT_DAYS * 86400,
    cookie_update: false,
    cookie_flags: 'SameSite=Lax;Secure',
  });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(s);
}

function stopAnalytics() {
  window[`ga-disable-${GA4_ID}`] = true;
  if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
  lastPage = null;
  lastCategory = null;
  const parts = window.location.hostname.split('.');
  const domains = ['', ...parts.map((_, i) => `;domain=.${parts.slice(i).join('.')}`)];
  document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga(_|$)/.test(n))
    .forEach((n) => domains.forEach((d) => { document.cookie = `${n}=;path=/;max-age=0${d}`; }));
}

/* ---------- pages ---------- */

const FIXED_PAGES = {
  '/': ['home', 'Home'],
  '/catalog': ['catalog', 'Shop Catalog'],
  '/christmas': ['christmas', 'Christmas'],
  '/areas-we-serve': ['areas_list', 'Areas we serve'],
  '/about': ['about', 'About Us'],
  '/contact': ['contact', 'Contact Store'],
  '/privacy': ['legal', 'Privacy Policy'],
  '/terms': ['legal', 'Terms of Use'],
};

export function describePage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (FIXED_PAGES[path]) return { path, type: FIXED_PAGES[path][0], title: FIXED_PAGES[path][1] };
  const slug = path.slice(1);
  if (Object.hasOwn(areaBySlug, slug)) return { path, type: 'area_page', title: areaBySlug[slug].navLabel };
  if (Object.hasOwn(landingBySlug, slug)) return { path, type: 'guide_page', title: landingBySlug[slug].navLabel };
  return { path: '/unknown-page', type: 'unknown', title: 'Unknown page' }; // never echo a typed address
}

// The only part of the query string that is ever sent: UTM tags, cleaned.
function campaignQuery() {
  const from = new URLSearchParams(window.location.search);
  const out = new URLSearchParams();
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach((k) => {
    const v = (from.get(k) || '').toLowerCase().slice(0, 60);
    if (/^[a-z0-9._-]+$/.test(v) && !/\d{7,}/.test(v)) out.set(k, v);
  });
  const q = out.toString();
  return q ? `?${q}` : '';
}

function cleanReferrer() {
  try {
    const u = new URL(document.referrer);
    return u.origin + (u.origin === window.location.origin ? describePage(u.pathname).path : '/');
  } catch {
    return '';
  }
}

// Read when the site opens, because the address changes as the visitor moves around.
const landing = trackingEnabled ? { query: campaignQuery(), referrer: cleanReferrer() } : null;

const CATEGORY_IDS = new Set(categories.map((c) => c.id));
const GROUP_IDS = new Set(christmasGroups.map((g) => g.id));

function categoryOf(page, search) {
  const params = new URLSearchParams(search);
  if (page.type === 'christmas') {
    const g = params.get('group');
    return GROUP_IDS.has(g) ? `christmas_${g}` : 'christmas';
  }
  if (page.type !== 'catalog') return null;
  const c = params.get('category');
  if (c === 'everything') return 'all_products';
  return CATEGORY_IDS.has(c) ? c : null;
}

let lastPage = null;
let lastCategory = null;
let currentType = 'unknown';
let previousUrl = null;

/** Called on every route change and when consent changes. Safe to call twice. */
export function trackRoute(pathname, search) {
  if (!trackingEnabled || consent !== 'granted') return;
  const page = describePage(pathname);
  const category = categoryOf(page, search);
  if (page.path !== lastPage) {
    startAnalytics();
    const url = window.location.origin + page.path;
    currentType = page.type;
    gtag('set', {
      page_location: previousUrl ? url : url + landing.query,
      page_referrer: previousUrl || landing.referrer,
      page_title: page.title,
    });
    lastPage = page.path;
    lastCategory = null;
    previousUrl = url;
    track('page_view');
  }
  if (category && category !== lastCategory) track('view_category', { category_id: category });
  lastCategory = category;
}

/* ---------- events ---------- */

const recent = new Map();
function isRepeat(key) {
  const now = Date.now();
  const repeat = now - (recent.get(key) || 0) < 1000; // a double tap is one tap
  recent.set(key, now);
  return repeat;
}

export function track(name, params = {}) {
  if (!trackingEnabled || consent !== 'granted' || !loaded) return;
  const clean = { page_type: currentType };
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') clean[k] = typeof v === 'string' ? v.slice(0, 100) : v;
  });
  if (name !== 'page_view' && isRepeat(`${name}|${JSON.stringify(clean)}`)) return;
  gtag('event', name, clean);
}

// What the page markup says about the thing that was tapped.
function contextOf(el) {
  const near = (attr) => el.closest(`[${attr}]`)?.getAttribute(attr) || undefined;
  return {
    placement: near('data-track-place') || 'other',
    product_id: near('data-track-item'),
    product_name: near('data-track-item-name'),
    product_category: near('data-track-item-category'),
  };
}

export function trackFrom(el, name, params) {
  track(name, { ...contextOf(el), ...params });
}

function onLinkClick(e) {
  if (e.type === 'auxclick' && e.button !== 1) return;
  const a = e.target.closest?.('a[href]');
  if (!a) return;
  if (a.protocol === 'tel:') return trackFrom(a, 'call_click');
  if (!/^https?:$/.test(a.protocol) || a.host === window.location.host) return;
  const host = a.hostname.replace(/^www\./, '');
  if (host === 'wa.me') {
    const ctx = contextOf(a);
    const intent = a.closest('[data-track-intent]')?.getAttribute('data-track-intent');
    const count = Number(a.getAttribute('data-track-count')) || undefined;
    track('whatsapp_click', { ...ctx, intent: intent || (ctx.product_id ? 'product' : 'general'), list_items: count });
  } else if (host === 'maps.google.com' || (host === 'google.com' && a.pathname.startsWith('/maps'))) {
    trackFrom(a, 'directions_click');
  } else if (host === 'instagram.com') {
    trackFrom(a, 'instagram_click');
  } else {
    trackFrom(a, 'outbound_click', { link_domain: host });
  }
}

if (trackingEnabled) {
  document.addEventListener('click', onLinkClick, true);
  document.addEventListener('auxclick', onLinkClick, true);
}
