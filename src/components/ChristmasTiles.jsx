import React from 'react';
import { Link } from 'react-router-dom';
import SmartImage from './SmartImage';
import { christmasGroups, homeTileIds, CHRISTMAS_PATH } from '../data/christmas';

/*
 * "MADE FOR CHRISTMAS", hobbycraft.co.uk's first section under its Christmas hero
 * (research/christmas-2026/hobbycraft/user-shots/04): a centred heading, four photo tiles in a
 * row, the category name on white under each photo. Their tiles carry a coloured offer tab
 * top-left; Sam has given no offer, so the tab carries the group name's count of designs
 * instead of a discount we'd have to honour at the counter. 2x2 on phones.
 */
export default function ChristmasTiles({ counts = {} }) {
  const tiles = homeTileIds.map((id) => christmasGroups.find((g) => g.id === id)).filter(Boolean);

  return (
    <section aria-labelledby="xmas-tiles-heading" className="bg-white">
      <div className="max-w-[1280px] mx-auto px-5 lg:px-8 py-8 lg:py-14">
        <h2 id="xmas-tiles-heading" className="text-center font-bold tracking-tight text-[#0F4D3A] text-[22px] leading-[1.2] lg:text-[34px]">
          Made for Christmas
        </h2>
        <ul className="mt-5 lg:mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {tiles.map((t) => (
            <li key={t.id}>
              <Link
                to={`${CHRISTMAS_PATH}?group=${t.id}`}
                className="group flex flex-col h-full bg-white border border-ink/10 shadow-card overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4D3A]"
              >
                <div className="relative aspect-square bg-bed">
                  <SmartImage src={t.tile} alt="" tint="#E0DED9" className="absolute inset-0 w-full h-full" />
                  {counts[t.id] > 0 && (
                    <span className="absolute top-0 left-0 bg-[#B3202E] text-white font-bold text-[12px] lg:text-[15px] px-2.5 lg:px-4 py-1 lg:py-1.5 rounded-br-xl">
                      {counts[t.id]} designs
                    </span>
                  )}
                </div>
                <span className="px-3 lg:px-4 py-2.5 lg:py-3.5 text-[14px] lg:text-[17px] font-medium text-ink transition-colors duration-text ease-ref group-hover:text-[#0F4D3A]">
                  {t.title}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
