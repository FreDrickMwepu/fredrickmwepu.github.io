"""Seamless, hand-drawn style wood-grain line pattern (original, generated, not traced).

The grain is the set of contour lines of a scalar field: a steady left-to-right ramp (so the
lines run vertically), bent by gentle periodic waves and pushed around oval "knots" that make
closed rings. Line width varies slowly (thick and thin strokes) and a few lines break, like a
carved stamp. Everything uses periodic maths, so the tile repeats without a seam.

usage: python3 woodgrain.py <out.webp> --rgb R,G,B --alpha A [--w 1000 --h 640 --lines 46 --knots 7
                            --width 2.6 --seed 3 --scale 2]
"""
import argparse
import numpy as np
from PIL import Image

p = argparse.ArgumentParser()
p.add_argument('out')
p.add_argument('--rgb', default='60,55,45')
p.add_argument('--alpha', type=float, default=1.0)
p.add_argument('--w', type=int, default=1000)      # tile size in CSS px
p.add_argument('--h', type=int, default=640)
p.add_argument('--lines', type=int, default=46)    # grain lines across the tile (must be an integer)
p.add_argument('--knots', type=int, default=7)
p.add_argument('--width', type=float, default=2.6) # average stroke width in CSS px
p.add_argument('--seed', type=int, default=3)
p.add_argument('--scale', type=int, default=2)     # pixel density (2 = sharp on retina)
a = p.parse_args()

rng = np.random.default_rng(a.seed)
W, H = a.w * a.scale, a.h * a.scale
y, x = np.mgrid[0:H, 0:W].astype(np.float64)
u, v = x / W, y / H                                 # 0..1, periodic coordinates


def pnoise(n_terms, max_k, amp):
    """Smooth periodic noise: a few random sine waves with integer frequencies."""
    out = np.zeros_like(u)
    for _ in range(n_terms):
        kx, ky = rng.integers(0, max_k + 1), rng.integers(1, max_k + 1)
        out += np.sin(2 * np.pi * (kx * u + ky * v) + rng.uniform(0, 2 * np.pi)) / (1 + 0.4 * (kx + ky))
    return out * amp / max(1e-9, np.abs(out).max())


# 1. base ramp + meander (in "line" units: one unit = one grain line)
field = a.lines * u + pnoise(7, 2, 2.2) + pnoise(5, 5, 0.12)

# 2. knots: tall ovals that lift the field so contours wrap around them as rings
for _ in range(a.knots):
    cx, cy = rng.uniform(0, 1), rng.uniform(0, 1)
    rx = rng.uniform(0.025, 0.055)
    ry = rx * rng.uniform(2.0, 3.0) * (W / H)
    dx = (u - cx + 0.5) % 1 - 0.5
    dy = (v - cy + 0.5) % 1 - 0.5
    d2 = (dx / rx) ** 2 + (dy / ry) ** 2
    lift = rng.uniform(2.6, 4.6) * (rx * a.lines) * np.exp(-d2)
    field += lift * rng.choice([-1, 1])

# 3. distance (px) to the nearest contour line
gy, gx = np.gradient(field)
grad = np.hypot(gx, gy) + 1e-9
frac = field - np.round(field)
dist = np.abs(frac) / grad

# 4. stroke width: slow thick/thin variation, every 4th line bolder
level = np.round(field).astype(int)
width = a.width * a.scale * (0.55 + 0.9 * (pnoise(5, 3, 0.5) + 0.5))
width *= np.where(level % 4 == 0, 1.55, 1.0)
alpha = np.clip(width / 2 - dist + 0.5, 0, 1)

# 5. a few carved breaks along the lines
breaks = pnoise(10, 9, 1.0)
alpha *= np.clip((breaks + 0.86) * 60, 0, 1)

r, g, b = (int(c) for c in a.rgb.split(','))
img = np.zeros((H, W, 4), dtype=np.uint8)
img[..., 0], img[..., 1], img[..., 2] = r, g, b
img[..., 3] = (alpha * 255 * a.alpha).astype(np.uint8)
Image.fromarray(img, 'RGBA').save(a.out, lossless=False, quality=82, alpha_quality=85, method=6)
print(a.out, W, 'x', H)
