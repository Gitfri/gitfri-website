#!/usr/bin/env python3
"""Turn the stills in /tmp/stills (node stills.js) into the site's pictures in img/look/. Crops are in the editor's own
points (1440 x 900); every still is taken at twice that."""
import pathlib, sys
from PIL import Image

SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/tmp/stills")
OUT = pathlib.Path(__file__).resolve().parents[2] / "img/look"
# whole windows: name -> width
FULL = {"split": 2200, "agents-at-work": 2200, "agent-log": 2200, "board": 2200, "night-shift": 2000, "takes": 2200,
        "draw-and-ask": 2000, "device": 2000, "preview": 2000, "theme": 2000, "studio": 2200}
HERO = ["before"] + [f"{a}-{s}" for a in ("claude", "codex", "gemini") for s in ("working", "done")]
# parts of a window: name -> (still, x, y, width, height)
PARTS = {"panel-golive": ("go-live", 1060, 60, 360, 402), "panel-layout": ("auto-layout", 1150, 434, 276, 330), "panel-layers": ("layers", 66, 68, 246, 250),
         "win-device": ("device", 640, 96, 800, 500), "win-comments": ("comments", 820, 60, 620, 440),
         "part-line": ("line", 452, 612, 536, 280)}
# the home page's three steps from a repo to the canvas (node repo.js), already cropped: 440 x 300
REPO = ("repo-new", "repo-pick", "repo-canvas")
OUT.mkdir(parents=True, exist_ok=True)


def save(im, name, q=82):
    im.save(OUT / f"{name}.webp", quality=q, method=5)


if (SRC / "repo-new.png").exists():
    for n in REPO:
        save(Image.open(SRC / f"{n}.png").convert("RGB").resize((1320, 900), Image.LANCZOS), n, 86)
if not (SRC / "split.png").exists():
    sys.exit()  # only repo.js was run

for n, w in FULL.items():
    im = Image.open(SRC / f"{n}.png").convert("RGB")
    save(im.resize((w, round(im.height * w / im.width)), Image.LANCZOS), n)
for n in HERO:
    save(Image.open(SRC / f"hero-{n}.png").convert("RGB").resize((1800, 1125), Image.LANCZOS), f"hero-{n}")
for n, (s, x, y, w, h) in PARTS.items():
    save(Image.open(SRC / f"{s}.png").convert("RGB").crop((x * 2, y * 2, (x + w) * 2, (y + h) * 2)), n, 86)
