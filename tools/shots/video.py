# Records the prototyping flow video: wire four phone screens, Prototype mode, then Play and tap through.
import asyncio, sys, os, time, glob, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
W, H = 1440, 900
OUTDIR = "/tmp/vid"
CURSOR = """(() => { const c = document.createElement('div'); c.id = 'fake-cursor';
c.innerHTML = '<svg width="22" height="26" viewBox="0 0 22 26"><path d="M2 2 L2 21 L7 16.5 L10.5 24 L14 22.5 L10.5 15 L17 15 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
Object.assign(c.style, { position: 'fixed', left: '0', top: '0', zIndex: 2147483647, pointerEvents: 'none', transition: 'transform 90ms ease-out', transform: 'translate(700px,450px)' });
document.body.appendChild(c);
const ring = document.createElement('div'); ring.id = 'fake-ring';
Object.assign(ring.style, { position: 'fixed', left: '-14px', top: '-14px', width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(0,110,255,0.28)', zIndex: 2147483646, pointerEvents: 'none', opacity: 0, transition: 'opacity 300ms, transform 300ms' });
document.body.appendChild(ring); })()"""
class Cur:
    def __init__(s, pg): s.pg, s.x, s.y = pg, 700, 450
    async def to(s, x, y, ms=600):
        n = max(8, ms // 30)
        for i in range(1, n + 1):
            t = i / n; e = t * t * (3 - 2 * t)
            cx, cy = s.x + (x - s.x) * e, s.y + (y - s.y) * e
            await s.pg.mouse.move(cx, cy)
            await s.pg.evaluate("([x,y]) => document.getElementById('fake-cursor').style.transform = `translate(${x}px,${y}px)`", [cx, cy])
            await s.pg.wait_for_timeout(ms / n)
        s.x, s.y = x, y
    async def click(s, x, y, ms=600, wait=900):
        await s.to(x, y, ms)
        await s.pg.evaluate("([x,y]) => { const r = document.getElementById('fake-ring'); r.style.transition='none'; r.style.opacity=1; r.style.transform=`translate(${x}px,${y}px) scale(0.6)`; requestAnimationFrame(()=>{ r.style.transition='opacity 450ms, transform 450ms'; r.style.opacity=0; r.style.transform=`translate(${x}px,${y}px) scale(1.6)` }) }", [x, y])
        await s.pg.mouse.click(x, y); await s.pg.wait_for_timeout(wait)
async def box_in_frames(pg, text):
    for f in reversed(pg.frames):
        try:
            if f == pg.main_frame: continue
            if not await (await f.frame_element()).evaluate("e => { if (!e.closest('[data-player]')) return false; for (let n = e; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < 0.5) return false } return true }"): continue
            fe = await f.frame_element()
            fb = await fe.bounding_box()
            k = fb["width"] / await fe.evaluate("e => e.clientWidth")
            loc = f.get_by_text(text, exact=True)
            n = await loc.count()
            for i in range(n):
                r = await loc.nth(i).evaluate("e => { const r = e.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height } }")
                b = { "x": fb["x"] + r["x"] * k, "y": fb["y"] + r["y"] * k, "width": r["width"] * k, "height": r["height"] * k }
                if b["width"] > 0 and 0 < b["x"] < W and 0 < b["y"] < H: return b
        except Exception: pass
    return None
async def main():
    for f in glob.glob(OUTDIR + "/*.webm"): os.remove(f)
    async with Run() as r:
        c = await r.ctx(W, H); pg = await r.page(c)
        import base64
        frames = []
        cdp = await c.new_cdp_session(pg)
        async def on_frame(ev):
            if rec[0]: frames.append((ev["metadata"]["timestamp"], base64.b64decode(ev["data"])))
            try: await cdp.send("Page.screencastFrameAck", {"sessionId": ev["sessionId"]})
            except Exception: pass
        rec = [False]
        cdp.on("Page.screencastFrame", lambda ev: asyncio.ensure_future(on_frame(ev)))
        await cdp.send("Page.startScreencast", {"format": "jpeg", "quality": 92, "maxWidth": 2880, "maxHeight": 1800, "everyNthFrame": 1})
        t0 = time.time()
        await new_page(pg, "Prototype")
        created = await pg.evaluate("window.__ccOps(window.__protoOps).created")
        await pg.evaluate("c => window.__ccOps(window.__protoWire(c))", created)
        await pg.evaluate(HIDE_LAYERS); await pg.wait_for_timeout(300)
        await pg.mouse.click(1200, 820); await pg.evaluate(FIT); await pg.wait_for_timeout(1500)
        await pg.evaluate(CURSOR)
        cur = Cur(pg)
        rec[0] = True; await pg.wait_for_timeout(900)
        mb = await pg.locator('[data-mode="prototype"]').first.bounding_box()
        await cur.click(mb["x"] + mb["width"] / 2, mb["y"] + mb["height"] / 2, 900, 1600)
        await pg.screenshot(path=OUTDIR + "/a.png")
        await pg.wait_for_timeout(500)
        b = await pg.get_by_text("Join the club", exact=True).first.bounding_box()
        if b: await cur.click(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, 900, 2200)
        await pg.screenshot(path=OUTDIR + "/b.png")
        await cur.click(1080, 780, 700, 900)
        pb = await pg.locator("[data-play-button]").first.bounding_box()
        await cur.click(pb["x"] + pb["width"] / 2, pb["y"] + pb["height"] / 2, 900, 2200)
        await pg.screenshot(path=OUTDIR + "/c.png")
        for label, wait in [("Family table", 1700), ("Join the club", 1700), ("Pay $19 a week", 2200), ("Back to plans", 1800)]:
            await pg.wait_for_timeout(300)
            b = await box_in_frames(pg, label)
            print(label, b)
            if b: await cur.click(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, 800, wait)
            await pg.screenshot(path=f"{OUTDIR}/p-{label[:4]}.png")
        await pg.wait_for_timeout(800)
        rec[0] = False
        await cdp.send("Page.stopScreencast"); await c.close()
    # Frames arrive only when something changes: hold each until the next one.
    import shutil; shutil.rmtree(OUTDIR + "/f", ignore_errors=True); os.makedirs(OUTDIR + "/f")
    lines = ["ffconcat version 1.0"]
    for i, (ts, data) in enumerate(frames):
        fn = f"{OUTDIR}/f/{i:05d}.jpg"; open(fn, "wb").write(data)
        dur = (frames[i + 1][0] - ts) if i + 1 < len(frames) else 1.0
        lines += [f"file '{fn}'", f"duration {max(dur, 0.001):.4f}"]
    lines.append(f"file '{OUTDIR}/f/{len(frames)-1:05d}.jpg'")
    open(OUTDIR + "/list.txt", "w").write("\n".join(lines))
    print("frames", len(frames), "seconds", frames[-1][0] - frames[0][0])
asyncio.run(main())
