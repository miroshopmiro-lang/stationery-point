/*
 * TRACKING CONFIG. The one place to switch visitor tracking on or off.
 *
 * GA4_ID: the Google Analytics 4 "Measurement ID" (looks like G-XXXXXXXXXX). It is public by
 * design, so it is safe in client code. While it is empty the site loads nothing from Google
 * Analytics, sets no cookies, shows no cookie notice, and the privacy policy leaves the Google
 * Analytics parts out. Emptying it again is the rollback.
 *
 * VITE_GA4_ID and VITE_TRACKING_ANY_HOST exist for tools/test-tracking.mjs only.
 */
const env = import.meta.env || {};

export const GA4_ID = env.VITE_GA4_ID ?? 'G-GCRTNMEQ4B';

// Only the real domain counts. Localhost and Cloudflare preview links never reach the reports.
export const TRACKED_HOSTS = ['stationerypoint.in'];
export const TRACK_ANY_HOST = env.VITE_TRACKING_ANY_HOST === '1';

// How long a visitor's choice (and the analytics cookies) last before we ask again.
export const CONSENT_DAYS = 365;
