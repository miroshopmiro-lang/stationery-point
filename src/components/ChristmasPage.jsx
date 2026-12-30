import React, { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useProducts } from '../data/catalog';
import ProductCard from './ProductCard';
import ChristmasRail from './ChristmasRail';
import { WhatsAppIcon } from './icons';
import { waEnquiry } from '../lib/utils';
import { christmasGroups, giftIdeaIds, christmasPage } from '../data/christmas';

/*
 * /christmas, CHRISTMAS 2026. Layout copied from hobbycraft.co.uk/christmas
 * (research/christmas-2026/hobbycraft/user-shots/07-08): breadcrumb, H1, a two-line intro,
 * a row of outlined chip links, then the product grid. Their chips are links to sub-pages;
 * ours filter the one grid in place (?group=), because the whole range is ~75 designs and a
 * sub-page per group would be a dead-end click on a phone.
 * Below the grid: everyday stock as gifts (dickblick "Featured Gifts", smiggle "Top Gifts").
 */
export default function ChristmasPage() {
  const all = useProducts();
  const [params, setParams] = useSearchParams();
  const active = params.get('group') || 'all';

  useEffect(() => {
    document.title = christmasPage.title;
  }, []);

  const xmas = useMemo(() => all.filter((p) => p.category === 'christmas'), [all]);
  const groups = christmasGroups.filter((g) => xmas.some((p) => p.group === g.id));
  const shown = active === 'all' ? xmas : xmas.filter((p) => p.group === active);
  const gifts = useMemo(
    () => giftIdeaIds.map((id) => all.find((p) => p.id === id)).filter(Boolean),
    [all]
  );

  const pick = (id) => {
    const next = new URLSearchParams(params);
    if (id === 'all') next.delete('group');
    else next.set('group', id);
    setParams(next, { replace: true });
  };

  const chip = (on) =>
    'inline-flex items-center min-h-[44px] px-4 lg:px-5 border text-[14px] lg:text-[16px] font-medium whitespace-nowrap ' +
    'transition-colors duration-text ease-ref focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4D3A] ' +
    (on ? 'bg-[#0F4D3A] border-[#0F4D3A] text-white' : 'bg-white border-ink/70 text-ink hover:border-[#0F4D3A] hover:text-[#0F4D3A]');

  return (
    <div className="bg-white">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 pt-4 lg:pt-6">
        <nav aria-label="Breadcrumb" className="text-[13px] lg:text-[14px] text-muted">
          <Link to="/" className="underline underline-offset-2 hover:text-ink">Home</Link>
          <span className="mx-2" aria-hidden="true">›</span>
          <span className="text-ink">Christmas</span>
        </nav>

        <h1 className="mt-4 lg:mt-6 font-bold tracking-tight text-[#0F4D3A] text-[26px] leading-[1.15] lg:text-[36px]">
          {christmasPage.h1}
        </h1>
        <p className="mt-2 lg:mt-3 max-w-[70ch] text-[15px] lg:text-[16px] leading-[1.55] text-ink/80">{christmasPage.lead}</p>

        <a
          href={waEnquiry('christmas')}
          data-track-place="page_top"
          data-track-intent="christmas"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 min-h-[44px] rounded-full bg-[#25D366] hover:bg-[#3DE07D] text-[#053D1E] font-bold px-5 text-[14px] transition-colors duration-text ease-ref focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4D3A]"
        >
          <WhatsAppIcon className="w-4 h-4" />
          WhatsApp what you need
        </a>

        {groups.length > 1 && (
          <div
            role="group"
            aria-label="Filter the Christmas range"
            className="mt-6 lg:mt-8 -mx-5 px-5 lg:mx-0 lg:px-0 flex gap-2.5 lg:gap-4 overflow-x-auto lg:flex-wrap pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <button type="button" onClick={() => pick('all')} aria-pressed={active === 'all'} className={chip(active === 'all')}>
              All Christmas
            </button>
            {groups.map((g) => (
              <button key={g.id} type="button" onClick={() => pick(g.id)} aria-pressed={active === g.id} className={chip(active === g.id)}>
                {g.title}
              </button>
            ))}
          </div>
        )}

        <div className="mt-6 lg:mt-8 border-t border-hairline pt-5 lg:pt-8">
          {shown.length > 0 ? (
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {shown.map((p) => (
                <li key={p.id} className="flex">
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-10 text-center text-muted">The Christmas range is being added. WhatsApp us for what is in the shop today.</p>
          )}
        </div>
      </div>

      <ChristmasRail
        id="xmas-gifts"
        title="Gifts for everyone on your list"
        sub="Art sets, pens and journals from the rest of the shop. Wrap them in a Christmas bag."
        items={gifts}
      />
    </div>
  );
}
