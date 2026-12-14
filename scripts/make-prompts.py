#!/usr/bin/env python3
"""Builds docs/image-prompts.md from src/data.ts (labels, ratios, tints, BATCHES),
a crop list measured on the built site (crops.txt) and the per-photo text in
prompts_spec.py. Usage: python3 scripts/make-prompts.py crops.txt prompts_spec.py"""
import re, sys, runpy, unicodedata
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
data = (ROOT / 'src/data.ts').read_text()
crops_txt, spec_py = sys.argv[1], sys.argv[2]
S = runpy.run_path(spec_py)['S']

imgs = {}
for m in re.finditer(r"I\((\d+), '((?:[^'\\]|\\.)*)', '(\d+)/(\d+)', \['(#\w+)', '(#\w+)'\]\)", data):
    n = int(m[1]); imgs[n] = dict(label=m[2].replace("\\'", "'"), rw=int(m[3]), rh=int(m[4]), top=m[5], bot=m[6])
batches = [dict(name=m[1], a=int(m[2]), b=int(m[3]), note=m[4]) for m in re.finditer(
    r"\{ name: '([^']+)', from: (\d+), to: (\d+), note: '([^']+)' \}", data)]
assert len(imgs) == 50 and len(S) == 50 and batches[-1]['b'] == 50, (len(imgs), len(S))

PAGES = dict(index='home page', story='Our story', workshop='Workshop', collections='Collections', product='Product',
             rooms='Rooms', journal='Journal', article='Journal story', services='Services', showrooms='Showrooms',
             sustainability='Sustainability', gallery='Gallery', contact='Contact')
KIND = dict(hero='full-screen hero', frame='photo frame', pill='small photo pill inside a scrolling headline',
            thumb='square thumbnail', footer='slow-moving footer background', **{'card-hover': 'hover preview card'})
crops = {}
for line in Path(crops_txt).read_text().splitlines():
    n, rest = line.split(' ', 1); out = []
    for part in rest.split(' | '):
        page, kind, r = part.strip().split(':'); mob = r.endswith('m'); r = float(r.rstrip('m'))
        if r > 0: out.append((page, kind, r, mob))
    crops[int(n)] = out

HEAD = {}
for m in re.finditer(r"marquee\(\[(.*?)\], \{ label: '([^']+)'", (ROOT / 'src/pages/home.ts').read_text()):
    words = [w.strip(" '") for w in m[1].split(',')]
    text = '"' + ' '.join(w for w in words if not w.isdigit()) + '"'
    for w in words:
        if w.isdigit(): HEAD.setdefault(int(w), []).append(text)
sh = (ROOT / 'src/pages/shared.ts').read_text()
mqw = re.search(r"MQ_WORDS = \[(.*?)\]", sh)[1].replace("'", '').split(', ')
for n in map(int, re.search(r"MQ_PILLS = \[(.*?)\]", sh)[1].split(', ')):
    HEAD.setdefault(n, []).append('the page-end marquees of short words such as ' + ', '.join('"%s"' % x for x in mqw[:6]))

SIZE = {(16, 9): '5760 x 3240', (4, 5): '4800 x 6000', (3, 2): '6000 x 4000', (21, 9): '7000 x 3000', (1, 1): '5000 x 5000'}
ORI = {(16, 9): 'landscape', (4, 5): 'portrait', (3, 2): 'landscape', (21, 9): 'wide panoramic landscape', (1, 1): 'square'}
PEOPLE = {k for k, v in S.items() if v['people']}

STYLE = ("STYLE: realistic documentary interior and craft photography for a small Norwegian furniture workshop, shot on a "
 "full-frame camera with a prime lens in natural light, like a quiet editorial picture in a Scandinavian design magazine. "
 "Norwegian west-coast light: soft, low-contrast, cool daylight with gentle warm accents from lamps and wood. Muted warm "
 "palette of charcoal, warm grey, pale oak, oat linen and moss green; colours true to life and slightly desaturated, with "
 "no strong colour grade. Fine natural film-like grain, true textures (wood grain, wool fibres, plaster, dust, scuffs), "
 "real optical depth of field with gentle focus falloff, accurate perspective with straight verticals. Believable as a real, "
 "unretouched photograph taken by a working photographer: no AI look, no plastic or waxy surfaces, no glossy CGI render, "
 "no teal-and-orange grade, no artificial hyper-sharpness.")
EDGE = ("EDGE TO EDGE: the photograph fills the whole canvas to all four edges, with no border, frame, mat, rounded corners, "
 "drop shadow, letterbox bars, vignette box, watermark, logo, signature, sparkle or text in any corner, and it is never a "
 "photo of a printed, framed or on-screen picture.")
TEXT = "No readable text, letters, numbers, signage or logos anywhere; anything that would carry text is blank or turned away."
AVOID = ("Avoid: symmetry, mirrored halves, centred subjects, matching pairs, tidy rows, one-point straight-on views, a "
 "catalogue-perfect or showroom-staged look, borders, frames, mats, rounded corners, drop shadows, letterbox bars, vignette "
 "boxes, watermarks, logos, text, letters, signage, sparkles, photos of printed pictures, CGI or 3D-render look, plastic or "
 "waxy textures, oversaturation, HDR, heavy vignetting, lens flare, tilted verticals, AI artefacts, warped or melted wood "
 "joints, impossible furniture legs, extra or fused fingers, garbled shapes.")

def slug(s, k=7):
    s = s.replace('ø', 'o').replace('Ø', 'O').replace('å', 'a').replace('æ', 'ae')
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'^journal: ', '', s)
    ws = re.findall(r'[a-z0-9]+', s)[:k]
    while ws and ws[-1] in ('in', 'and', 'the', 'a', 'on', 'of', 'with', 'to', 'by', 'from', 'at', 'one'): ws.pop()
    return '-'.join(ws)

def pct(x): return f'{round(x * 100)}%'

def crop_text(n):
    I = imgs[n]; R = I['rw'] / I['rh']; uses = {}; places = []
    for page, kind, r, mob in crops[n]:
        if PAGES[page] not in places: places.append(PAGES[page])
        key = (kind, round(r, 2)); uses.setdefault(key, set()).add('phones' if mob else 'desktop')
    parts = []; wmin = hmin = 1.0
    for (kind, r), dev in sorted(uses.items(), key=lambda x: x[0][1]):
        if abs(r - R) / R < 0.03: keep = 'the full frame'
        elif r < R: f = r / R; wmin = min(wmin, f); keep = f'the middle {pct(f)} of the width'
        else: f = R / r; hmin = min(hmin, f); keep = f'the middle {pct(f)} of the height'
        d = ' and '.join(sorted(dev)) if len(dev) == 1 else 'desktop and phones'
        parts.append(f'a {r:.2f}:1 {KIND[kind]} on {d} (keeps {keep})')
    return places, parts, wmin, hmin

def prompt(n):
    I, P = imgs[n], S[n]; ar = (I['rw'], I['rh'])
    places, parts, wmin, hmin = crop_text(n)
    safe = []
    if wmin < 0.999: safe.append(f'the tallest crop keeps only the middle {pct(wmin)} of the width')
    if hmin < 0.999: safe.append(f'the widest crop keeps only the middle {pct(hmin)} of the height')
    pill = n in HEAD
    t = [f"A realistic photograph. {P['subject']}",
         f"COMPOSITION: {P['comp']}" + ('' if n == 1 else " Keep the main subject within the middle half of the frame but slightly off the centre line, "
         "with small real-life imperfections (a slightly crooked object, an unmade corner, uneven light) so nothing looks staged."),
         f"LIGHT: {P['light']}",
         "CROPS: the website shows this one picture in several shapes: " + '; '.join(parts) + '. ' +
         ('So ' + ' and '.join(safe) + ': keep the most important part of the subject close to the middle, and let the outer edges hold only calm, unimportant detail.' if safe else
          'Keep the outer edges calm.')]
    if pill:
        heads = '; and in '.join(sorted(set(HEAD[n])))
        t.append(f"PILL: it also appears as a tiny rounded pill between the words of a scrolling headline, in {heads}. So the "
                 "middle horizontal band must hold one bold, simple, instantly readable shape with clear contrast, and no people.")
    if P.get('extra'): t.append(P['extra'])
    t.append(f"COLOUR: overall tones running from about {I['top']} at the top to about {I['bot']} at the bottom.")
    t.append(f"PEOPLE: {P['people']} Faces are never visible: no portraits, no one looks toward the camera, no blurred faces; "
             "the person is seen from behind, from the side at a distance, or cropped at the shoulders." if P['people'] else
             "PEOPLE: no people anywhere in the frame, and no faces, hands or reflections of people.")
    t += [STYLE, EDGE, TEXT,
          f"OUTPUT: {I['rw']}:{I['rh']} {ORI[ar]}, {SIZE[ar]} pixels, highest quality and highest resolution setting, "
          "sharp where it matters, clean natural detail with no upscaling smear, saved as a high-quality JPEG in sRGB.",
          AVOID]
    return places, '\n\n'.join(t)

o = []
w = o.append
w('# RUTE: image prompts for all 50 photos\n')
w(f'The site uses exactly {len(imgs)} different photos, numbered 1 to {len(imgs)}. Each number below is one photo slot '
  '(`public/images/img-NN.jpg`) and each prompt is complete on its own: the shared style, the crops, the light, the people rule, '
  'the edges and the output size are written into every prompt, so you can copy one block into any generator without '
  'reading the rest of this file. Paste only the text inside the grey block.\n')
w('## How the pictures are cropped\n')
w('The site never shows a photo at only one shape. The same file is cropped by the layout into tall tiles (4:5), wide frames '
  '(3:2), wide strips (21:9), square thumbnails, thin accordion slivers on the home page (about 0.22:1 on desktop) and tiny '
  'pills (about 2.1:1) that sit between the words of the scrolling headlines. Every crop keeps the middle of the picture. '
  'That is why each prompt lists its crops, says how much of the frame the tightest crop keeps, and asks for the subject '
  'in the middle half, slightly off centre. When a result puts the subject near an edge, regenerate it.\n')
w('## Batches\n')
w('Photos are numbered in batch order, so each batch is one unbroken run of numbers. Generate each batch in one sitting '
  'with the same tool, model, version and settings. Make the first photo of a batch, pick the best result, then use it as '
  'a style or image reference for the rest of that batch (text alone will not keep a room, a building or a studio the same). '
  'Use a new seed for every photo.\n')
w('| Batch | Photos | What must match |\n|---|---|---|')
for i, b in enumerate(batches, 1):
    w(f"| {i}. {b['name']} | {b['a']}{'' if b['a']==b['b'] else ' to ' + str(b['b'])} | {b['note']} |")
w('')
pp = sorted(PEOPLE)
w(f"People appear in {len(pp)} of the 50 photos ({', '.join(map(str, pp))}), always from behind, from the side at a distance "
  'or cropped at the shoulders. No faces, no portraits. None of these is used as a headline pill.\n')
w('## Rules for the edges\n')
w('Every picture must fill the canvas to all four edges: no white or coloured border, frame, mat, rounded corners, drop '
  'shadow, letterbox bars, vignette box, watermark, logo, sparkle or text in a corner, and never a photo of a printed or '
  'framed picture. Each prompt repeats this. A generator\'s own corner watermark or badge cannot be removed by a prompt: '
  'regenerate, or use a tool or plan that does not add one, and do not save that file. As a safety net, the import script '
  '(`npm run photos -- --trim`) cuts away a plain flat-colour border if one slips through.\n')
w('## Tool settings\n')
w('Midjourney: add `--ar 4:5 --style raw --q 2 --no text, logo, watermark, border, frame` (with the ratio from the prompt). '
  'Other tools: choose the ratio from the OUTPUT line, the highest quality and resolution available, and turn off any '
  '"enhance", "beautify" or style presets. If the tool tops out below the OUTPUT size, generate at its largest size and upscale '
  'once with a photographic (not painterly) upscaler.\n')
w('## File names\n')
w('Name every file with its number first, then a short slug, for example `' + f"{1}-{slug(imgs[1]['label'])}.jpg" + '` or `'
  + f"{44}-{slug(imgs[44]['label'])}.jpg" + '`. The number is the slot: photo 7 becomes `img-07.jpg` on the site. '
  'Put all files in one folder and run `npm run photos -- <folder>`; the script reads only the leading number, so '
  '`7-lamp.png`, `07 lamp.webp` and `img-07.jpg` all work.\n')
w('| # | File name | Ratio | Output |\n|---|---|---|---|')
for n in range(1, 51):
    I = imgs[n]; w(f"| {n} | `{n}-{slug(I['label'])}.jpg` | {I['rw']}:{I['rh']} | {SIZE[(I['rw'], I['rh'])]} |")
w('')
for i, b in enumerate(batches, 1):
    rng = f"photo {b['a']}" if b['a'] == b['b'] else f"photos {b['a']} to {b['b']}"
    w(f"# Batch {i}: {b['name']} ({rng})\n")
    w(b['note'] + '\n')
    for n in range(b['a'], b['b'] + 1):
        places, text = prompt(n); I = imgs[n]
        w(f"### {n}. {I['label']}\n")
        same = [str(k) for k in range(b['a'], b['b'] + 1) if k != n]
        w(f"File: `{n}-{slug(I['label'])}.jpg`. Used on: {', '.join(places)}. Generate at {I['rw']}:{I['rh']}."
          + (f" Same batch as: {', '.join(same)}." if same else '') + '\n')
        w('```text\n' + text + '\n```\n')
(ROOT / 'docs').mkdir(exist_ok=True)
(ROOT / 'docs/image-prompts.md').write_text('\n'.join(o))
print('ok', len(o))
