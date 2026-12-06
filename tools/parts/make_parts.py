"""Turn part renders/photos into the two background styles used on the site.

  <name>-red.webp   red linocut: solid red silhouette with cream carved edge lines
  <name>-line.webp  cream line drawing: outline plus inner edges, transparent

usage: python3 make_parts.py <out_dir> name=path[:mask] [name=path[:mask] ...]
  path  an image with a transparent background, or any image plus a mask (white = keep)
        made by tools/cutouts/objectmask.swift
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter, ImageChops

RED, CREAM = (221, 17, 10, 255), (251, 244, 219, 255)
MAX = 440  # px; shown at about half this, so it stays sharp on retina screens


def load(spec):
    path, _, mask = spec.partition(':')
    im = Image.open(path).convert('RGBA')
    if mask:
        im.putalpha(Image.open(mask).convert('L').resize(im.size))
    bbox = im.getchannel('A').point(lambda v: 255 if v > 200 else 0).getbbox()
    im = im.crop(bbox)
    im.thumbnail((MAX, MAX), Image.LANCZOS)
    return im


def solid(im):
    # drop baked-in soft shadows (low alpha) and fill small holes
    return im.getchannel('A').point(lambda v: 255 if v > 200 else 0).filter(ImageFilter.MedianFilter(3))


def linocut(im):
    m = solid(im)
    g = ImageOps.grayscale(im.convert('RGB'))
    edges = g.filter(ImageFilter.GaussianBlur(1)).filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 16 else 0)
    highs = g.point(lambda v: 255 if v > 205 else 0)
    carve = ImageChops.multiply(ImageChops.lighter(edges.filter(ImageFilter.MaxFilter(3)), highs), m.filter(ImageFilter.MinFilter(5)))
    out = Image.new('RGBA', im.size, (0, 0, 0, 0))
    out.paste(Image.new('RGBA', im.size, RED), (0, 0), m)
    out.paste(Image.new('RGBA', im.size, CREAM), (0, 0), carve)
    return out


def line(im):
    m = solid(im)
    g = ImageOps.grayscale(im.convert('RGB'))
    inner = g.filter(ImageFilter.GaussianBlur(1.2)).filter(ImageFilter.FIND_EDGES).point(lambda v: 255 if v > 22 else 0)
    inner = ImageChops.multiply(inner, m.filter(ImageFilter.MinFilter(7)))
    outline = ImageChops.subtract(m.filter(ImageFilter.MaxFilter(5)), m.filter(ImageFilter.MinFilter(3)))
    strokes = ImageChops.lighter(inner, outline).filter(ImageFilter.MaxFilter(3))
    out = Image.new('RGBA', im.size, (0, 0, 0, 0))
    out.paste(Image.new('RGBA', im.size, CREAM), (0, 0), strokes)
    return out


out_dir = Path(sys.argv[1]); out_dir.mkdir(parents=True, exist_ok=True)
for arg in sys.argv[2:]:
    name, _, spec = arg.partition('=')
    im = load(spec)
    linocut(im).save(out_dir / f'{name}-red.webp', quality=86, alpha_quality=90, method=6)
    line(im).save(out_dir / f'{name}-line.webp', quality=86, alpha_quality=90, method=6)
    print(name, im.size)
