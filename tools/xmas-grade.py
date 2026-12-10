"""Christmas 2026 product photos: grade Sam's real photos, no AI.

For each raw photo shot on the grey backdrop:
  1. White balance off the backdrop: sample the border, scale R/G/B so the
     backdrop reads neutral (removes the yellow/blue cast between shots).
  2. Exposure: scale so the backdrop's luminance lands on the bed tone
     #E0DED9, so every card sits on the same grey.
  3. Gentle S-curve + small saturation lift, so the reds/greens read.
  4. Square canvas on #E0DED9, product centred, 6% margin, 1200px.
     Writes .webp + -800 + -480 like the diary shots.

Usage: python tools/xmas-grade.py <in.jpg> [<in.jpg> ...] --out <dir>
Photos on a dark counter (01-05) are NOT for this script: backdrop sampling
assumes a light grey border.
"""
import sys, os, argparse
import numpy as np
from PIL import Image, ImageEnhance, ImageOps

BED = np.array([0xE0, 0xDE, 0xD9], dtype=np.float32)
SIZE = 1200


def border_sample(a, frac=0.06):
    h, w, _ = a.shape
    b = max(4, int(min(h, w) * frac))
    strips = [a[:b].reshape(-1, 3), a[-b:].reshape(-1, 3),
              a[:, :b].reshape(-1, 3), a[:, -b:].reshape(-1, 3)]
    px = np.concatenate(strips)
    # drop the darkest/brightest 20% so shadows and hot spots don't skew it
    lum = px.mean(1)
    lo, hi = np.percentile(lum, [20, 80])
    return np.median(px[(lum >= lo) & (lum <= hi)], axis=0)


def grade(path):
    im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    a = np.asarray(im).astype(np.float32)
    bg = border_sample(a)
    # per-channel gain that maps the backdrop onto the bed colour
    gain = BED / np.maximum(bg, 1)
    gain = np.clip(gain, 0.7, 1.8)
    a = np.clip(a * gain, 0, 255)
    # S-curve on 0..1
    x = a / 255.0
    x = x + 0.12 * (x - 0.5) * (1 - np.abs(2 * x - 1))  # mild contrast, keeps ends
    a = np.clip(x * 255, 0, 255).astype(np.uint8)
    out = Image.fromarray(a)
    out = ImageEnhance.Color(out).enhance(1.10)
    return out, bg, gain


def crop_to_product(im, margin=0.14):
    """Bounding box of everything that isn't backdrop, plus a margin."""
    a = np.asarray(im).astype(np.float32)
    d = np.sqrt(((a - BED) ** 2).sum(2))
    mask = d > 34
    # ignore specks: need a few pixels per row/col
    rows = np.where(mask.sum(1) > max(3, mask.shape[1] * 0.004))[0]
    cols = np.where(mask.sum(0) > max(3, mask.shape[0] * 0.004))[0]
    if len(rows) == 0 or len(cols) == 0:
        return im
    t, b, l, r = rows[0], rows[-1], cols[0], cols[-1]
    m = int(max(b - t, r - l) * margin)
    W, H = im.size
    return im.crop((max(0, l - m), max(0, t - m), min(W, r + m), min(H, b + m)))


def square(im):
    im = crop_to_product(im)
    w, h = im.size
    side = max(w, h)
    canvas = Image.new('RGB', (side, side), tuple(int(c) for c in BED))
    # feathered alpha so the photo's own backdrop fades into the flat bed (no seam)
    f = max(8, int(min(w, h) * 0.08))
    yy, xx = np.mgrid[0:h, 0:w]
    edge = np.minimum.reduce([xx, w - 1 - xx, yy, h - 1 - yy]).astype(np.float32)
    alpha = np.clip(edge / f, 0, 1)
    alpha = (alpha * alpha * (3 - 2 * alpha) * 255).astype(np.uint8)  # smoothstep
    canvas.paste(im, ((side - w) // 2, (side - h) // 2), Image.fromarray(alpha, 'L'))
    return canvas.resize((SIZE, SIZE), Image.LANCZOS)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('files', nargs='+')
    ap.add_argument('--out', required=True)
    ap.add_argument('--flat', action='store_true', help='write graded full frame PNG only (for cutout step)')
    args = ap.parse_args()
    os.makedirs(args.out, exist_ok=True)
    for f in args.files:
        name = os.path.splitext(os.path.basename(f))[0]
        g, bg, gain = grade(f)
        if args.flat:
            g.save(os.path.join(args.out, name + '.png'))
            print(f'{name}: graded'); continue
        sq = square(g)
        sq.save(os.path.join(args.out, name + '.webp'), quality=86)
        for s in (800, 480):
            sq.resize((s, s), Image.LANCZOS).save(
                os.path.join(args.out, f'{name}-{s}.webp'), quality=84)
        print(f'{name}: backdrop {bg.round().astype(int).tolist()} gain {gain.round(2).tolist()}')


if __name__ == '__main__':
    main()
