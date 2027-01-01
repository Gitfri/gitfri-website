#!/usr/bin/env python3
"""Put the new gitfri.com header, footer and kit.css on the static pages.
Run from the repo root: python3 tools/site/restyle.py [files…]
Safe to run again: it swaps whatever header/footer is there for the current one."""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
HEAD = (ROOT / "tools/site/header.html").read_text().strip()
FOOT = (ROOT / "tools/site/footer.html").read_text().strip()
PAGES = ["claude.html", "mcp.html", "privacy.html", "security.html", "support.html", "terms.html", "refunds.html",
         "visual-editor.html", "figma-to-code.html", "compare/figma.html", "features.html", "demos.html"]
CURRENT = {"mcp.html": "/mcp", "visual-editor.html": "/visual-editor", "features.html": "/features", "demos.html": "/demos"}


def tidy(s: str) -> str:
    """drop the old terminal-style decorations from button labels and small print."""
    def btn(m):
        label = m.group(2).replace(" ↵", "").replace("↵", "").strip()
        if label.startswith("$ "):
            label = label[2:].replace("-", " ")
        if label == "get --started":
            label = "get started free"
        return m.group(1) + label + "<"
    s = re.sub(r'(<a class="btn[^"]*"[^>]*>)([^<]*)<', btn, s)
    s = s.replace("<small>// ", "<small>").replace('<p class="note"># ', '<p class="note">')
    s = s.replace('class="eyebrow">compare /figma', 'class="eyebrow">gitfri vs figma')
    return s


def restyle(path: pathlib.Path, current: str | None = None) -> str:
    s = path.read_text()
    head = HEAD
    if current:
        head = head.replace(f'<a href="{current}">', f'<a href="{current}" aria-current="page">', 1)
    # the header starts with the --gz script; drop copies left by earlier runs so it isn't stacked
    s = re.sub(r'(?:<script>\(function\(\)\{var r=document\.documentElement;function f\(\)\{var w=r\.clientWidth;r\.style\.setProperty\("--gz".*?</script>)+(?=<header class="(?:nav|gnav)")', '', s, flags=re.S)
    s, n1 = re.subn(r'<header class="(?:nav|gnav)".*?</header>', lambda m: head, s, count=1, flags=re.S)
    s, n2 = re.subn(r'<footer( class="gfoot")?>.*?</footer>', lambda m: FOOT, s, count=1, flags=re.S)
    assert n1 == 1 and n2 == 1, f"{path}: header {n1} footer {n2}"
    s = re.sub(r'<link rel="preload" href="/fonts/jetbrains-mono[^>]*>\n?', "", s)
    s = re.sub(r'<meta name="theme-color" content="[^"]*">', '<meta name="theme-color" content="#181818">', s)
    if '/kit.css' not in s:
        s = s.replace("</head>", '<link rel="stylesheet" href="/kit.css">\n</head>', 1)
    if '/in.js' not in s:
        s = s.replace('<link rel="stylesheet" href="/kit.css">', '<script src="/in.js"></script>\n<link rel="stylesheet" href="/kit.css">', 1)
    if '/system.css' not in s:
        s = s.replace('<link rel="stylesheet" href="/kit.css">', '<link rel="stylesheet" href="/kit.css">\n<link rel="stylesheet" href="/system.css">', 1)
    s = tidy(s)
    path.write_text(s)
    return str(path.relative_to(ROOT))


if __name__ == "__main__":
    for p in sys.argv[1:] or PAGES:
        print("ok", restyle(ROOT / p, CURRENT.get(p)))
