import React, { useState } from 'react';
import SendListModal from './SendListModal';
import HeroCarousel from './HeroCarousel';
import DiariesRail from './DiariesRail';
import NewInRail from './NewInRail';
import CategoryCircles from './CategoryCircles';
import PromoTiles from './PromoTiles';
import CollectionCards from './CollectionCards';
import SendListSection from './SendListSection';
import BrandWall from './BrandWall';
import VisitShop from './VisitShop';
import Testimonials from './Testimonials';
import AdvantageCards from './AdvantageCards';
import ChristmasTiles from './ChristmasTiles';
import ChristmasRail from './ChristmasRail';
import { products } from '../data/productData';

// Christmas 2026 (remove after the season): per-group design counts for the tile tabs, and
// the rail's pick, one of each kind before repeats so the first swipe shows the range.
const xmas = products.filter((p) => p.category === 'christmas');
const xmasCounts = xmas.reduce((m, p) => ({ ...m, [p.group]: (m[p.group] || 0) + 1 }), {});
const xmasRail = (() => {
  const seen = new Set(); const first = []; const rest = [];
  for (const p of xmas) (seen.has(p.group) ? rest : (seen.add(p.group), first)).push(p);
  return [...first, ...rest].slice(0, 12);
})();

// Offer strip stays empty until Sam gives a real offer with a real number.
// OfferStrip renders nothing when this is null, an invented discount on a
// live client site is a promise they'd have to honour at the counter.
//
// Onam shape, for when he confirms:
//   { headline: 'Onam offer, 10% off orders above ₹1,000',
//     detail: 'Until 26 August',
//     cta: { label: 'Shop now', to: '/catalog' } }
const OFFER = null;

export default function Home() {
  const [listModalOpen, setListModalOpen] = useState(false);

  return (
    <div>
      <SendListModal open={listModalOpen} onClose={() => setListModalOpen(false)} />

      {/* Section order set by Sam, 11 Oct 2026. The "Buying for a whole class?" tile
          (PromoTiles only="bulk") is off the homepage on his request; Send your whole list
          takes its place. School kits, Popular in store, the offer strip and the below-MRP
          rail stay off; the components are kept, re-add them here to restore. */}
      <HeroCarousel onOpenListModal={() => setListModalOpen(true)} />
      {/* Christmas 2026, hobbycraft's order: "Made for Christmas" tiles straight under the
          hero, then the range. Remove both after the season (6 Jan 2027). */}
      <ChristmasTiles counts={xmasCounts} />
      <ChristmasRail
        id="xmas-range"
        title="New in for Christmas"
        sub="Decorations, figurines, wreaths and gift wrap, in the shop now."
        items={xmasRail}
        cta={{ label: 'See all Christmas', to: '/christmas' }}
      />
      {/* 2027 diaries, added 24 Oct 2026 for the corporate-diary season (offices pick a diary
          partner in Oct-Nov). Sits straight under the hero so the company-order page is one
          tap from the homepage. Remove after the season. */}
      <DiariesRail />
      <NewInRail />
      <CategoryCircles />
      <SendListSection />
      <Testimonials />
      <CollectionCards />
      <PromoTiles only="return-gifts" />
      <BrandWall />
      <VisitShop />
      {/* AdvantageCards removed from the homepage 17 Aug 2026.
          At 1110px it was the TALLEST block on the page, taller than the hero, and not one
          of the four references has a "why choose us" / benefits grid on its homepage at all.
          Its 44px headline also exceeded every reference H2 (flyingtiger 32px, blick 28px,
          hobbycraft 24px), and it hardcoded #1C1230, which is not in the locked palette.
          Its job, stating the trust claims, is already done by the header trust strip in 38px.
          The component is kept for a possible /about page rather than deleted. */}

      {/* KOCHI DELIVERY BANNER, removed pending client sign-off.
          The copy claimed "our warehouse in Vyttila" and dispatch to Edappally,
          Kakkanad and Kadavanthra. Stationery Point is a ground-floor shop in
          Katti Tower, not a warehouse, and the delivery network is unconfirmed.
          Restore this block once the client confirms what is actually true. */}
    </div>
  );
}
