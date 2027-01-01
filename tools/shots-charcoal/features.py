#!/usr/bin/env python3
"""Crop the windows that features.js and stills.js took into the small pictures on /features (img/look/f/, 1200 x 800).
Crops are x, y and width in the editor's own points; the height is always two thirds of the width."""
import pathlib, sys
from PIL import Image

SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/stills")
OUT = pathlib.Path(__file__).resolve().parents[2] / "img/look/f"
OUT.mkdir(parents=True, exist_ok=True)
CROPS = {
    "html": ("f-html", 190, 60, 760), "next": ("f-next", 70, 185, 720), "expo": ("f-expo", 70, 95, 880), "flutter": ("f-flutter", 330, 95, 830),
    "many": ("f-many", 60, 70, 840), "live": ("f-live", 80, 75, 690),
    "variants": ("f-variants", 600, 70, 820), "theme": ("theme", 60, 60, 900), "booleans": ("f-booleans-before", 330, 130, 700), "text": ("f-text", 590, 170, 840),
    "picture": ("f-picture", 570, 190, 860), "effects": ("f-effects", 570, 300, 860), "masks": ("f-masks", 60, 60, 960), "device": ("f-device", 660, 365, 770), "export": ("f-export", 560, 315, 870),
    "ask": ("ask", 400, 420, 700), "area": ("f-area", 470, 290, 850), "mcp": ("f-mcp", 335, 194, 770), "pill": ("f-pill", 830, 95, 600), "log": ("agent-log", 830, 60, 600), "told": ("f-told", 230, 50, 760),
    "controls": ("controls", 650, 60, 780), "check": ("f-check", 700, 380, 720), "taste": ("f-taste", 330, 340, 760), "chat": ("f-chat", 0, 25, 900),
    "cursors": ("f-cursors", 190, 110, 620), "comments": ("comments", 790, 60, 640), "sticky": ("f-sticky", 560, 110, 600), "share": ("f-share", 500, 62, 440), "versions": ("f-versions", 880, 64, 550), "team": ("f-team", 0, 30, 840),
    "code": ("f-code", 800, 60, 630), "styles": ("f-styles", 10, 60, 760), "step": ("f-step", 800, 60, 630), "quiet": ("f-quiet", 330, 400, 640), "templates": ("f-templates", 740, 420, 690), "repo": ("f-repo", 10, 60, 740),
}
for name, (still, x, y, w) in CROPS.items():
    src = SRC / f"{still}.png"
    if not src.exists():
        print("missing", still); continue
    h = w * 2 / 3
    im = Image.open(src).convert("RGB").crop(tuple(round(v * 2) for v in (x, y, x + w, y + h)))
    im.resize((1200, 800), Image.LANCZOS).save(OUT / f"{name}.webp", quality=84, method=5)
