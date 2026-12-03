import asyncio, json, os, urllib.parse, pathlib
TOOLS = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("SHOTS", "/tmp/shots")
from playwright.async_api import async_playwright
DEMO = pathlib.Path(os.path.join(TOOLS, "demo-site"))
FAKES = open(os.path.join(TOOLS, 'fakes.js')).read()
async def file_route(route):
    q = urllib.parse.parse_qs(urllib.parse.urlparse(route.request.url).query)
    p = DEMO / q["path"][0]
    if p.exists():
        await route.fulfill(status=200, content_type="application/json", body=json.dumps({"content": p.read_text()}))
    else:
        await route.fulfill(status=404, body="{}")
import mimetypes
async def monaco_route(route):
    rel = urllib.parse.urlparse(route.request.url).path.split("/min/vs/",1)[1]
    p = pathlib.Path(os.environ.get("MONACO", "/tmp/monaco/package/min/vs")) / rel
    if p.exists():
        await route.fulfill(status=200, body=p.read_bytes(), content_type=mimetypes.guess_type(str(p))[0] or "application/javascript", headers={"Access-Control-Allow-Origin":"*"})
    else:
        await route.fulfill(status=404, body="")
class Run:
    async def __aenter__(self):
        self.p = await async_playwright().start()
        self.b = await self.p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        return self
    async def __aexit__(self, *a):
        await self.b.close(); await self.p.stop()
    async def ctx(self, w, h, theme="light", extra=""):
        ctx = await self.b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2)
        await ctx.add_init_script(f"try{{localStorage.setItem('cc.theme','{theme}');localStorage.setItem('cc.tips.v1','1');localStorage.setItem('cc.tips.v2','1')}}catch(e){{}}" + extra)
        await ctx.add_init_script(FAKES)
        for f in ['seed.js','club.js']: await ctx.add_init_script(path=os.path.join(TOOLS, f))
        await ctx.route("**/api/p/*/file*", file_route)
        await ctx.route("https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs/**", monaco_route)
        return ctx
    async def page(self, ctx, me="tural", wait=7000):
        pg = await ctx.new_page()
        pg.on("console", lambda m: m.type == "error" and "500" not in m.text and print("console:", m.text[:160]))
        pg.on("pageerror", lambda e: print("pageerror:", str(e)[:200]))
        await pg.goto(f"http://localhost:3005/zmock?me={me}", timeout=180000)
        await pg.wait_for_timeout(wait)
        return pg
async def shot(pg, path):
    await pg.evaluate("window.scrollTo(0,0);document.scrollingElement.scrollTop=0")
    await pg.screenshot(path=path)
async def fri(pg, request, turns, wait=5000):
    await pg.evaluate("t => { window.__turns = eval(t) }", turns)
    await pg.keyboard.press("Control+k"); await pg.wait_for_timeout(700)
    await pg.keyboard.type(request); await pg.keyboard.press("Enter")
    await pg.wait_for_timeout(wait)
FIT = 'window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit1", key: "!", shiftKey: true }))'
T1="[[__say('On it.'),__edit('Adding the bread club page',__clubOps)],[__say('Added the bread club page. The middle plan gets the dark card, since it is the one to pick.')],[__say('Added the bread club page. The middle plan gets the dark card, since it is the one to pick.')]]"
T2="[[__say('Making a phone version.'),__edit('Making the phone version',__phoneOps)],[__say('Done. On a phone the plans stack, the family table goes first and the type is a bit smaller, so nothing needs pinching.')],[__say('Done. On a phone the plans stack, the family table goes first and the type is a bit smaller, so nothing needs pinching.')]]"
async def new_page(pg, name="Ideas"):
    await pg.locator("[data-add-page]").first.click(); await pg.wait_for_timeout(600)
    if not await pg.locator("[data-page-name-input]").count():
        await pg.locator("[data-page-row]").last.dblclick(); await pg.wait_for_timeout(300)
    if await pg.locator("[data-page-name-input]").count():
        await pg.locator("[data-page-name-input]").first.fill(name); await pg.keyboard.press("Enter")
    await pg.wait_for_timeout(500)
async def reopen(pg):
    await pg.evaluate(FIT); await pg.wait_for_timeout(1200)
    if await pg.locator("[data-fri-pill-open]").count(): await pg.locator("[data-fri-pill-open]").first.click(); await pg.wait_for_timeout(800)
async def seed(pg, phone=True, newchat=True):
    await new_page(pg)
    await fri(pg, "add a bread club page with three plans", T1, 9000)
    if phone:
        if newchat and await pg.locator("[data-fri-chat-new]").count(): await pg.locator("[data-fri-chat-new]").first.click(); await pg.wait_for_timeout(400)
        await pg.evaluate("t => { window.__turns = eval(t) }", T2)
        await pg.locator("[data-fri-chat-input]").first.fill("make it work on my mum's phone")
        await pg.keyboard.press("Enter"); await pg.wait_for_timeout(10000)
async def close_fri(pg):
    if await pg.locator("[data-fri-chat-close]").count(): await pg.locator("[data-fri-chat-close]").first.click(); await pg.wait_for_timeout(400)
HIDE_LAYERS = 'window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit1", key: "¡", altKey: true }))'
