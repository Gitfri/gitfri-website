#!/usr/bin/env python3
"""The site's background textures and keycaps, in charcoal: the shapes and dots of the colour ones in img/next/, with their
light and dark mapped to charcoal greys. Writes img/look/tex-*.webp and img/look/keys/*.webp."""
import pathlib
import numpy as np
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC, OUT = ROOT / "img/next", ROOT / "img/look"
(OUT / "keys").mkdir(parents=True, exist_ok=True)


def lum(im):
    return np.asarray(im.convert("L"), dtype=np.float32)


def texture(src, name, low, high, gamma=1.0):
    """Stretch the picture's own range of light over the greys low..high, with a little grain on top."""
    a = lum(Image.open(SRC / src))
    lo, hi = np.percentile(a, [1, 99])
    a = np.clip((a - lo) / (hi - lo), 0, 1) ** gamma * (high - low) + low
    a += np.random.default_rng(7).normal(0, 2.2, a.shape)
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).convert("RGB").save(OUT / f"{name}.webp", quality=80, method=5)


texture("bg-lime.webp", "tex-dots", 34, 74)
texture("bg-blue.webp", "tex-dots-deep", 30, 82)
texture("abstract.jpg", "tex-light", 26, 112, 1.35)
texture("pricing-cta-glow.webp", "tex-glow", 24, 120, 1.2)

# keycaps: the resting key turns charcoal with light letters; the pressed one is the cream key
for f in sorted((SRC / "keys").glob("*-unselected.webp")):
    im = Image.open(f).convert("RGBA")
    a, alpha = lum(im.convert("RGB")), np.asarray(im)[..., 3]
    h, w = a.shape
    ink = np.clip((130 - a) / 90, 0, 1)
    inside = np.zeros_like(a)
    inside[int(h * .2):int(h * .8), int(w * .12):int(w * .88)] = 1
    ink *= inside
    cap = np.clip(a * .36 - 14, 0, 255)
    face = float(np.percentile(cap[inside == 1], 60))
    out = np.where(ink > 0, face * (1 - ink) + 236 * ink, cap)
    Image.fromarray(np.dstack([out.astype(np.uint8)] * 3 + [alpha])).save(OUT / "keys" / f.name.replace("-unselected", "-off"), quality=88, method=5)
    im.save(OUT / "keys" / f.name.replace("-unselected", "-on"), quality=88, method=5)
