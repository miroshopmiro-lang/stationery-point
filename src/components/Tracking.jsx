import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  getConsentState, openCookieSettings, setConsent, subscribeConsent, trackingEnabled, trackRoute,
} from '../lib/tracking';

const useConsent = () => useSyncExternalStore(subscribeConsent, getConsentState, getConsentState);

// Page views and category views for the single-page app. Renders nothing.
export function RouteTracker() {
  const { pathname, search } = useLocation();
  const { consent } = useConsent();
  useEffect(() => { trackRoute(pathname, search); }, [pathname, search, consent]);
  return null;
}

// Asks once, blocks nothing. Accept and Decline are the same size. It sits above the floating
// WhatsApp and My List buttons and below the menu and popups, so it never hides an enquiry.
export function CookieNotice() {
  const { consent, settingsOpen } = useConsent();
  const ref = useRef(null);
  // Opened from the footer: take the visitor to it. On a first visit it never grabs focus.
  useEffect(() => { if (settingsOpen) ref.current?.focus(); }, [settingsOpen]);
  if (!trackingEnabled || (consent && !settingsOpen)) return null;
  const btn =
    'flex-1 min-h-[44px] rounded-full border border-brand-primary px-4 text-sm font-semibold ' +
    'transition-colors duration-text ease-ref focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ' +
    'focus-visible:ring-offset-2 ';
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Cookie notice"
      className="fixed z-40 inset-x-3 sm:inset-x-auto sm:left-6 sm:w-[380px] rounded-2xl border border-hairline bg-white p-4 shadow-2xl outline-none"
      style={{ bottom: 'calc(5.75rem + env(safe-area-inset-bottom))' }}
    >
      <p className="text-[13px] leading-relaxed text-ink">
        Can we use Google Analytics cookies to see which pages and buttons people use? We never send it your
        name, number or messages. <Link to="/privacy#cookies" className="underline underline-offset-2">Privacy Policy</Link>
      </p>
      <div className="mt-3 flex gap-2.5">
        <button type="button" onClick={() => setConsent('denied')} className={btn + 'bg-white text-brand-primary hover:bg-brand-soft'}>
          Decline
        </button>
        <button type="button" onClick={() => setConsent('granted')} className={btn + 'bg-brand-primary text-white hover:bg-brand-dark'}>
          Accept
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
