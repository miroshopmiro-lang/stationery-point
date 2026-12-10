import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { ChevronLeftIcon, ChevronRightIcon } from './icons';

/*
 * CHRISTMAS 2026 product rail. Same layout as DiariesRail / ProductRail (plain left heading,
 * prev/next beside the rail on desktop, swipe on phones), taking its products as a prop so the
 * homepage and /christmas can each pass their own list. Remove with the rest of the season.
 */
export default function ChristmasRail({ id, title, sub, items, cta }) {
  const railRef = useRef(null);
  if (!items || items.length === 0) return null;

  const scrollBy = (dir) => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.querySelector('li');
    const step = card ? card.getBoundingClientRect().width + 12 : 200;
    rail.scrollBy({ left: dir * step * 2, behavior: 'smooth' });
  };

  return (
    <section aria-labelledby={`${id}-heading`} className="bg-white">
      <div className="max-w-[1280px] mx-auto py-8 lg:py-14">
        <div className="px-5 lg:px-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id={`${id}-heading`} className="font-bold tracking-tight text-ink text-[20px] leading-[1.2] lg:text-[28px]">
              {title}
            </h2>
            {sub && <p className="mt-1.5 text-[14px] lg:text-[15px] text-muted">{sub}</p>}
          </div>
          {cta && (
            <Link
              to={cta.to}
              className="inline-flex items-center justify-center w-fit min-h-[44px] bg-[#0F4D3A] text-white font-semibold px-5 text-[14px] transition-colors duration-text ease-ref hover:bg-[#0B3B2D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4D3A]"
            >
              {cta.label} &rarr;
            </Link>
          )}
        </div>

        <div className="relative mt-5">
          <ul
            ref={railRef}
            className="flex gap-4 overflow-x-auto px-5 pb-2 lg:px-8 lg:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory"
          >
            {items.map((p) => (
              <li key={p.id ?? p.name} className="shrink-0 snap-start flex w-[158px] sm:w-[190px] lg:w-[232px]">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => scrollBy(-1)}
            aria-label={`Scroll ${title} left`}
            className="hidden lg:flex absolute left-2 top-[30%] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-card border border-ink/10 text-ink items-center justify-center transition-colors duration-text ease-ref hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <ChevronLeftIcon className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollBy(1)}
            aria-label={`Scroll ${title} right`}
            className="hidden lg:flex absolute right-2 top-[30%] -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-card border border-ink/10 text-ink items-center justify-center transition-colors duration-text ease-ref hover:bg-ink hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <ChevronRightIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
