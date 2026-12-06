# stdin: raw rgb24 frames 640x360 -> stdout: recoloured (deep blue ground, cream lines)
import sys, numpy as np
W, H = 640, 360
deep = np.array([29, 59, 94], float); cream = np.array([251, 244, 219], float)
inp, out = sys.stdin.buffer, sys.stdout.buffer
while True:
    buf = inp.read(W * H * 3)
    if len(buf) < W * H * 3: break
    a = np.frombuffer(buf, np.uint8).reshape(H, W, 3).astype(float)
    t = np.clip((a[..., 2] - 65) / 24, 0, 1)[..., None] * 0.85
    out.write((deep * (1 - t) + cream * t).astype(np.uint8).tobytes())
