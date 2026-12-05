const L = require('./lib'), C = require('./common');
(async () => {
  const { b, pg, snap, ops, start } = await C.setup('effects');
  await L.newPage(pg, 'Poster'); await pg.keyboard.press('Escape');
  const made = (await ops([{ op: 'create', parent: 'canvas', node: { ref: 'poster', type: 'frame', name: 'Saturday poster', width: 900, height: 1100, x: 0, y: 0, fill: '#f4efe7', clip: true, children: [
    { ref: 'photo', type: 'image', name: 'Loaf', src: 'http://127.0.0.1:8123/img/loaf.jpg', x: 60, y: 60, width: 780, height: 700, fit: 'fill', radius: 6 },
    { ref: 'title', type: 'text', text: 'Saturday bake', x: 60, y: 800, width: 780, fontSize: 132, fontFamily: 'Instrument Serif', color: '#231f1a', letterSpacing: -2 },
    { type: 'text', text: 'OUT OF THE OVEN BY SEVEN · 12 MILL LANE', x: 64, y: 980, fontSize: 18, fontWeight: 600, letterSpacing: 3, fontFamily: 'Inter Tight', color: '#a9542a' },
  ] } }])).created;
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500); await pg.mouse.click(1300, 760); await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
  await L.glide(pg, 1200, 700, 2);
  const rec = await start(); await pg.waitForTimeout(700); await snap();
  const center = async id => { const bb = await pg.locator(`[data-design-id="${id}"]`).first().boundingBox(); return [bb.x + bb.width / 2, bb.y + bb.height / 2, bb]; };
  // 1. a picture filter on the photo
  const [px, py] = await center(made.photo); await L.click(pg, px, py, 40); await pg.waitForTimeout(900);
  const add = pg.locator('[data-effect-add]').first(); await add.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300);
  await L.clickLoc(pg, add, 35); await pg.waitForTimeout(800); await snap();
  await L.clickLoc(pg, pg.locator('[data-effect-add-item="pic:halftone"]').first(), 25); await pg.waitForTimeout(2200); await snap();
  await L.glide(pg, 1000, 520, 30); await pg.waitForTimeout(1000);
  await snap(); await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
  // 2. a shader fill on the poster
  const pbb = await pg.locator(`[data-design-id="${made.poster}"]`).first().boundingBox();
  await L.click(pg, pbb.x + pbb.width * 0.5, pbb.y + pbb.height - 6, 40); await pg.waitForTimeout(900);
  // Fill's kinds are icons now (picture / video / pattern joined them); the shader one is titled "Shader: …".
  let sh = pg.locator('[data-fill-editor] button[title^="Shader"]').first();
  if (!await sh.count()) sh = pg.locator('[data-fill-editor] button', { hasText: 'Shader' }).first();
  if (await sh.count()) { await sh.scrollIntoViewIfNeeded(); await L.clickLoc(pg, sh, 35); await pg.waitForTimeout(1500); }
  await snap();
  const kb = pg.locator('[data-shader-kind-button]').first();
  if (await kb.count()) { await L.clickLoc(pg, kb, 25); await pg.waitForTimeout(800);
    const warp = pg.locator('[data-shader-kind="warp"]').first(); if (await warp.count()) { await L.clickLoc(pg, warp, 25); await ops([{ op: 'update', id: made.poster, props: { shader: { kind: 'warp', colors: ['#f4efe7', '#e9b45c', '#d9774f', '#f6d9b0'], speed: 35, scale: 45, grain: 18 } } }]); await pg.waitForTimeout(2200); } }
  await snap();
  await L.glide(pg, 1300, 300, 25); await pg.waitForTimeout(1200);
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await pg.keyboard.press('Escape');
  await pg.mouse.click(1000, 500); await L.glide(pg, 1000, 760, 30); await pg.waitForTimeout(3000); await snap();
  if (rec) await rec.stop();
  await b.close();
})();
