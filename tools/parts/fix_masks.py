import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
inbox, M = Path(sys.argv[1]), Path(sys.argv[2])
def L(p): return np.asarray(Image.open(p).convert('L')).astype(np.float32)
def save(a, n): Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(M/f'{n}.png')

# circuit: lift the components off the green board (keep non-green, sizeable blobs)
rgb = np.asarray(Image.open(inbox/'geralt-circuit-board-96597_1920.jpg').convert('RGB')).astype(np.float32)/255
r,g,b = rgb[...,0],rgb[...,1],rgb[...,2]
mx, mn = rgb.max(-1), rgb.min(-1); sat = (mx-mn)/(mx+1e-6)
green = (g >= r*1.08) & (g >= b*1.0) & (sat > 0.22)
keep = ~green
keep = ndi.binary_opening(keep, iterations=3); keep = ndi.binary_closing(keep, iterations=4); keep = ndi.binary_fill_holes(keep)
lab, n = ndi.label(keep); sizes = ndi.sum(keep, lab, range(1, n+1))
big = np.isin(lab, 1 + np.where(sizes > 2500)[0])
# drop blobs touching the image border (cut-off parts)
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:,0], lab[:,-1]]))) - {0}
big &= ~np.isin(lab, list(edge))
save(big*255.0, 'circuit')
print('circuit blobs', int(ndi.label(big)[1]))

# launch: cut the exhaust plumes below the pad
m = L(M/'launch.png'); ys = np.where(m.max(1) > 128)[0]; y0, y1 = ys[0], ys[-1]
m[int(y0 + 0.80*(y1-y0)):] = 0; save(m, 'launch')

# spaceship: keep the top and bottom craft, drop the middle one with the light beam
m = L(M/'spaceship.png'); lab, n = ndi.label(m > 128); sizes = ndi.sum(m > 128, lab, range(1, n+1))
order = sorted(range(1, n+1), key=lambda i: -sizes[i-1])[:3]
cy = {i: ndi.center_of_mass(lab == i)[0] for i in order}
top, mid, bot = sorted(order, key=lambda i: cy[i])
save(np.where(lab == top, m, 0), 'spaceship2'); save(np.where(lab == bot, m, 0), 'spaceship')

# diyrobot: cut the mirror reflection under the robot
m = L(M/'diyrobot.png'); ys = np.where(m.max(1) > 128)[0]; y0, y1 = ys[0], ys[-1]
m[int(y0 + 0.86*(y1-y0)):] = 0; save(m, 'diyrobot')

# shuttle2: drop the orange engine glow (bright warm, low blue)
rgb = np.asarray(Image.open(inbox/'nasa-imagery-space-shuttle-992_1920.jpg').convert('RGB')).astype(np.float32)
m = L(M/'shuttle2.png'); glow = (rgb[...,0] > 170) & (rgb[...,2] < rgb[...,0]*0.55)
ys = np.where(m.max(1) > 128)[0]; low = np.zeros_like(glow); low[int(ys[0] + 0.6*(ys[-1]-ys[0])):] = True
m[glow & low] = 0; m = ndi.binary_opening(m > 128, iterations=3)*255.0; save(m, 'shuttle2')
