#!/usr/bin/env python3
"""Put the new gitfri.com header, footer and kit.css on the static pages.
Run from the repo root: python3 tools/site/restyle.py [files…]
Safe to run again: it swaps whatever header/footer is there for the current one."""
import re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
HEAD = (ROOT / "tools/site/header.html").read_text().strip()
FOOT = (ROOT / "tools/site/footer.html").read_text().strip()
PAGES = ["claude.html", "mcp.html", "privacy.html", "security.html", "support.html", "terms.html", "refunds.html",
         "visual-editor.html", "figma-to-code.html", "compare/figma.html", "pricing.html", "features.html", "demos.html"]
# pages with home.css: it already holds the header and footer rules, their nav has two more links,
# and the "start building" card stays off because it would cover the demos.
HOME = ["index.html", "how-it-works.html", "tutorials.html", "whats-new.html"]
HOME_HEAD = HEAD.replace('<a href="/demos">', '<a href="/how-it-works">how it works</a><a href="/tutorials">tutorials</a><a href="/demos">')
HOME_FOOT = FOOT[:FOOT.index('<aside class="gcta"')] + "</footer>"
CURRENT = {"how-it-works.html": "/how-it-works", "tutorials.html": "/tutorials", "mcp.html": "/mcp", "visual-editor.html": "/visual-editor", "pricing.html": "/pricing", "features.html": "/features", "demos.html": "/demos"}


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
    home = path.name in HOME and path.parent == ROOT
    head = HOME_HEAD if home else HEAD
    if current:
        head = head.replace(f'<a href="{current}">', f'<a href="{current}" aria-current="page">', 1)
    # the header starts with the --gz script; drop copies left by earlier runs so it isn't stacked
    s = re.sub(r'(?:<script>\(function\(\)\{var r=document\.documentElement;function f\(\)\{var w=r\.clientWidth;r\.style\.setProperty\("--gz".*?</script>)+(?=<header class="(?:nav|gnav)")', '', s, flags=re.S)
    s, n1 = re.subn(r'<header class="(?:nav|gnav)".*?</header>', lambda m: head, s, count=1, flags=re.S)
    s, n2 = re.subn(r'<footer( class="gfoot")?>.*?</footer>', lambda m: HOME_FOOT if home else FOOT, s, count=1, flags=re.S)
    assert n1 == 1 and n2 == 1, f"{path}: header {n1} footer {n2}"
    s = re.sub(r'<link rel="preload" href="/fonts/jetbrains-mono[^>]*>\n?', "", s)
    s = re.sub(r'<meta name="theme-color" content="[^"]*">', '<meta name="theme-color" content="#181818">', s)
    if not home and '/kit.css' not in s:
        s = s.replace("</head>", '<link rel="stylesheet" href="/kit.css">\n</head>', 1)
    if not home:
        s = tidy(s)
    path.write_text(s)
    return str(path.relative_to(ROOT))


if __name__ == "__main__":
    for p in sys.argv[1:] or PAGES + HOME:
        print("ok", restyle(ROOT / p, CURRENT.get(p)))
