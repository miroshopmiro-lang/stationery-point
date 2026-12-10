import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { areaBySlug } from '../data/areaPages';
import { areaGroups } from '../data/areaGroups';
import { SITE_URL } from '../data/landingPages';
import { STORE } from '../lib/utils';
import { XmasStar } from './SeasonMarks';

// /areas-we-serve: one way-finding page for every area page, grouped by the road or metro line
// that leads to Janatha Junction. Replaces the footer's block of area names (10 Dec 2026).
export default function AreasPage() {
  useEffect(() => {
    const prev = document.title;
    document.title = 'Areas We Serve in Kochi | Stationery Point, Vyttila';
    const canon = document.querySelector('link[rel="canonical"]');
    const prevCanon = canon?.getAttribute('href');
    canon?.setAttribute('href', `${SITE_URL}/areas-we-serve`);
    return () => {
      document.title = prev;
      if (canon && prevCanon) canon.setAttribute('href', prevCanon);
    };
  }, []);

  return (
    <div>
      <section className="bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <nav aria-label="Breadcrumb" className="text-xs text-white/50 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span>Areas we serve</span>
          </nav>
          <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
            <XmasStar />Areas we serve around Kochi
          </h1>
          <p className="mt-4 text-white/75 text-[15px] sm:text-lg leading-relaxed max-w-2xl">
            Stationery Point is at Janatha Junction, Vyttila. Select your area for directions to the shop.
          </p>
          <p className="mt-4 text-sm text-brand-accent">{STORE.landmark}</p>
        </div>
      </section>

      {areaGroups.map((g, gi) => (
        <section key={g.title} className={(gi % 2 ? 'bg-brand-soft' : 'bg-white') + ' py-10 sm:py-14'} aria-labelledby={`grp-${gi}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 id={`grp-${gi}`} className="font-bold tracking-tight text-ink text-[20px] leading-[1.2] lg:text-[28px]">{g.title}</h2>
            <p className="mt-2 text-[15px] text-gray-700 max-w-3xl">{g.note}</p>
            <ul className="mt-6 grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.slugs.map((slug) => {
                const p = areaBySlug[slug];
                if (!p) return null;
                return (
                  <li key={slug} className="min-w-0">
                    <Link
                      to={`/${slug}`}
                      className="block h-full rounded-lg border border-hairline bg-white p-5 hover:border-brand-primary transition-colors"
                    >
                      <span className="font-bold text-ink text-lg">{p.navLabel}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
