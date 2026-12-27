#!/usr/bin/env python3
"""Crops the stills from stills.js and more.js into the news email's pictures (936 px wide, 2x). Usage: email.py <out folder>"""
import os, pathlib, sys
from PIL import Image

SRC, OUT = pathlib.Path(os.environ.get("OUT", "/tmp/stills")), pathlib.Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)


def part(name, x, y, w, h):
    return Image.open(SRC / f"{name}.png").convert("RGB").crop((x * 2, y * 2, (x + w) * 2, (y + h) * 2))


def save(im, name):
    im = im.resize((936, round(im.height * 936 / im.width)), Image.LANCZOS)
    # The app's tests keep every email picture under 120 KB.
    for quality in range(88, 60, -2):
        im.save(OUT / f"{name}.jpg", quality=quality, optimize=True, progressive=True)
        if (OUT / f"{name}.jpg").stat().st_size < 118_000:
            break
    print(name, im.size, quality)


ask, work = part("toolbar-ask", 360, 826, 680, 66), part("toolbar-working", 360, 138, 680, 752)
both = Image.new("RGB", (ask.width, ask.height + 24 + work.height), (24, 24, 24))
both.paste(ask, (0, 0))
both.paste(work, (0, ask.height + 24))
save(both, "agent-look")
save(part("takes", 300, 336, 800, 306), "takes")
save(part("line", 440, 560, 540, 332), "line")
save(part("settings", 292, 152, 856, 596), "settings")
