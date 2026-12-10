"""Convert a ChatGPT hero PNG (Downloads) to the site's hero sizes.
Usage: python tools/xmas-hero.py <slug>   e.g. merry -> reads Downloads/sp-hero-xmas-merry(.png|-mobile.png)
Keeps the source PNGs in research/hero-references/christmas-2026/."""
import sys, os, shutil, subprocess
from PIL import Image
slug = sys.argv[1]
dl = os.path.expanduser('~/Downloads'); keep = 'research/hero-references/christmas-2026'
os.makedirs(keep, exist_ok=True)
for suffix, size in [('', (1920, 640)), ('-mobile', (1125, 500))]:
    src = f'{dl}/sp-hero-xmas-{slug}{suffix}.png'
    saved = os.path.join(keep, os.path.basename(src))
    if os.path.exists(src):
        shutil.copy(src, saved)
    if not os.path.exists(saved):
        sys.exit(f'missing {saved}')
    with Image.open(saved) as im:
        w, h = im.size
    tw, th = size
    r = tw / th
    crop_width, crop_height = (int(h * r), h) if w / h > r else (w, int(w / r))
    out = f'public/hero/hero-xmas-{slug}{suffix}.webp'
    subprocess.run([
        'ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', saved, '-frames:v', '1',
        '-vf', f'crop={crop_width}:{crop_height},scale={tw}:{th}:flags=lanczos',
        '-c:v', 'libwebp', '-quality', '80', '-compression_level', '6', out,
    ], check=True)
    print(out, os.path.getsize(out) // 1024, 'KB')
