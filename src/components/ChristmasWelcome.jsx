/*
 * Christmas 2026 welcome popup for the pages people land on from Google: the area pages and
 * the guide pages (both render ShopPage). It invites them to the Christmas homepage.
 *
 * Search-safe by design (Google's intrusive-interstitial guidance): it never shows on arrival.
 * It opens after 4 s or once the visitor has scrolled a third of the page, at most once per
 * browser session. On phones it is a bottom sheet, so the page stays visible behind it.
 * Esc, the close button, "Keep browsing" and a tap on the backdrop all close it.
 *
 * Remove after the season along with the rest of the Christmas work (see LOG.md).
 */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { isXmas } from '../data/christmas';
import { SantaHat } from './SeasonMarks';

const SEEN_KEY = 'sp-xmas-welcome-seen';

const PICKS = [
  { src: '/christmas-2026/xmas-68-480.webp', alt: 'Christmas wreath with gold poinsettias' },
  { src: '/christmas-2026/xmas-16-480.webp', alt: 'Christmas figurine' },
  { src: '/christmas-2026/xmas-24-480.webp', alt: 'Gift boxes in cellophane' },
];

export default function ChristmasWelcome({ area }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isXmas) return undefined;
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return undefined;
    } catch { /* storage blocked: still show once per page view */ }

    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      setOpen(true);
      try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* ignore */ }
    };
    const timer = setTimeout(show, 4000);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.33) show();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!isXmas || !open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center">
      <button
        type="button"
        aria-label="Close"
        tabIndex={-1}
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/55 xmas-fade-in"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="xmas-welcome-title"
        className="xmas-sheet relative w-full sm:max-w-md max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl text-white shadow-2xl ring-2 ring-[#E3C46B]/70"
        style={{ background: 'linear-gradient(160deg,#14634B 0%,#0F4D3A 45%,#0B3B2D 100%)' }}
      >
        <div aria-hidden="true" className="xmas-stripe rounded-t-3xl" />
        <div aria-hidden="true" className="xmas-snow pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * 0.9}s`, animationDuration: `${6 + (i % 5)}s` }} />
          ))}
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Close Christmas message"
          className="absolute top-4 right-3 z-10 w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 grid place-items-center text-lg leading-none"
        >
          ×
        </button>

        <div className="relative px-6 pt-6 pb-6 text-center">
          <div className="relative mx-auto mb-3 w-14 h-14 rounded-2xl bg-white grid place-items-center shadow-lg">
            <img src="/logo.webp" alt="" className="w-10 h-10 object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            <SantaHat className="-top-3.5 -left-3 w-9 h-7 -rotate-12" />
          </div>

          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#E3C46B]">
            ✦ Merry Christmas{area ? `, ${area}` : ''} ✦
          </p>
          <h2 id="xmas-welcome-title" className="mt-2 text-[26px] leading-tight font-extrabold text-balance">
            Our Christmas store is open
          </h2>
          <p className="mt-2 text-sm text-white/85 text-balance">
            Wreaths, ornaments, figurines, gift wrap and party bits, all in store at Vyttila this season.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2">
            {PICKS.map((p) => (
              <div key={p.src} className="aspect-square rounded-xl overflow-hidden bg-[#F2F2F2] ring-1 ring-[#E3C46B]/40">
                <img src={p.src} alt={p.alt} loading="lazy" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-center gap-2 w-full rounded-full bg-[#E3C46B] text-[#0B3B2D] font-bold py-3.5 hover:bg-[#EDD48A] transition-colors"
          >
            Step into our Christmas store
          </Link>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-3 w-full text-sm text-white/75 hover:text-white underline underline-offset-4"
          >
            Keep browsing
          </button>
        </div>
      </div>
    </div>
  );
}
