#!/usr/bin/env node
// Christmas 2026: graded photo -> background removed (local model) -> centred on the
// #E0DED9 product bed with a soft floor shadow. Same bed as ProductCard and the diary shots.
// Writes <name>.webp (1200) + -800 + -480.
// Usage: node xmas-cutout.mjs <graded-folder> <out-folder> [names...]
import { removeBackground } from '@imgly/background-removal-node';
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
import { basename, extname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CANVAS = 1200, PRODUCT_MAX = Math.round(CANVAS * 0.78), BED = '#E0DED9';
const [, , inDir, outDir, ...only] = process.argv;
mkdirSync(resolve(outDir), { recursive: true });
let files = readdirSync(resolve(inDir)).filter((f) => /\.png$/i.test(f));
if (only.length) files = files.filter((f) => only.includes(basename(f, extname(f))));

for (const f of files) {
  const name = basename(f, extname(f));
  const blob = await removeBackground(pathToFileURL(join(resolve(inDir), f)).href);
  const cut = Buffer.from(await blob.arrayBuffer());
  const trimmed = await sharp(cut).trim().toBuffer();
  const product = await sharp(trimmed).resize(PRODUCT_MAX, PRODUCT_MAX, { fit: 'inside' }).toBuffer();
  const m = await sharp(product).metadata();
  const rx = Math.round(m.width * 0.42), ry = Math.round(Math.max(18, m.height * 0.05));
  const top = Math.round((CANVAS - m.height) / 2) - 16;
  const sy = top + m.height - Math.round(ry * 0.6);
  const shadow = Buffer.from(`<svg width="${CANVAS}" height="${CANVAS}"><filter id="b"><feGaussianBlur stdDeviation="16"/></filter>
    <ellipse cx="${CANVAS / 2}" cy="${sy}" rx="${rx}" ry="${ry}" fill="rgb(40,36,30)" fill-opacity="0.18" filter="url(#b)"/></svg>`);
  const full = await sharp({ create: { width: CANVAS, height: CANVAS, channels: 3, background: BED } })
    .composite([{ input: shadow, top: 0, left: 0 }, { input: product, top, left: Math.round((CANVAS - m.width) / 2) }])
    .png().toBuffer();
  await sharp(full).webp({ quality: 86 }).toFile(join(resolve(outDir), `${name}.webp`));
  for (const s of [800, 480]) await sharp(full).resize(s, s).webp({ quality: 84 }).toFile(join(resolve(outDir), `${name}-${s}.webp`));
  console.log(`${name}: done`);
}
