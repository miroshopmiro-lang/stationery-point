/*
 * Christmas 2026 decorative marks, used only while isXmas (src/data/christmas.js).
 * Smiggle put a small bauble on its logo for Christmas; ours is a Santa hat on the logo tile.
 * All decorative: aria-hidden, no motion.
 */
import React from 'react';
import { isXmas } from '../data/christmas';

// Sits on the top-left corner of the square logo tile. Parent must be `relative`.
export function SantaHat({ className = '' }) {
  if (!isXmas) return null;
  return (
    <svg
      viewBox="0 0 40 32"
      aria-hidden="true"
      className={'pointer-events-none absolute ' + className}
    >
      <path d="M6 24 C8 12 16 4 27 5 C31 5.5 34 9 33 14 L30 13 C29 10 26 9 23 11 C19 14 17 19 17 24 Z" fill="#C8202F" />
      <circle cx="31.5" cy="15.5" r="3.6" fill="#FFFFFF" />
      <rect x="3" y="21.5" width="17" height="6" rx="3" fill="#FFFFFF" />
    </svg>
  );
}

export function XmasStar({ className = 'xmas-star mr-1.5' }) {
  if (!isXmas) return null;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path fill="currentColor" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6z" />
    </svg>
  );
}

// Small pine sprig with two red berries, for section corners and the footer.
export function PineSprig({ className = 'w-16 h-10' }) {
  if (!isXmas) return null;
  return (
    <svg viewBox="0 0 64 40" aria-hidden="true" className={className}>
      <g stroke="#1E6B4F" strokeWidth="2" strokeLinecap="round">
        <path d="M4 34 L58 8" />
        {[10, 18, 26, 34, 42, 50].map((x, i) => {
          const y = 34 - (x - 4) * (26 / 54);
          return (
            <g key={i}>
              <path d={`M${x} ${y} l-3 -7`} />
              <path d={`M${x} ${y} l5 4`} />
            </g>
          );
        })}
      </g>
      <circle cx="22" cy="30" r="3.2" fill="#C8202F" />
      <circle cx="28" cy="31.5" r="3.2" fill="#B3202E" />
    </svg>
  );
}

export function CandyStripe({ className = '' }) {
  if (!isXmas) return null;
  return <div aria-hidden="true" className={'xmas-stripe ' + className} />;
}
