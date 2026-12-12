"""Christmas 2026: products-draft.json -> src/data/products/2NN-xmas-*.json + public images.

Only photos whose final shot exists in asset-inbox/christmas-2026/final/ are written.
Install FFmpeg with libwebp, then run from the repo root: python tools/xmas-products.py
"""
import json, os, re, subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INBOX = os.path.join(ROOT, 'asset-inbox', 'christmas-2026')
FINAL = os.path.join(INBOX, 'final')
PUB = os.path.join(ROOT, 'public', 'christmas-2026')
OUT = os.path.join(ROOT, 'src', 'data', 'products')

GROUP = {
    'Decorations': 'decorations', 'Figurines': 'figurines', 'Tree ornaments': 'ornaments',
    'Wreaths & garlands': 'wreaths', 'Gift bags & wrap': 'wrap', 'Ribbons': 'wrap',
    'Party & dress-up': 'party', 'Wall stickers': 'party', 'Other': 'party',
    'Candles': 'candles',
}

def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40]

draft = json.load(open(os.path.join(INBOX, 'products-draft.json'), encoding='utf8'))
os.makedirs(PUB, exist_ok=True)
records = {}
for d in draft:
    num = int(d['photo'].split('-')[1])
    base = d['photo']
    if not os.path.exists(os.path.join(FINAL, base + '.webp')):
        continue
    source = os.path.join(FINAL, base + '.webp')
    sizes = [(1200, '', 81), (800, '-800', 80), (480, '-480', 80)]
    if base == 'xmas-68':  # The square Christmas category tile also uses a 600w candidate.
        sizes.append((600, '-600', 80))
    for width, suffix, quality in sizes:
        output = os.path.join(PUB, base + suffix + '.webp')
        pending = output + '.tmp.webp'
        try:
            subprocess.run([
                'ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', source, '-frames:v', '1',
                '-vf', f'scale={width}:-2:flags=lanczos', '-c:v', 'libwebp',
                '-quality', str(quality), '-compression_level', '6', pending,
            ], check=True)
            os.replace(pending, output)
        finally:
            if os.path.exists(pending):
                os.remove(pending)
    p = {
        'id': 200 + num,
        'name': d['name'],
        'sourceDescription': d.get('label_text') or (f'Sam photo {base}, 12 Dec 2026' if num > 75 else f'Sam photo {base}, 8 Dec 2026'),
        'brand': d.get('brand') or '',
        'brandSource': 'photo' if d.get('brand') else 'none',
        'category': 'christmas',
        'group': GROUP.get(d['group'], 'decorations'),
        'unit': 'NOS',
        'image': f'/christmas-2026/{base}.webp',
        'newArrival': False,
    }
    # No prices on the site (Abhinand, 10 Dec 2026): the site says "below MRP" and the card
    # shows "Get your below MRP price on WhatsApp". Prices read off shelf labels in photos
    # stay in the draft for reference only; a misread price on a live site is a promise.
    records[f'{200 + num}-xmas-{slug(d["name"])}.json'] = p

if not records:
    raise SystemExit(f'No finished Christmas images found in {FINAL}')

for name, product in records.items():
    with open(os.path.join(OUT, name), 'w', encoding='utf8') as file:
        json.dump(product, file, indent=2, ensure_ascii=False)
for name in os.listdir(OUT):
    if re.fullmatch(r'2\d\d-xmas-.*\.json', name) and name not in records:
        os.remove(os.path.join(OUT, name))
print(f'{len(records)} Christmas products written')
