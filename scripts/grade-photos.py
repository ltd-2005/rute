#!/usr/bin/env python3
"""Fills public/images/img-NN.jpg from a folder of generated photos and gives them
the site's look: muted, slightly warm colour, lifted blacks, soft whites and a
fine film grain. The dithered screen on top is drawn by CSS (see fx.css).
Only the leading number of each file name counts (7-lamp.jpg -> img-07.jpg).
Usage: python3 scripts/grade-photos.py <folder> [--margin 130] [--raw]
  --margin N  trims N px from every edge first (removes a generator's corner mark)
  --raw       skip the colour grade and grain"""
import re, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
args = sys.argv[1:]
src = Path(next(a for a in args if not a.startswith('--') and not a.isdigit()))
margin = int(args[args.index('--margin') + 1]) if '--margin' in args else 0
raw = '--raw' in args
data = (ROOT / 'src/data.ts').read_text()
ratios = {int(m[1]): int(m[2]) / int(m[3]) for m in re.finditer(r"I\((\d+), '(?:[^'\\]|\\.)*', '(\d+)/(\d+)'", data)}
LONG = 2400
rng = np.random.default_rng(7)

def grade(a):
    lum = (a @ np.array([0.2126, 0.7152, 0.0722]))[..., None]
    a = lum + (a - lum) * 0.58                        # mute the colour
    a = 0.105 + a * 0.83                              # lift blacks, soften whites
    shadow = np.clip(1 - lum * 1.6, 0, 1)             # warm charcoal shadows, oat highlights
    a += shadow * np.array([0.012, 0.006, -0.008]) + (1 - shadow) * np.array([0.010, 0.004, -0.014])
    h, w = a.shape[:2]                                # fine mono grain, a little clumped
    g = rng.normal(0, 1, (h // 2 + 1, w // 2 + 1)).repeat(2, 0).repeat(2, 1)[:h, :w]
    g = 0.6 * g + 0.4 * rng.normal(0, 1, (h, w))
    a += (g * 0.022 * (0.6 + 0.4 * np.sin(np.pi * np.clip(lum[..., 0], 0, 1))))[..., None]
    return np.clip(a, 0, 1)

done = set()
for f in sorted(src.iterdir()):
    m = re.match(r'^\D*?(\d{1,2})(?!\d)', f.name)
    if not m or f.suffix.lower() not in ('.jpg', '.jpeg', '.png', '.webp'): continue
    n = int(m[1])
    if n not in ratios or n in done: continue
    im = Image.open(f).convert('RGB'); W, H = im.size
    im = im.crop((margin, margin, W - margin, H - margin)); W, H = im.size
    r = ratios[n]; w, h = (W, round(W / r)) if W / r <= H else (round(H * r), H)
    im = im.crop(((W - w) // 2, (H - h) // 2, (W - w) // 2 + w, (H - h) // 2 + h))
    s = min(1, LONG / max(w, h))
    if s < 1: im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
    if not raw: im = Image.fromarray((grade(np.asarray(im, dtype=np.float32) / 255) * 255 + 0.5).astype(np.uint8))
    im.save(ROOT / f'public/images/img-{n:02d}.jpg', quality=84, optimize=True, progressive=True)
    done.add(n); print(f.name, '->', f'img-{n:02d}.jpg', im.size)
print(len(done), 'photos.', 'Still placeholders:', sorted(set(ratios) - done) or 'none')
