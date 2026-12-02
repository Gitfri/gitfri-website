import asyncio, os
from playwright.async_api import async_playwright
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '..', '..', 'img')
CSS = open(os.path.join(HERE, 'ui.css')).read()

ICON_HOME = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2.5 7.5 8 3l5.5 4.5V13a.5.5 0 0 1-.5.5H9.5V10h-3v3.5H3a.5.5 0 0 1-.5-.5z"/></svg>'
ICON_HIST = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2.5 8a5.5 5.5 0 1 0 1.6-3.9M2.5 2.5v2.5H5"/><path d="M8 5v3.2l2 1.3"/></svg>'

def top(view='Canvas', count=6, status='Saved', hist=False, compact=False, name='moonbake'):
    seg = ''.join(f'<span class="{"on" if v == view else ""}">{v}</span>' for v in ['Canvas', 'Split', 'Code'])
    stat = '' if compact else f'<span class="stat"><i></i>{status}</span>'
    return f'''<div class="top"><span class="home">{ICON_HOME}</span><span class="pico">/&gt;</span><span class="pname">{name}</span><span class="chev">▾</span>
<div class="seg">{seg}</div><div class="sp"></div>{stat}<span class="ib {'on' if hist else ''}">{ICON_HIST}</span>
<span class="share">Share</span><span class="golive">Go live <b>{count}</b></span><span class="av"></span></div>'''

def mode():
    return '<div class="mode"><span class="on">Design</span><span>Prototype</span><span class="pl">▶</span></div>'

def tools(comp=True):
    c = '<span class="div"></span><span class="comp">+ Component</span>' if comp else ''
    return f'''<div class="tools"><span class="on">➤</span><span>#</span><span>⛶</span><span>▢</span><span>✒︎</span><span>T</span><span>💬</span><span class="div"></span><span class="fri">/&gt;</span>{c}</div>'''

def zoom(p):
    return f'<div class="zoom"><span>⋯</span><span>−</span><span>{p}%</span><span>+</span><span>Fit</span></div>'

def flabel(x, y, w, name, size, code_on=False, right=True):
    return f'''<div class="flabel" style="left:{x}px;top:{y-18}px;width:{w}px"><span><b>{name}</b>{size} ▾</span>
{'<span class="r"><span>+ Size</span><span class="%s">Code</span><span>Open ↗</span></span>' % ('c' if code_on else '') if right else ''}</div>'''

def site(w, h, fs=26, sel=False, img=True, lab='h1 · Hero'):
    """the moonbake demo homepage, drawn at width w"""
    k = w / 300
    selhtml = ''
    if sel:
        selhtml = f'''<div class="selbox" data-l="{lab}" style="left:{14*k}px;top:{(42)*k+fs*0.0}px;width:{w-28*k}px;height:{fs*2.15}px"></div>'''
    return f'''<div class="site" style="width:{w}px;height:{h}px;position:relative;font-size:{8*k}px">
<div class="nav" style="font-size:{7.5*k}px;padding:{9*k}px {14*k}px"><b style="font-size:{10*k}px">moonbake</b><span>Menu</span><span>Visit</span><span class="o">Order</span></div>
<div class="hero" style="padding:{22*k}px {16*k}px 0"><h1 style="font-size:{fs}px">Bread worth<br><em>waking up for.</em></h1>
<p class="sub" style="font-size:{8*k}px">Sourdough, baked at 4am by people who love it.<br>Pick up on your way to anywhere.</p>
<div class="btns"><span style="font-size:{7.5*k}px;padding:{5*k}px {10*k}px">Order for pickup</span><span class="g" style="font-size:{7.5*k}px;padding:{5*k}px {10*k}px">See the menu</span></div>
{'<div class="img" style="height:%dpx"></div>' % (h*0.32) if img else ''}</div>{selhtml}</div>'''

def phone(w, h, stacked=True):
    k = w / 130
    plans = ''.join(f'''<div class="plan {'pop' if p=='Weekly' else ''}" style="font-size:{6*k}px;padding:{6*k}px;margin-bottom:{5*k}px"><b style="font-size:{7.5*k}px">{p}</b><div class="p" style="font-size:{13*k}px;margin:{2*k}px 0">{pr}</div>{d}</div>'''
                    for p, pr, d in [('Loaf', '€6', 'one loaf, any day'), ('Weekly', '€19', 'a loaf every saturday'), ('Family', '€34', 'two loaves + pastries')])
    return f'''<div class="site" style="width:{w}px;height:{h}px;position:relative">
<div class="nav" style="font-size:{6*k}px;padding:{7*k}px {9*k}px"><b style="font-size:{8*k}px">moonbake</b><span class="o">Order</span></div>
<div style="padding:{8*k}px {9*k}px"><h1 style="font-size:{14*k}px;margin-bottom:{7*k}px">Bread club</h1>{plans}</div></div>'''

def code(lines, hl=None, fname='index.html'):
    out = ''.join(f'<div class="l {"hl" if i+1 == hl else ""}"><u>{i+1}</u>{l}</div>' for i, l in enumerate(lines))
    return f'<div class="code"><div class="fn">{fname}</div><pre>{out}</pre></div>'

T = lambda n: f'<span class="t">{n}</span>'
A = lambda n: f'<span class="a">{n}</span>'
S = lambda n: f'<span class="s">"{n}"</span>'

HERO_CODE = [
    f'{T("&lt;section")} {A("class")}={S("hero")}{T("&gt;")}',
    f'  {T("&lt;h1")} {A("class")}={S("title")}{T("&gt;")}',
    f'    Bread worth {T("&lt;br&gt;")}',
    f'    {T("&lt;em&gt;")}waking up for.{T("&lt;/em&gt;")}',
    f'  {T("&lt;/h1&gt;")}',
    f'  {T("&lt;p")} {A("class")}={S("sub")}{T("&gt;")}',
    f'    Sourdough, baked at 4am by',
    f'    people who love it.',
    f'  {T("&lt;/p&gt;")}',
    f'  {T("&lt;div")} {A("class")}={S("btns")}{T("&gt;")}',
    f'    {T("&lt;a")} {A("href")}={S("/order")}{T("&gt;")}Order for',
    f'      pickup{T("&lt;/a&gt;")}',
    f'    {T("&lt;a")} {A("href")}={S("/menu")}{T("&gt;")}See the menu{T("&lt;/a&gt;")}',
    f'  {T("&lt;/div&gt;")}',
    f'{T("&lt;/section&gt;")}',
    '',
    f'<span class="cm">&lt;!-- edited on the canvas by maya --&gt;</span>',
]
CSS_CODE = [
    f'<span class="k">.title</span> {{',
    f'  {A("font-family")}: {S("New York")}, serif;',
    f'  {A("font-size")}: <span class="s">64px</span>;',
    f'  {A("line-height")}: <span class="s">1.02</span>;',
    f'  {A("letter-spacing")}: <span class="s">-0.02em</span>;',
    f'}}',
    f'<span class="k">.title em</span> {{ {A("color")}: <span class="s">#c0612f</span>; }}',
]

def layers_tree(sel='Hero'):
    rows = [(0, '▾', '▤', 'index.html', ''), (1, '▸', '▭', 'Nav', ''), (1, '▾', '▭', 'Hero', 'section'),
            (2, '', 'T', 'h1 · title', ''), (2, '', 'T', 'p · sub', ''), (2, '▸', '▭', 'btns', ''),
            (2, '', '▨', 'image', ''), (1, '▸', '▭', 'Menu', ''), (1, '▸', '▭', 'Bread club', ''),
            (1, '▸', '▭', 'Footer', ''), (0, '▸', '▤', 'menu.html', ''), (0, '▸', '▤', 'visit.html', '')]
    return '<div class="tree">' + ''.join(
        f'<div class="{"sel" if n.split(" ")[0]==sel else ""}" style="padding-left:{6+d*12}px"><i>{c}</i><i>{ic}</i>{n} <em>{e}</em></div>'
        for d, c, ic, n, e in rows) + '</div>'

def left(sel='Hero'):
    return f'''<div class="left"><div class="tabs"><span class="on">Layers</span><span>Assets</span></div>
<div class="find">⌕ Find layers (⌘F)</div>{layers_tree(sel)}</div>'''

def fri_empty(w):
    return f'''<div class="pnl" style="width:{w}px"><div class="ph"><span class="fi">/&gt;</span>Fri<span class="x">✕</span></div>
<div style="flex:1;padding:26px 18px;text-align:center"><span class="fi" style="width:34px;height:34px;border-radius:9px;font-size:14px;margin:0 auto 12px">/&gt;</span>
<p style="color:#b8b3aa;font-size:11.5px;line-height:1.55;margin-bottom:12px">Tell Fri what to make or change. It works on what you select — move around and keep talking — and you watch it happen on the canvas.</p>
<div class="chips"><span>Design a landing page hero</span><span>A pricing section with 3 plans</span><span>A mobile sign-in screen</span></div></div>
<div class="on-sel">On <b>the canvas</b> (nothing selected)</div><div class="msg">Message Fri…<span class="send">↑</span></div></div>'''

def fri_chat(w, small=False):
    return f'''<div class="pnl" style="width:{w}px"><div class="ph"><span class="fi">/&gt;</span>Fri<span class="x">✕</span></div>
<div style="flex:1;padding:12px;display:flex;flex-direction:column;gap:10px;overflow:hidden">
<div class="bub">make pricing work on my mum’s phone</div>
<div class="rep">On it. I’ll stack the plans on Phone 390 and make the buttons easier to tap.</div>
<div><div class="step"><i>✓</i>Bread club → vertical auto layout below 640</div>
<div class="step"><i>✓</i>Buttons 44px tall, text 16px</div>
<div class="step"><i>✓</i>Weekly plan moved to the top</div>
<div class="step run"><i>◌</i>Checking Tablet 768…</div></div></div>
<div class="on-sel">On <b>Bread club</b> (3 layers)</div><div class="msg">Message Fri…<span class="send">↑</span></div></div>'''

def inspector_page():
    return '''<div class="right"><h5>Page</h5><p class="lab">Background</p><div class="row"><div class="fld"><span><i class="sw" style="background:#141312"></i>141312</span><em>100 %</em></div></div></div>'''

def inspector_sel(w=220, pad=12):
    return f'''<div class="right" style="width:{w}px;padding:{pad}px"><h5>Text · h1.title</h5>
<p class="lab">Position</p><div class="row"><div class="fld">X <em>64</em></div><div class="fld">Y <em>148</em></div></div>
<div class="row"><div class="fld">W <em>Fill</em></div><div class="fld">H <em>Hug</em></div></div>
<div class="sec"><p class="lab">Text</p><div class="row"><div class="fld">New York<em>▾</em></div></div>
<div class="row"><div class="fld">Regular<em>▾</em></div><div class="fld">64<em>px</em></div></div>
<div class="row"><div class="fld">1.02<em>line</em></div><div class="fld">-2<em>%</em></div></div></div>
<div class="sec"><p class="lab">Fill</p><div class="row"><div class="fld"><span><i class="sw" style="background:#1d1c1a"></i>1D1C1A</span><em>100 %</em></div></div>
<div class="row"><div class="fld"><span><i class="sw" style="background:#c0612f"></i>em · C0612F</span><em>100 %</em></div></div></div>
<div class="sec"><p class="lab">Code</p><div class="row"><div class="fld" style="font:10px 'DejaVu Sans Mono',monospace;color:#a8cf8e">index.html:2</div></div></div></div>'''

def ed(w, h, inner):
    return f'<div class="shot"><div class="ed" style="width:{w}px;height:{h}px">{inner}</div></div>'

def cursor(x, y, name, color):
    return f'<div class="cur" style="left:{x}px;top:{y}px;color:{color}">➤<span style="background:{color}">{name}</span></div>'

# ---------------- scenes ----------------
S = {}

# feature 1: split view, design + code of the same hero
cw = 300
S['win-twoviews'] = ed(640, 400, top('Split', 4, compact=True) + f'''<div class="body">
<div class="canvas" style="width:{cw}px;flex:none">{mode()}
{flabel(20, 64, 262, 'index.html', 1280)}
<div class="frame" style="left:20px;top:64px;width:262px;height:270px">{site(262, 270, fs=27, sel=True)}</div>
{cursor(196, 120, 'maya', '#e0558a')}
<div class="zoom" style="bottom:10px;right:10px">−<span>42%</span>+</div></div>
{code(HERO_CODE, hl=2)}</div>''')

# feature 2: version history
S['win-history'] = ed(640, 400, top('Canvas', 6, hist=True, compact=True) + f'''<div class="body">
<div class="canvas">{mode()}
{flabel(24, 64, 330, 'index.html', 1280)}
<div class="frame" style="left:24px;top:64px;width:330px;height:300px">{site(330, 300, fs=31)}</div></div>
<div class="pnl" style="width:250px"><div class="ph">Version history<span class="x">✕</span></div>
<div style="padding:10px 12px;border-bottom:1px solid #2b2926"><div class="fld" style="margin-bottom:7px;color:#7d786f">Name this version (optional)</div>
<div style="background:#3b82f6;border-radius:7px;text-align:center;padding:7px;font-weight:500;font-size:11.5px">Save version</div>
<p style="color:#7d786f;font-size:10px;margin-top:7px;line-height:1.45">gitfri also saves a version automatically every 10 minutes while you edit.</p></div>
<div class="ver now"><i class="d"></i><div><b>Current draft</b><em>6 changes · canvas/landing</em></div></div>
<div class="ver"><i class="d"></i><div><b>bread club on phones</b><em>maya · 12 min ago</em></div></div>
<div class="ver"><i class="d"></i><div><b>Autosave</b><em>22 min ago</em></div></div>
<div class="ver"><i class="d"></i><div><b>new hero copy</b><em>you · 1 h ago</em></div></div>
<div class="ver"><i class="d"></i><div><b>Went live <span style="background:#1f3b2a;color:#7fe0a3;border-radius:999px;padding:1px 6px;font-size:9.5px;margin-left:4px">moonbake.com</span></b><em>yesterday · PR #24 merged</em></div></div>
</div></div>''')

# feature 3: fri restyling pricing for phones
S['win-fri-chat'] = ed(640, 400, top('Canvas', 9, status='Fri is editing', compact=True) + f'''<div class="body">
<div class="canvas">{mode()}
{flabel(24, 66, 200, 'pricing.html', 1280, right=False)}
<div class="frame" style="left:24px;top:66px;width:200px;height:132px"><div class="site"><div class="nav" style="font-size:6px;padding:6px 9px"><b style="font-size:7.5px">moonbake</b><span class="o">Order</span></div>
<h1 style="font-size:13px;padding:9px 10px 0">Bread club</h1><div class="plans" style="padding:7px 9px;gap:4px">
<div class="plan" style="font-size:5.5px;padding:5px"><b style="font-size:7px">Loaf</b><div class="p" style="font-size:11px">€6</div>one loaf</div>
<div class="plan pop" style="font-size:5.5px;padding:5px"><b style="font-size:7px">Weekly</b><div class="p" style="font-size:11px">€19</div>every saturday</div>
<div class="plan" style="font-size:5.5px;padding:5px"><b style="font-size:7px">Family</b><div class="p" style="font-size:11px">€34</div>two loaves</div></div></div></div>
{flabel(240, 66, 108, 'Phone', 390, right=False)}
<div class="frame sel" style="left:240px;top:66px;width:108px;height:286px">{phone(108, 286)}</div>
<div class="selbox" data-l="Bread club" style="left:244px;top:104px;width:100px;height:240px"></div>
{cursor(318, 222, 'fri', '#3b82f6')}</div>
{fri_chat(268)}</div>''')


# feature 4: claude (claude.ai, the app, chrome, claude code) editing through the gitfri connector
CLAUDE = '#d97757'
def claude_chat(w):
    tool = lambda name, what: f'<div class="step" style="color:#cfcac1"><i style="color:{CLAUDE}">⚒</i><span><b style="color:#e8e3d9;font-weight:500">gitfri</b> · {name} <span style="color:#8d887f">{what}</span></span></div>'
    return f'''<div class="pnl" style="width:{w}px"><div class="ph"><span style="width:16px;height:16px;border-radius:50%;background:{CLAUDE};display:inline-block;margin-right:8px;flex:none"></span>Claude<span class="x" style="font-size:10px">gitfri connected</span></div>
<div style="flex:1;padding:12px;display:flex;flex-direction:column;gap:10px;overflow:hidden">
<div class="bub">add pickup times under the moonbake hero, warm and simple</div>
<div>{tool('open_link', 'moonbake · index.html')}{tool('get_page', 'header, hero')}{tool('edit_page', 'insert after hero')}</div>
<div class="rep">Done. I added a <b style="color:#e8e3d9">Pickup times</b> strip under the hero in your colours. It’s on the canvas now, saved to the working branch, not live yet.</div></div>
<div class="on-sel">claude.ai · Claude app · Chrome · Claude Code</div><div class="msg">Reply to Claude…<span class="send" style="background:{CLAUDE}">↑</span></div></div>'''

S['win-claude'] = ed(640, 400, top('Canvas', 7, compact=True) + f'''<div class="body">
<div class="canvas">{mode()}
{flabel(24, 66, 330, 'index.html', 1280, right=False)}
<div class="frame" style="left:24px;top:66px;width:330px;height:300px">{site(330, 300, fs=30, img=False)}
<div style="position:absolute;left:18px;right:18px;top:196px;height:54px;border-radius:10px;background:#f4e7d6;display:flex;align-items:center;justify-content:space-around;font:600 9.5px/1.3 system-ui;color:#5b3a1e;outline:1.5px dashed {CLAUDE};outline-offset:3px">
<span>Mon–Fri<br><b style="font-size:12px">7–11</b></span><span>Sat<br><b style="font-size:12px">8–13</b></span><span>Sun<br><b style="font-size:12px">closed</b></span></div></div>
{cursor(300, 236, 'Claude', CLAUDE)}</div>
{claude_chat(268)}</div>''')

# big: fri editor, full layout
S['win-fri-editor'] = ed(1200, 620, top('Canvas', 3) + f'''<div class="body">{left('Hero')}
<div class="canvas">{mode()}
{flabel(26, 90, 330, 'index.html', 1280)}
<div class="frame" style="left:26px;top:90px;width:330px;height:400px">{site(330, 400, fs=34, sel=True, lab='Hero')}</div>
{flabel(374, 90, 96, 'Phone', 390, right=False)}
<div class="frame" style="left:374px;top:90px;width:96px;height:230px">{phone(96, 230)}</div>
{cursor(250, 190, 'maya', '#e0558a')}{tools()}</div>
{fri_empty(290)}{inspector_page()}</div>''')

# big: design editor with a selection + size menu
S['win-design-editor'] = ed(1200, 720, top('Canvas', 6) + f'''<div class="body">{left('h1')}
<div class="canvas">{mode()}
{flabel(60, 92, 640, 'index.html', 1280)}
<div class="frame" style="left:60px;top:92px;width:640px;height:520px">{site(640, 520, fs=62, sel=True)}</div>
<div class="hd" style="left:84px;top:178px"></div><div class="hd" style="left:671px;top:178px"></div>
<div class="hd" style="left:84px;top:306px"></div><div class="hd" style="left:671px;top:306px"></div>
{cursor(520, 250, 'you', '#3b82f6')}{tools()}{zoom(50)}</div>
{inspector_sel(240)}</div>''')

# hero panels (small floating cards)
S['panel-layers'] = f'<div class="shot sm"><div class="card" style="width:270px;height:263px;padding:10px 8px">' \
    f'<div class="tabs"><span class="on">Layers</span><span>Assets</span></div><div class="find">⌕ Find layers (⌘F)</div>{layers_tree("h1")}</div></div>'
S['panel-fri'] = f'''<div class="shot sm"><div class="card" style="width:310px;height:269px;display:flex;flex-direction:column">
<div class="ph"><span class="fi">/&gt;</span>Fri<span class="x" style="font-size:10.5px">working…</span></div>
<div style="flex:1;padding:12px;display:flex;flex-direction:column;gap:9px"><div class="bub">make the hero say hi in a serif</div>
<div><div class="step"><i>✓</i>h1 → New York, 64px</div><div class="step"><i>✓</i>italic accent on line two</div><div class="step run"><i>◌</i>tidying the code…</div></div></div>
<div class="on-sel">On <b>Hero</b> (4 layers)</div><div class="msg" style="min-height:38px">Message Fri…<span class="send">↑</span></div></div></div>'''
S['panel-design'] = f'<div class="shot sm"><div class="card" style="width:270px;height:280px">{inspector_sel(270, 13).replace("<div class=\"sec\"><p class=\"lab\">Code</p>", "<div style=\"display:none\"><p>")}</div></div>'
S['panel-commit'] = '''<div class="shot sm"><div class="card" style="width:290px;height:151px;padding:12px">
<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-weight:600">Go live</b><span style="color:#8d887f;font-size:10.5px">6 changes · canvas/landing</span></div>
<div style="font:10.5px/1.75 'DejaVu Sans Mono',monospace;color:#cfcac1"><span style="color:#e6b673">M</span> index.html<br><span style="color:#e6b673">M</span> pricing.html <span style="color:#8d887f">+4 more</span></div>
<div style="display:flex;gap:6px;margin-top:10px"><span class="golive" style="padding:6px 14px">Go live</span><span class="share" style="padding:6px 12px">Open pull request</span></div></div></div>'''


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(**({'executable_path': os.environ['CHROME']} if os.environ.get('CHROME') else {}))
        pg = await b.new_page(device_scale_factor=2, viewport={'width': 1400, 'height': 900})
        only = os.environ.get('ONLY')
        for name, html in S.items():
            if only and name not in only.split(','):
                continue
            await pg.set_content(f'<html><head><style>{CSS}</style></head><body>{html}</body></html>')
            await pg.wait_for_timeout(150)
            png = f'/tmp/ui_{name}.png'
            await pg.locator('.shot').screenshot(path=png, omit_background=True)
            im = Image.open(png)
            im.save(f'{OUT}/{name}.webp', 'WEBP', quality=88, method=6)
            print(name, im.size)
        await b.close()

asyncio.run(main())
