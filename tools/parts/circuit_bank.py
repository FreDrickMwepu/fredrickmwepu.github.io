import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
src, out_img, out_mask, prev = sys.argv[1:5]
im = Image.open(src).convert('RGB').crop((400, 40, 1530, 700))   # the capacitor bank + 101 inductor
rgb = np.asarray(im).astype(np.float32)/255
r,g,b = rgb[...,0],rgb[...,1],rgb[...,2]
keep = ((g - np.maximum(r,b)) < 0.06) | ((r > g*1.15) & (r > 0.35))
bg = ndi.label(rgb.min(-1) > 0.86)[0]; bg = bg == bg[3,3]
keep &= ~ndi.binary_dilation(bg, iterations=4)
keep = ndi.binary_opening(keep, iterations=3); keep = ndi.binary_closing(keep, iterations=3); keep = ndi.binary_fill_holes(keep)
lab, n = ndi.label(keep); sizes = ndi.sum(keep, lab, range(1, n+1))
big = np.isin(lab, 1 + np.where(sizes > 9000)[0])
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:,0], lab[:,-1]]))) - {0}
big &= ~np.isin(lab, list(edge))
big = ndi.binary_opening(big, iterations=2)
print('blobs', ndi.label(big)[1])
im.save(out_img); Image.fromarray((big*255).astype(np.uint8)).save(out_mask)
p = im.convert('RGBA'); p.putalpha(Image.fromarray((big*255).astype(np.uint8))); p.thumbnail((700,700))
bgc = Image.new('RGBA', p.size, (132,180,230,255)); bgc.alpha_composite(p); bgc.save(prev)
