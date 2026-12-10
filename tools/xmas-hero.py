"""Convert a ChatGPT hero PNG (Downloads) to the site's hero sizes.
Usage: python tools/xmas-hero.py <slug>   e.g. merry -> reads Downloads/sp-hero-xmas-merry(.png|-mobile.png)
Keeps the source PNGs in research/hero-references/christmas-2026/."""
import sys, os, shutil
from PIL import Image
slug = sys.argv[1]
dl = os.path.expanduser('~/Downloads'); keep = 'research/hero-references/christmas-2026'
os.makedirs(keep, exist_ok=True)
for suffix, size in [('', (1920, 640)), ('-mobile', (1125, 500))]:
    src = f'{dl}/sp-hero-xmas-{slug}{suffix}.png'
    if not os.path.exists(src): print('missing', src); continue
    shutil.copy(src, keep)
    im = Image.open(src).convert('RGB'); tw, th = size; r = tw / th; w, h = im.size
    if w / h > r: nw = int(h * r); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else: nh = int(w / r); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    out = f'public/hero/hero-xmas-{slug}{suffix}.webp'
    im.resize(size, Image.LANCZOS).save(out, quality=84); print(out, os.path.getsize(out) // 1024, 'KB')
