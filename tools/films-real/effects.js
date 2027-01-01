const L = require('./lib'), C = require('./common');
(async () => {
  const { b, pg, snap, ops, start } = await C.setup('effects');
  await L.newPage(pg, 'Poster'); await pg.keyboard.press('Escape');
  const made = (await ops([{ op: 'create', parent: 'canvas', node: { ref: 'poster', type: 'frame', name: 'Friday poster', width: 900, height: 1100, x: 0, y: 0, fill: '#ffffff', clip: true, children: [
    { ref: 'photo', type: 'image', name: 'Painting', src: 'http://127.0.0.1:8123/img/paint-sea.webp', x: 60, y: 60, width: 780, height: 700, fit: 'fill', radius: 24 },
    { ref: 'title', type: 'text', text: 'A quiet Friday', x: 60, y: 810, width: 800, fontSize: 118, fontWeight: 600, fontFamily: 'Inter Tight', color: '#111111', letterSpacing: -6 },
    { type: 'text', text: 'Nothing planned. Keep it that way.', x: 66, y: 972, fontSize: 30, fontWeight: 500, letterSpacing: -.6, fontFamily: 'Inter Tight', color: '#4a4a46' },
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
  // its ink, in merrowby's blue
  const ink = pg.locator('input[value="1C1B19" i]').first();
  if (await ink.count()) { await L.clickLoc(pg, ink, 25); await pg.keyboard.press('Control+a'); await L.typeSlow(pg, '1D4E89', 80); await pg.keyboard.press('Enter'); }
  await pg.waitForTimeout(1200);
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
  if (await kb.count()) { await kb.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300); await L.clickLoc(pg, kb, 25); await pg.waitForTimeout(800);
    const warp = pg.locator('[data-shader-kind="warp"]').first(); if (await warp.count()) { await warp.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300); await L.clickLoc(pg, warp, 25); await ops([{ op: 'update', id: made.poster, props: { shader: { kind: 'warp', colors: ['#fff6e8', '#f2c063', '#7fb0c9', '#e9803f'], speed: 35, scale: 45, grain: 18 } } }]); await pg.waitForTimeout(2200); } }
  await snap();
  await L.glide(pg, 1300, 300, 25); await pg.waitForTimeout(1200);
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await pg.keyboard.press('Escape');
  await pg.mouse.click(1000, 500); await L.glide(pg, 1000, 760, 30); await pg.waitForTimeout(3000); await snap();
  if (rec) await rec.stop();
  await b.close();
})();
