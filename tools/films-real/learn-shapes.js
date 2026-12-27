const L = require('./lib'), C = require('./common'), T = require('./learn');
const N = 4;
(async () => {
  const { b, pg, snap, start } = await C.setup('learn-shapes');
  await T.blank(pg); await T.install(pg);
  await T.title(pg, 'Cut and combine shapes', 'Half circles, rings, cut-outs and joined shapes, without leaving the canvas.');
  await L.glide(pg, 720, 470, 2);
  const hex = async (v) => { const f = pg.locator('[data-fill-editor] [data-color-row] input').first(); if (!await f.count()) return; await f.scrollIntoViewIfNeeded(); await pg.waitForTimeout(250);
    await L.clickLoc(pg, f, 25); await pg.keyboard.press('Control+a'); await L.typeSlow(pg, v, 55); await pg.keyboard.press('Enter'); await pg.waitForTimeout(600); };
  const btn = async (sel) => { const l = pg.locator(sel).first(); if (await l.count()) { await l.scrollIntoViewIfNeeded(); await L.clickLoc(pg, l, 28); await pg.waitForTimeout(1100); } };
  const rec = await start(); await pg.waitForTimeout(2600); await snap(); await T.untitle(pg); await pg.waitForTimeout(700);
  // 1 Half circles and rings
  await T.step(pg, 1, N, 'Half circles and rings', 'Draw an ellipse (O) and press Half, Quarter, Ring or Half ring in the panel. Start, Sweep and Hole fine-tune it.');
  await pg.waitForTimeout(800); await T.key(pg, 'O', 'o'); await pg.waitForTimeout(300);
  await T.drag(pg, 130, 230, 350, 450, 34, ['Shift']); await pg.waitForTimeout(700);
  await hex('FF6A30');
  await btn('[data-arc-preset="Quarter"]'); await btn('[data-arc-preset="Ring"]'); await btn('[data-arc-preset="Half ring"]'); await pg.waitForTimeout(500); await snap();
  // 2 Subtract
  await T.step(pg, 2, N, 'Cut one shape out of another', 'Put the shape to cut on top, select both and press Subtract.');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
  await T.key(pg, 'R', 'r'); await T.drag(pg, 450, 230, 670, 450, 32, ['Shift']); await pg.waitForTimeout(500); await hex('0A6CFF');
  await pg.keyboard.press('Escape'); await T.key(pg, 'O', 'o'); await T.drag(pg, 580, 170, 740, 330, 30, ['Shift']); await pg.waitForTimeout(700);
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await T.drag(pg, 420, 150, 780, 480, 30); await pg.waitForTimeout(900); await snap();
  await btn('[data-boolean="subtract"]'); await pg.waitForTimeout(1200); await snap();
  // 3 Union, intersect, exclude
  await T.step(pg, 3, N, 'Union, Intersect, Exclude', 'Union joins shapes into one, Intersect keeps only where they overlap, Exclude keeps everything but the overlap.');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
  await T.key(pg, 'O', 'o'); await T.drag(pg, 800, 250, 960, 410, 30, ['Shift']); await pg.waitForTimeout(400); await snap(); await hex('7C3AED'); await snap();
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await T.key(pg, 'O', 'o'); await T.drag(pg, 890, 250, 1050, 410, 30, ['Shift']); await pg.waitForTimeout(500); await snap();
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await T.drag(pg, 780, 200, 1080, 470, 30); await pg.waitForTimeout(900); await snap();
  for (const op of ['union', 'intersect', 'exclude']) { await btn(`[data-boolean="${op}"]`); await pg.waitForTimeout(700); if (op !== 'exclude') { await pg.keyboard.press('Escape'); await T.key(pg, '⌘ Z', 'Meta+z'); await pg.waitForTimeout(700); await T.drag(pg, 780, 200, 1080, 470, 24); await pg.waitForTimeout(700); } }
  await snap();
  // 4 Flatten
  await T.step(pg, 4, N, 'Flatten', 'Right-click → Shape → Flatten turns a star, polygon or arc into a plain outline you can combine further.');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(2600); await pg.evaluate(() => window.__nostep());
  await L.glide(pg, 240, 250, 30); await pg.waitForTimeout(200); await L.press(pg, 240, 250); await pg.mouse.click(240, 250, { button: 'right' }); await pg.waitForTimeout(900);
  const shape = pg.locator('[data-menu-item="Shape"]').first(); if (await shape.count()) { const bb = await shape.boundingBox(); await L.glide(pg, bb.x + 40, bb.y + bb.height / 2, 22); await pg.mouse.move(bb.x + 40, bb.y + bb.height / 2); await pg.waitForTimeout(900); }
  await snap();
  const flat = pg.locator('[data-menu-item="Flatten"]').first(); if (await flat.count()) await L.clickLoc(pg, flat, 20); else await pg.keyboard.press('Escape');
  await pg.waitForTimeout(900); await T.step(pg, 4, N, 'Flatten', 'Now it is a plain outline you can combine further, like any other shape.'); await pg.waitForTimeout(2600); await snap();
  if (rec) await rec.stop(); await b.close();
})();
