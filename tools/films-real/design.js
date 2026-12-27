const L = require('./lib'), C = require('./common');
(async () => {
  const { b, pg, snap, ops, start } = await C.setup('design');
  await L.newPage(pg, 'Shop page'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
  const des = pg.locator('[data-page-row]', { hasText: 'Designs' }).first(); await des.click(); await pg.waitForTimeout(600); await pg.keyboard.press('Escape');
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500); await L.glide(pg, 900, 600, 2);
  const rec = await start(); await pg.waitForTimeout(700); await snap();
  const drag = async (x0, y0, x1, y1, n = 30) => { await L.glide(pg, x0, y0, 25); await pg.mouse.down(); for (let i = 1; i <= n; i++) { const t = i / n, e = 1 - Math.pow(1 - t, 3); const x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e; await pg.mouse.move(x, y); await pg.evaluate(([a, b2]) => window.__cur(a, b2), [x, y]); await pg.waitForTimeout(16); } await pg.mouse.up(); };
  const field = async (loc, text) => { await L.clickLoc(pg, loc, 25); await pg.keyboard.press('Control+a'); await L.typeSlow(pg, text, 45); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500); };
  // frame
  await pg.keyboard.press('f'); await pg.waitForTimeout(400);
  await drag(130, 122, 1030, 690, 40); await pg.waitForTimeout(700);
  await snap();
  // headline
  await pg.keyboard.press('t'); await pg.waitForTimeout(300);
  await L.click(pg, 190, 165, 25); await pg.waitForTimeout(400); await L.typeSlow(pg, 'Saturday bake', 50); await pg.keyboard.press('Escape'); await pg.waitForTimeout(600);
  const fp = pg.locator('[data-font-picker] button').first();
  if (await fp.count()) { await L.clickLoc(pg, fp, 30); await pg.waitForTimeout(500); await L.typeSlow(pg, 'Instrument Serif', 28); await pg.waitForTimeout(900); const row = pg.locator('[data-font-name="Instrument Serif"]').first(); if (await row.count()) await L.clickLoc(pg, row, 20); else await pg.keyboard.press('Enter'); await pg.waitForTimeout(700); }
  await field(pg.locator('input[value="16"]').first(), '84'); await pg.waitForTimeout(400); await snap();
  // picture block
  await pg.keyboard.press('r'); await pg.waitForTimeout(300);
  await drag(190, 290, 970, 640, 35); await pg.waitForTimeout(600);
  await field(pg.locator('[data-fill-editor] input').first(), 'A9542A');
  const rad = pg.locator('input[value="0"]').nth(1);
  await snap();
  // select the frame and add a phone size
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
  await L.click(pg, 600, 670, 30); await pg.waitForTimeout(800);
  const phone = pg.locator('[data-add-size="390"]').first();
  if (await phone.count()) { await phone.scrollIntoViewIfNeeded(); await L.clickLoc(pg, phone, 35); await pg.waitForTimeout(1200); const first = await pg.evaluate(() => document.querySelector('[data-design-id]').getAttribute('data-design-id')); await L.place(pg, first, 100, 140, 640); await pg.waitForTimeout(900); }
  await snap();
  const code = pg.locator('[data-site-code]').first();
  if (await code.count()) { await code.scrollIntoViewIfNeeded(); await L.clickLoc(pg, code, 35); await pg.waitForTimeout(2200); }
  await snap();
  const cp = pg.locator('[data-share-copy]').first(); if (await cp.count()) { await L.clickLoc(pg, cp, 30); await pg.waitForTimeout(3000); } await snap();
  if (rec) await rec.stop();
  await b.close();
})();
