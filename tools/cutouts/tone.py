"""Themed black-and-white cutout: photo + person mask -> toned RGBA cutout with a cream paper border.

usage: python3 tone.py <photo> <mask.png> <out.png> <mode: duo|tri> [max_side]
"""
import sys
from PIL import Image, ImageOps, ImageFilter, ImageChops

photo, mask_path, out, mode = sys.argv[1:5]
max_side = int(sys.argv[5]) if len(sys.argv) > 5 else 1400

DEEP, BLUE, CREAM = (29, 59, 94), (132, 180, 230), (251, 244, 219)

im = ImageOps.exif_transpose(Image.open(photo)).convert('RGB')
m = Image.open(mask_path).convert('L').resize(im.size)
# clean the mask edge: soften, then threshold, so the cut reads like scissors not fuzz
m = m.filter(ImageFilter.GaussianBlur(1.5)).point(lambda v: 255 if v > 120 else 0)
m = m.filter(ImageFilter.MedianFilter(5))
# keep only the main body: drop stray flecks smaller than 3% of the largest piece
import numpy as np
from scipy import ndimage
arr = np.array(m) > 0
lab, n = ndimage.label(arr)
if n > 1:
    sizes = ndimage.sum(arr, lab, range(1, n + 1))
    keep = [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * 0.03]
    arr = np.isin(lab, keep)
arr = ndimage.binary_fill_holes(arr)
m = Image.fromarray((arr * 255).astype('uint8'))

# tone: grey, contrast stretched on the person only, shadows lifted a little for faces
g = ImageOps.grayscale(im)
lo, hi = 255, 0
hist = g.histogram(mask=m)
total = sum(hist); acc = 0
for i, c in enumerate(hist):
    acc += c
    if acc > total * 0.01 and lo == 255: lo = i
    if acc > total * 0.995: hi = i; break
g = g.point(lambda v: max(0, min(255, int((v - lo) * 255 / max(1, hi - lo)))))
g = g.point(lambda v: int(255 * (v / 255) ** 0.8))
if mode == 'tri':
    toned = ImageOps.colorize(g, black=DEEP, white=CREAM, mid=BLUE, blackpoint=0, whitepoint=255, midpoint=140)
else:
    toned = ImageOps.colorize(g, black=DEEP, white=CREAM)

# cream paper border around the cut
b = max(6, round(min(im.size) * 0.014))
border = m.filter(ImageFilter.MaxFilter(b * 2 + 1)).filter(ImageFilter.GaussianBlur(1)).point(lambda v: 255 if v > 100 else 0)
outimg = Image.new('RGBA', im.size, (0, 0, 0, 0))
outimg.paste(Image.new('RGBA', im.size, CREAM + (255,)), (0, 0), border)
outimg.paste(toned.convert('RGBA'), (0, 0), m)
outimg = outimg.crop(border.getbbox())
outimg.thumbnail((max_side, max_side), Image.LANCZOS)
outimg.save(out, optimize=True)
print(out, outimg.size)
