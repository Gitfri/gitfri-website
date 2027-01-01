"""The painted panels behind merrowby's windows: soft brush strokes drawn from noise, nobody's picture. python3 tools/home/paint.py"""
import numpy as np
from PIL import Image, ImageFilter
from pathlib import Path
OUT = Path(__file__).resolve().parents[2] / "img/home"
W, H = 1600, 1000
def noise(r, sx, sy):
    n = r.random((max(2, H // sy) + 2, max(2, W // sx) + 2)).astype("f4")
    return np.asarray(Image.fromarray(n).resize((W, H), Image.BICUBIC))
def paint(name, seed, stops, lean):
    r = np.random.default_rng(seed)
    base = sum(noise(r, s, s) * a for s, a in ((420, 1), (200, .5), (90, .22)))
    ang = (noise(r, 500, 500) - .5) * 1.7 + lean
    dx, dy = np.cos(ang), np.sin(ang)
    grain = np.asarray(Image.fromarray((r.random((H, W)) * 255).astype("u1")).filter(ImageFilter.BoxBlur(2))).astype("f4")
    yy, xx = np.mgrid[0:H, 0:W].astype("f4")
    stroke = np.zeros((H, W), "f4"); pull = np.zeros((H, W), "f4"); K = 26
    for k in range(-K, K + 1):                      # smear along the direction of the brush
        x = np.clip(xx + dx * k * 2.1, 0, W - 1).astype(int); y = np.clip(yy + dy * k * 2.1, 0, H - 1).astype(int)
        stroke += grain[y, x]; pull += base[y, x]
    norm = lambda a: (a - a.min()) / (a.max() - a.min())
    st = norm(stroke) - .5; t = np.clip(norm(pull) * 1.1 - .05 + st * .34, 0, 1)
    c = np.array([[int(s[i:i + 2], 16) for i in (0, 2, 4)] for s in stops], "f4"); p = np.linspace(0, 1, len(c))
    img = np.stack([np.interp(t, p, c[:, i]) for i in range(3)], -1) + st[..., None] * 46
    Image.fromarray(np.clip(img, 0, 255).astype("u1")).filter(ImageFilter.GaussianBlur(.6)).save(OUT / f"{name}.webp", quality=74, method=6)
paint("paint-sea", 4, ["12283f", "1f5578", "5f95a8", "e3c27b", "e2703a", "f4dcb6"], .5)
paint("paint-dawn", 9, ["5b2a4c", "b4475a", "f0885a", "f8c98a", "fbe9cf"], -.35)
paint("paint-field", 21, ["1e3524", "4f7136", "a9b24a", "e9cf62", "f6ecc2"], 1.1)
paint("paint-night", 33, ["0c1024", "23295c", "5a4b9c", "c67fae", "f3cfc4"], -.8)
