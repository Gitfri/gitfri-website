const L = require('./lib'), C = require('./common'), T = require('./learn');
const N = 4;
(async () => {
  const { b, pg, snap, start } = await C.setup('learn-frames');
  await T.blank(pg); await T.install(pg);
  await T.title(pg, 'Frames, sizes and templates', 'Every screen starts as a frame. Here are the quick ways to make one.');
  await L.glide(pg, 720, 470, 2);
  const rec = await start(); await pg.waitForTimeout(2600); await snap(); await T.untitle(pg); await pg.waitForTimeout(700);
  // 1 Press F
  await T.step(pg, 1, N, 'Press F', 'The panel lists ready sizes: iPhone, iPad, MacBook, Instagram posts and stories, slides and paper. Click one and the frame appears next to your work.');
  await pg.waitForTimeout(900); await T.key(pg, 'F', 'f'); await pg.waitForTimeout(1200);
  const item = pg.locator('[data-frame-preset-item="iPhone 16 Pro"]').first();
  if (await item.count()) { await L.clickLoc(pg, item, 35); } await pg.waitForTimeout(2200); await snap();
  await pg.mouse.move(700, 400); for (let i = 0; i < 12; i++) { await pg.mouse.wheel(22, 0); await pg.waitForTimeout(16); } // room for the next one
  // 2 Drag any size
  await T.step(pg, 2, N, 'Or drag any size', 'With F on, drag on the canvas to draw a frame exactly as big as you want.');
  await pg.waitForTimeout(800); await pg.keyboard.press('Escape'); await pg.waitForTimeout(200); await pg.keyboard.press('f'); await pg.waitForTimeout(400);
  const box = await pg.locator('[data-design-id]').first().boundingBox();
  const x0 = box ? box.x + box.width + 60 : 760, y0 = box ? box.y : 150;
  await T.drag(pg, x0, y0, x0 + 300, y0 + 380, 40); await pg.waitForTimeout(1400); await snap();
  // 3 Change the size later
  await T.step(pg, 3, N, "Change a frame's size later", 'Select it and pick another size in the panel, or flip it between portrait and landscape.');
  await pg.waitForTimeout(900);
  const preset = pg.locator('[data-frame-preset]').first();
  if (await preset.count()) { await L.clickLoc(pg, preset, 30); await pg.waitForTimeout(900);
    const opt = pg.locator('[data-select-option]', { hasText: 'iPad mini' }).first(); if (await opt.count()) { await opt.scrollIntoViewIfNeeded(); await L.clickLoc(pg, opt, 25); } else await pg.keyboard.press('Escape'); }
  await pg.waitForTimeout(1300);
  const ori = pg.locator('[data-frame-orientation]').first(); if (await ori.count()) { await L.clickLoc(pg, ori, 30); await pg.waitForTimeout(1300); }
  await L.fitLeft(pg); await pg.waitForTimeout(1500); await snap();
  // 4 Templates
  await T.step(pg, 4, N, 'Templates', 'Sign in, dashboard, blog article, portfolio, waitlist, app welcome, app settings and more. Find them in the F panel or the command palette (⌘/).');
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300); await pg.keyboard.press('f'); await pg.waitForTimeout(900);
  const tpl = pg.locator('[data-tool-template="pricing"]').first();
  if (await tpl.count()) { await tpl.scrollIntoViewIfNeeded(); await pg.waitForTimeout(600); await L.clickLoc(pg, tpl, 35); }
  await pg.waitForTimeout(2600); await snap(); await L.fitLeft(pg); await pg.waitForTimeout(2200); await snap();
  if (rec) await rec.stop(); await b.close();
})();
