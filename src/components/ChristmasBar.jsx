import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CHRISTMAS_PATH } from '../data/christmas';

/*
 * CHRISTMAS 2026 bar under the header, smiggle's "GET IT IN TIME FOR CHRISTMAS" strip
 * (research/christmas-2026/smiggle/user-shots/01): dark green, a small icon, spaced caps, one
 * line of plain fact. Smiggle's fact is a delivery cutoff; Sam's shop is walk-in with
 * WhatsApp orders and no general delivery, so the fact here is where the range is.
 * It also gives phones a way into Christmas, where the desktop category nav is hidden.
 * Hidden on /christmas itself. Remove after the season.
 */
export default function ChristmasBar() {
  const { pathname } = useLocation();
  if (pathname === CHRISTMAS_PATH) return null;

  return (
    <div className="bg-[#0F4D3A] text-white">
      <Link
        to={CHRISTMAS_PATH}
        className="max-w-[1280px] mx-auto px-4 min-h-[40px] py-2 flex items-center justify-center gap-2 sm:gap-4 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <svg className="w-4 h-4 shrink-0 text-[#E3C46B]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l2.6 6.3L21 9.2l-5 4.4 1.5 6.6L12 16.8 6.5 20.2 8 13.6 3 9.2l6.4-.9L12 2z" />
        </svg>
        <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.14em] uppercase text-[#E3C46B]">
          Christmas is in store
        </span>
        <span className="hidden sm:inline text-[13px] text-white/90">
          Decorations, figurines, wreaths, gift bags &amp; ribbons at Vyttila
        </span>
        <span className="text-[12px] sm:text-[13px] underline underline-offset-2">See the range</span>
      </Link>
    </div>
  );
}
