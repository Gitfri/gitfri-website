import asyncio, sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
which = sys.argv[1:]
W,H = 1440,896
async def away(pg): await pg.mouse.move(5, 600); await pg.wait_for_timeout(300)
async def main():
    async with Run() as r:
        if 'split' in which:
            c = await r.ctx(W,H,theme='dark'); pg = await r.page(c)
            await pg.evaluate(HIDE_LAYERS); await pg.wait_for_timeout(500)
            fr = pg.frame_locator("iframe").first
            ib = await pg.locator("iframe").first.bounding_box()
            rel = await fr.locator("h1").first.evaluate("e => { const r=e.getBoundingClientRect(); return [ (r.left+r.width*0.3)/innerWidth, (r.top+r.height/2)/innerHeight ] }")
            print(ib, rel)
            await pg.mouse.click(ib["x"]+ib["width"]*rel[0], ib["y"]+ib["height"]*rel[1]); await pg.wait_for_timeout(800)
            await pg.get_by_text("Split").first.click(); await pg.wait_for_timeout(2500)
            await pg.evaluate('window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit2", key: "@", shiftKey: true }))'); await pg.wait_for_timeout(1500)
            await away(pg); await shot(pg, "/tmp/shots2/split.png"); await c.close()
        if 'changes' in which:
            c = await r.ctx(W,H,theme='dark'); pg = await r.page(c)
            await pg.get_by_text("Board", exact=True).first.click(); await pg.wait_for_timeout(1500)
            for t in ["Make the order button stand out", "Add a gluten-free note to the menu", "Show the pickup times under the hero"]:
                await pg.locator("[data-request-input]").first.fill(t); await pg.keyboard.press("Enter"); await pg.wait_for_timeout(500)
            async with c.expect_page(timeout=5000) as pop:
                await pg.locator("[data-ask-claude]").first.click()
            try: await (await pop.value).close()
            except Exception: pass
            await pg.wait_for_timeout(1500); await away(pg)
            await shot(pg, "/tmp/shots2/changes.png"); await c.close()
        if 'claude' in which:
            c = await r.ctx(W,H,theme='dark'); pg = await r.page(c)
            await seed(pg, phone=False)
            await pg.evaluate(HIDE_LAYERS); await pg.wait_for_timeout(400)
            await pg.mouse.click(700, 150); await pg.wait_for_timeout(300)
            await pg.evaluate(FIT); await pg.wait_for_timeout(1200)
            ids = await pg.evaluate("() => [...document.querySelectorAll('[data-design-id]')].map(e=>e.getAttribute('data-design-id'))")
            await pg.evaluate("ids => window.__ccAgent({by:'tural', via:'Claude', state:'editing', created: ids.slice(-30), text:'Laying out the plans'})", ids)
            await pg.wait_for_timeout(1250); await away(pg)
            await shot(pg, "/tmp/shots2/claude.png"); await c.close()
        for theme in [t for t in ('dark','light') if ('ask' if t=='dark' else 'asklight') in which]:
            sfx = '' if theme=='dark' else '-light'
            c = await r.ctx(1440, 784, theme=theme); pg = await r.page(c)
            await seed(pg); await pg.mouse.click(900, 140); await pg.evaluate(FIT); await pg.wait_for_timeout(1200)
            await pg.get_by_text("Weekly loaf").first.click(); await pg.wait_for_timeout(600)
            await pg.keyboard.press("Control+k"); await pg.wait_for_timeout(1500)
            await shot(pg, f"/tmp/shots2/ask0{sfx}.png")
            ta = pg.locator("[data-share-link] textarea").first
            if await ta.count(): await ta.click(); await pg.keyboard.insert_text("add a fourth plan for cafés, same style, and make the family table the one to pick"); await pg.wait_for_timeout(600)
            await pg.evaluate(HOST); await away(pg); await shot(pg, f"/tmp/shots2/ask{sfx}.png")
            print("box", theme, await pg.locator("[data-share-link]").first.bounding_box(), await pg.locator("[data-share-copy]").first.bounding_box())
            if await pg.locator("[data-share-copy]").count():
                await pg.locator("[data-share-copy]").first.click(); await pg.wait_for_timeout(1200); await away(pg); await shot(pg, f"/tmp/shots2/ask-copied{sfx}.png")
            await c.close()
        if 'design' in which:
            c = await r.ctx(1440, 896, theme='dark'); pg = await r.page(c)
            await seed(pg)
            await pg.mouse.click(900, 140); await pg.evaluate(FIT); await pg.wait_for_timeout(1200)
            await pg.get_by_text("Weekly loaf").first.click(); await pg.wait_for_timeout(800)
            await away(pg); await shot(pg, "/tmp/shots2/design.png")
            await pg.locator("[data-publish-button]").first.click(); await pg.wait_for_timeout(1200)
            await shot(pg, "/tmp/shots2/golive.png"); await c.close()
        if 'device' in which:
            c = await r.ctx(1440, 896, theme='dark'); pg = await r.page(c)
            await seed(pg)
            await pg.mouse.click(900, 140); await pg.evaluate(FIT); await pg.wait_for_timeout(1200)
            await pg.get_by_text("Bread club — Phone").first.click(); await pg.wait_for_timeout(1000)
            await away(pg); await shot(pg, "/tmp/shots2/device.png"); await c.close()
        if 'team' in which:
            c = await r.ctx(W,H,theme='dark')
            pg = await r.page(c); mp = await r.page(c, me="maya", wait=5000)
            async def say(p, t):
                box = p.locator("[data-chat-composer] textarea, [data-chat-composer] [contenteditable]").first
                await box.click(); await p.keyboard.insert_text(t); await p.keyboard.press("Enter"); await p.wait_for_timeout(700)
            for p in (pg, mp):
                await p.mouse.click(700,150); await p.evaluate(FIT); await p.wait_for_timeout(1200)
                await p.locator("[data-chat-button]").first.click(); await p.wait_for_timeout(600)
            await say(mp, "Pushed the new hero, have a look?")
            await say(mp, "The photos are from Saturday's bake")
            await say(pg, "Love it 😍")
            await say(pg, "@maya can we try a bigger photo on the phone size?")
            await say(mp, "On it. Left you a note on the page")
            await mp.locator("[data-chat-button]").first.click(); await mp.wait_for_timeout(400)
            await mp.mouse.click(1000, 780); await mp.keyboard.press("s"); await mp.wait_for_timeout(700)
            await mp.keyboard.insert_text("bigger photo here, and a pickup times line?"); await mp.wait_for_timeout(300)
            await mp.keyboard.press("Escape"); await mp.wait_for_timeout(300)
            await mp.mouse.click(1000, 780); await mp.wait_for_timeout(300)
            await mp.mouse.move(430, 470, steps=8); await pg.wait_for_timeout(1500)
            await away(pg); await shot(pg, "/tmp/shots2/team.png"); await c.close()
asyncio.run(main())
