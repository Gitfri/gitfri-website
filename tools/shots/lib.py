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
    async def ctx(self, w, h, theme="light", extra="", video=None):
        kw = {"record_video_dir": video, "record_video_size": {"width": w, "height": h}} if video else {}
        ctx = await self.b.new_context(**kw, viewport={"width": w, "height": h}, device_scale_factor=1 if video else 2, user_agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36")
        await ctx.add_init_script(f"try{{localStorage.setItem('cc.theme','{theme}');localStorage.setItem('cc.tips.v1','1');localStorage.setItem('cc.tips.v2','1')}}catch(e){{}}" + extra)
        await ctx.add_init_script("Object.defineProperty(Navigator.prototype,'platform',{get:()=>'MacIntel'})")
        await ctx.add_init_script(FAKES)
        for f in ["club.js"]: await ctx.add_init_script(path=os.path.join(TOOLS, f))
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
FIT = 'window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit1", key: "!", shiftKey: true }))'
async def new_page(pg, name="Ideas"):
    await pg.locator("[data-add-page]").first.click(); await pg.wait_for_timeout(600)
    if not await pg.locator("[data-page-name-input]").count():
        await pg.locator("[data-page-row]").last.dblclick(); await pg.wait_for_timeout(300)
    if await pg.locator("[data-page-name-input]").count():
        await pg.locator("[data-page-name-input]").first.fill(name); await pg.keyboard.press("Enter")
    await pg.wait_for_timeout(500)
async def seed(pg, phone=True):
    await new_page(pg)
    await pg.evaluate("window.__ccOps(window.__clubOps)"); await pg.wait_for_timeout(800)
    if phone: await pg.evaluate("window.__ccOps(window.__phoneOps)"); await pg.wait_for_timeout(800)
async def close_card(pg):
    await pg.keyboard.press("Escape"); await pg.wait_for_timeout(300)
HIDE_LAYERS = 'window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit1", key: "¡", altKey: true }))'
HOST = "document.querySelectorAll('[data-share-link] *').forEach(e => { for (const n of e.childNodes) if (n.nodeType === 3 && n.data.includes('localhost:3005')) n.data = n.data.replace('localhost:3005', 'app.gitfri.com') })"
