import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  closeCookieSettings, getConsentState, openCookieSettings, setConsent, subscribeConsent, trackingEnabled, trackRoute,
} from '../lib/tracking';

const useConsent = () => useSyncExternalStore(subscribeConsent, getConsentState, getConsentState);

// Page views and category views for the single-page app. Renders nothing.
export function RouteTracker() {
  const { pathname, search } = useLocation();
  const { consent } = useConsent();
  useEffect(() => { trackRoute(pathname, search); }, [pathname, search, consent]);
  return null;
}

// Asks once, blocks nothing. A plain white panel along the bottom edge, laid out like the notices on
// moleskine.com and gymshark.com (looked at 1 Jan 2027), without their dimmed page. Its height goes
// into --notice-h so the floating WhatsApp and My List buttons sit above it and stay tappable.
// The X never means yes: on a first visit it declines, when reopened it keeps the earlier choice.
export function CookieNotice() {
  const { consent, settingsOpen } = useConsent();
  const ref = useRef(null);
  const open = trackingEnabled && (!consent || settingsOpen);
  // Opened from the footer: take the visitor to it. On a first visit it never grabs focus.
  useEffect(() => { if (settingsOpen) ref.current?.focus(); }, [settingsOpen]);
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const measure = () => root.style.setProperty('--notice-h', `${ref.current?.offsetHeight || 0}px`);
    const watcher = new ResizeObserver(measure);
    watcher.observe(ref.current);
    measure();
    return () => { watcher.disconnect(); root.style.removeProperty('--notice-h'); };
  }, [open]);
  if (!open) return null;
  const focus = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus-visible:ring-offset-2 ';
  const btn =
    'flex-1 md:flex-none md:w-36 min-h-[46px] rounded border border-brand-primary px-4 text-sm font-semibold ' +
    'transition-colors duration-text ease-ref ' + focus;
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Cookie notice"
      className="fixed z-40 inset-x-0 bottom-0 bg-white border-t border-hairline shadow-[0_-6px_24px_rgba(22,20,43,0.14)] outline-none"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="relative mx-auto max-w-7xl px-5 py-5 md:px-8 md:flex md:items-center md:gap-10 md:pr-20">
        <div className="md:flex-1">
          <h2 className="pr-10 text-base font-bold text-ink">Cookies</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-ink md:max-w-3xl">
            This website uses Google Analytics cookies to understand how visitors use the site and to improve it.
            By clicking &ldquo;Accept&rdquo;, you agree to these cookies. If you decline or close this notice, they
            will not be used. To know more, see our{' '}
            <Link to="/privacy#cookies" className="font-semibold text-brand-primary underline underline-offset-2">Privacy Policy</Link>.
          </p>
        </div>
        <div className="mt-4 flex gap-3 md:mt-0">
          <button type="button" onClick={() => setConsent('denied')} className={btn + 'bg-white text-brand-primary hover:bg-brand-soft'}>
            Decline
          </button>
          <button type="button" onClick={() => setConsent('granted')} className={btn + 'bg-brand-primary text-white hover:bg-brand-dark'}>
            Accept
          </button>
        </div>
        <button
          type="button"
          aria-label="Close cookie notice"
          onClick={() => (consent ? closeCookieSettings() : setConsent('denied'))}
          className={'absolute right-2 top-2 md:right-4 md:top-1/2 md:-translate-y-1/2 flex h-11 w-11 items-center justify-center rounded text-ink hover:bg-brand-soft ' + focus}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
            <path d="M5 5l14 14M19 5L5 19" />
          </svg>
        </button>
      </div>
    </section>
  );
}

// Lets a visitor change their mind. Renders nothing while tracking is off.
export function CookieSettingsButton({ className, fallback = null }) {
  if (!trackingEnabled) return fallback;
  return <button type="button" onClick={openCookieSettings} className={className}>Cookie settings</button>;
}
