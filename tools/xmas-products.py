"""Christmas 2026: products-draft.json -> src/data/products/2NN-xmas-*.json + public images.

Only photos whose final shot exists in asset-inbox/christmas-2026/final/ are written, so a
product never goes live without a checked photo. Prices only where Claude verified Sam's shelf
label (mrp/price fields in the draft). Run from the repo root:  python tools/xmas-products.py
"""
import json, os, re, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INBOX = os.path.join(ROOT, 'asset-inbox', 'christmas-2026')
FINAL = os.path.join(INBOX, 'final')
PUB = os.path.join(ROOT, 'public', 'christmas-2026')
OUT = os.path.join(ROOT, 'src', 'data', 'products')

GROUP = {
    'Decorations': 'decorations', 'Figurines': 'figurines', 'Tree ornaments': 'ornaments',
    'Wreaths & garlands': 'wreaths', 'Gift bags & wrap': 'wrap', 'Ribbons': 'wrap',
    'Party & dress-up': 'party', 'Wall stickers': 'party', 'Other': 'party',
}

def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')[:40]

draft = json.load(open(os.path.join(INBOX, 'products-draft.json'), encoding='utf8'))
os.makedirs(PUB, exist_ok=True)
for f in os.listdir(OUT):
    if re.match(r'2\d\d-xmas-', f):
        os.remove(os.path.join(OUT, f))

n = 0
for d in draft:
    num = int(d['photo'].split('-')[1])
    base = d['photo']
    if not os.path.exists(os.path.join(FINAL, base + '.webp')):
        continue
    for suf in ('', '-800', '-480'):
        shutil.copy2(os.path.join(FINAL, base + suf + '.webp'), os.path.join(PUB, base + suf + '.webp'))
    p = {
        'id': 200 + num,
        'name': d['name'],
        'sourceDescription': d.get('label_text') or f'Sam photo {base}, 8 Dec 2026',
        'brand': '',
        'brandSource': 'none',
        'category': 'christmas',
        'group': GROUP.get(d['group'], 'decorations'),
        'unit': 'NOS',
        'image': f'/christmas-2026/{base}.webp',
        'newArrival': False,
    }
    # No prices on the site (Abhinand, 10 Dec 2026): the site says "below MRP" and the card
    # shows "Get your below MRP price on WhatsApp". Prices read off shelf labels in photos
    # stay in the draft for reference only; a misread price on a live site is a promise.
    json.dump(p, open(os.path.join(OUT, f'{200 + num}-xmas-{slug(d["name"])}.json'), 'w', encoding='utf8'),
              indent=2, ensure_ascii=False)
    n += 1
print(f'{n} Christmas products written')
