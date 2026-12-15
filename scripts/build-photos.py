#!/usr/bin/env python3
"""Builds the served photo files from the 50 graded masters in public/images/img-NN.jpg:
AVIF and WebP at up to four widths each (public/images/v/img-NN-W.avif|webp), plus a tiny
inline preview, and writes src/photos.json for the site. Quality is chosen per file:
the first quality whose SSIM against the resized master reaches 0.96.
Usage: python3 scripts/build-photos.py [--force] [NN ...]"""
import io, json, sys
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'public/images', ROOT / 'public/images/v'
OUT.mkdir(exist_ok=True)
args = sys.argv[1:]; force = '--force' in args
only = {int(a) for a in args if a.isdigit()}
WIDTHS = [480, 800, 1200, 1600, 2400]
Q = {'avif': [50, 56, 62, 68, 74, 80, 86], 'webp': [72, 76, 80, 84, 88, 92]}
TARGET = 0.96

def box(a, k=8):
    c = a.cumsum(0).cumsum(1); c = np.pad(c, ((1, 0), (1, 0)))
    return (c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]) / (k * k)
def ssim(a, b):
    mx, my = box(a), box(b); vx = box(a * a) - mx ** 2; vy = box(b * b) - my ** 2; cv = box(a * b) - mx * my
    return float((((2 * mx * my + 6.5025) * (2 * cv + 58.5225)) / ((mx ** 2 + my ** 2 + 6.5025) * (vx + vy + 58.5225))).mean())
lum = lambda im: np.asarray(im.convert('L'), dtype=np.float64)
def enc(im, ext, q):
    b = io.BytesIO()
    im.save(b, 'AVIF' if ext == 'avif' else 'WEBP', quality=q, **({'speed': 6} if ext == 'avif' else {'method': 6}))
    return b.getvalue()

manifest = json.loads((ROOT / 'src/photos.json').read_text()) if (ROOT / 'src/photos.json').exists() else {}
total = 0
for n in range(1, 51):
    if only and n not in only: continue
    master = Image.open(SRC / f'img-{n:02d}.jpg').convert('RGB'); W, H = master.size
    ws = [w for w in WIDTHS if w < W * 0.92] + [W]
    entry = {'w': ws, 'h': H, 'W': W}
    for w in ws:
        im = master if w == W else master.resize((w, round(H * w / W)), Image.LANCZOS); ref = lum(im)
        for ext in ('avif', 'webp'):
            p = OUT / f'img-{n:02d}-{w}.{ext}'
            if p.exists() and not force: total += p.stat().st_size; continue
            for q in Q[ext]:
                data = enc(im, ext, q)
                if ssim(ref, lum(Image.open(io.BytesIO(data)))) >= TARGET: break
            p.write_bytes(data); total += len(data)
    t = master.copy(); t.thumbnail((24, 24)); b = io.BytesIO(); t.save(b, 'WEBP', quality=40)
    import base64; entry['lq'] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    manifest[str(n)] = entry
    print(n, ws, flush=True)
(ROOT / 'src/photos.json').write_text(json.dumps(manifest, separators=(',', ':')))
print('total', round(total / 1e6, 1), 'MB')
