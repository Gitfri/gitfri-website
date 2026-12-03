import asyncio, sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
async def main():
    async with Run() as r:
        c = await r.ctx(700, 680); pg = await r.page(c)
        await seed(pg); await pg.evaluate(HIDE_LAYERS); await reopen(pg); await pg.mouse.move(5,600); await pg.wait_for_timeout(300)
        await shot(pg, "/tmp/shots/fri-narrow.png")
        box = await pg.locator("[data-fri-chat]").first.bounding_box(); print(box)
asyncio.run(main())
