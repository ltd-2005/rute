"""Bake the hero room's textures (plaster wall, oak floor) into public/models/.
usage: python3 scripts/room/bake-room-textures.py"""
import os
import numpy as np
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'public', 'models')
rng = np.random.default_rng(7)


def noise(w, h, cell):
    """smooth value noise: random grid upsampled bicubically, tiles because we wrap the grid"""
    gw, gh = max(2, w // cell), max(2, h // cell)
    g = rng.random((gh, gw)).astype(np.float32)
    g = np.pad(g, ((0, 1), (0, 1)), mode='wrap')
    im = Image.fromarray(g, 'F').resize((w + w // gw, h + h // gh), Image.BICUBIC)
    return np.asarray(im)[:h, :w]


def fbm(w, h, cells, amps):
    out = sum(a * noise(w, h, c) for c, a in zip(cells, amps))
    return (out - out.min()) / (out.max() - out.min())


def save(arr, name, q=86):
    Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8)).save(os.path.join(OUT, name), quality=q, method=6)
    print(name, os.path.getsize(os.path.join(OUT, name)) // 1024, 'KB')


# --- plaster wall: soft trowel blotches, a few crisp-edged patches, fine grain
W, H = 2048, 1024
blot = fbm(W, H, [512, 256, 96, 40], [1, .6, .35, .15])
patch = fbm(W, H, [300, 120, 50], [1, .5, .25])
edge = np.clip((patch - .56) * 9, 0, 1)  # trowelled patches with a soft rim
grain = rng.normal(0, 1, (H, W)).astype(np.float32)
fine = np.asarray(Image.fromarray(grain, 'F').resize((W, H)))
tone = 0.92 + 0.06 * blot + 0.025 * edge + 0.012 * fine
base = np.array([214, 209, 199], np.float32)  # warm off-white lime plaster
save(base[None, None, :] * tone[..., None], 'room-wall.webp')
height = 0.55 * blot + 0.35 * edge + 0.1 * (fine * .5 + .5)
bump = Image.fromarray((height * 255).astype(np.uint8)).resize((1024, 512), Image.LANCZOS)
bump.convert('RGB').save(os.path.join(OUT, 'room-wall-bump.webp'), quality=70, method=6)
print('room-wall-bump.webp', os.path.getsize(os.path.join(OUT, 'room-wall-bump.webp')) // 1024, 'KB')

# --- oak floor: pale limed oak, planks 1 of 8 across the texture, random butt joints
W = H = 2048
planks = 8
pw = W // planks
img = np.zeros((H, W, 3), np.float32)
# long grain along x: random rows stretched sideways, two scales
def streaks(div):
    r = rng.random((H, W // div)).astype(np.float32)
    return np.asarray(Image.fromarray(r, 'F').resize((W, H), Image.BICUBIC))
streak = 0.6 * streaks(96) + 0.4 * streaks(24)
streak = np.asarray(Image.fromarray(streak, 'F').resize((W, H // 2)).resize((W, H), Image.BICUBIC))
knots = fbm(W, H, [180, 60], [1, .4])
oak = np.array([186, 168, 146], np.float32)
for i in range(planks):
    y0, y1 = i * pw, (i + 1) * pw
    x = 0
    off = rng.integers(0, W)
    while x < W:
        L = int(rng.integers(W // 3, W // 1.4))
        tint = 1 + rng.normal(0, .028)
        warm = rng.normal(0, .01)
        sl = slice(y0, y1)
        xs = (np.arange(x, min(W, x + L)) + off) % W
        g = (streak[sl][:, xs] - .5) * .22 + knots[sl][:, xs] * .05
        col = oak * np.array([1 + warm, 1, 1 - warm]) * tint
        img[sl, xs] = col[None, None, :] * (0.93 + g[..., None])
        img[sl, xs[0]] *= 0.72  # butt joint
        x += L
    img[y0:y0 + 2] *= 0.7  # plank seam
save(img, 'room-floor.webp')
