const LC = require('./learn-common');
const STEPS = [
  { title: 'Half circles and rings', body: 'Draw an ellipse (O) and press Half, Quarter, Ring or Half ring in the panel.' },
  { title: 'Cut one shape out of another', body: 'Put the shape to cut on top, select both and press Subtract.' },
  { title: 'Union, Intersect, Exclude', body: 'Join shapes, keep only where they overlap, or everything but the overlap.' },
  { title: 'Flatten', body: 'Right-click → Flatten turns an arc, star or polygon into a plain outline you can combine further.' },
];
(async () => {
  const S = await LC.setup('learn-shapes', STEPS); const { pg, snap, L, b } = S;
  await L.newPage(pg, 'Shapes'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(400);
  await pg.keyboard.press('Escape'); await pg.mouse.click(700, 450); await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  await L.glide(pg, 720, 460, 2);
  await S.title('Learn gitfri', 'Cut and combine shapes', 'Half circles, rings, cut-outs and joined shapes, without leaving the canvas.');
  const rec = await S.start(); await pg.waitForTimeout(2600); await snap();
  await S.title(); await pg.waitForTimeout(700);
  const arc = async (label) => { const p = pg.locator(`[data-arc-preset="${label}"]`).first(); if (await p.count()) { await L.clickLoc(pg, p, 30); await pg.waitForTimeout(1100); } else console.log('no arc', label); };
  const bool = async (op) => { const p = pg.locator(`[data-boolean="${op}"]`).first(); if (await p.count()) { await L.clickLoc(pg, p, 30); await pg.waitForTimeout(1300); } else console.log('no bool', op); };
  const fill = async (hex) => { const f = pg.locator('[data-fill-editor] input').first(); if (await f.count()) { await L.clickLoc(pg, f, 25); await pg.keyboard.press('Control+a'); await L.typeSlow(pg, hex, 40); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500); } };
  // 1 arcs
  await S.step(1, 900);
  await S.key('o', ['O']); await pg.waitForTimeout(500);
  await S.drag(140, 210, 360, 430, 30, ['Shift']); await pg.waitForTimeout(700); await fill('FF6A3D');
  await arc('Half'); await arc('Quarter'); await arc('Ring'); await snap();
  await arc('Half ring'); await snap();
  // 2 subtract
  await S.step(2, 900);
  await pg.keyboard.press('Escape'); await S.key('r', ['R']); await pg.waitForTimeout(300);
  await S.drag(440, 220, 660, 440, 28); await pg.waitForTimeout(500); await fill('006EFF');
  await S.key('o', ['O']); await pg.waitForTimeout(300);
  await S.drag(560, 160, 720, 320, 28, ['Shift']); await pg.waitForTimeout(500);
  await pg.keyboard.down('Shift'); await L.click(pg, 470, 420, 25); await pg.keyboard.up('Shift'); await pg.waitForTimeout(800); await snap();
  await S.keys(['⌥', '⇧', 'S']); await bool('subtract'); await snap();
  // 3 union / intersect / exclude
  await S.step(3, 900);
  await pg.keyboard.press('Escape'); await S.key('o', ['O']);
  await S.drag(780, 240, 960, 420, 28, ['Shift']); await pg.waitForTimeout(400); await fill('7C3AED');
  await S.key('o', ['O']);
  await S.drag(880, 240, 1060, 420, 28, ['Shift']); await pg.waitForTimeout(400);
  await pg.keyboard.down('Shift'); await L.click(pg, 810, 330, 25); await pg.keyboard.up('Shift'); await pg.waitForTimeout(800);
  await bool('union'); await snap();
  await S.key('Meta+z', ['⌘', 'Z']); await pg.waitForTimeout(900);
  await L.click(pg, 810, 330, 25); await pg.keyboard.down('Shift'); await L.click(pg, 1030, 330, 25); await pg.keyboard.up('Shift'); await pg.waitForTimeout(700);
  await bool('intersect'); await snap();
  await S.key('Meta+z', ['⌘', 'Z']); await pg.waitForTimeout(900);
  await L.click(pg, 810, 330, 25); await pg.keyboard.down('Shift'); await L.click(pg, 1030, 330, 25); await pg.keyboard.up('Shift'); await pg.waitForTimeout(700);
  await bool('exclude'); await pg.waitForTimeout(900); await snap();
  // 4 flatten the ring
  await S.step(4, 2400);
  await pg.evaluate(() => window.__step(0));
  await L.glide(pg, 250, 232, 30); await pg.mouse.click(250, 232, { button: 'right' }); await pg.waitForTimeout(900); await snap();
  const sh = pg.locator('[data-menu-item="Shape"]').first(); if (await sh.count()) { const bb = await sh.boundingBox(); await L.glide(pg, bb.x + 30, bb.y + bb.height / 2, 20); await pg.mouse.move(bb.x + 40, bb.y + bb.height / 2); await pg.waitForTimeout(700); }
  const fl = pg.locator('[data-menu-item="Flatten"]').first();
  if (await fl.count()) { await L.clickLoc(pg, fl, 25); } else { console.log('no flatten'); await pg.keyboard.press('Escape'); }
  await pg.waitForTimeout(900); await S.step(4, 1400); await snap();
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(400); await L.click(pg, 700, 640, 25); await pg.waitForTimeout(1500);
  await S.step(0); await pg.waitForTimeout(500);
  if (rec) await rec.stop();
  await b.close();
})();
