const LC = require('./learn-common');
const STEPS = [
  { title: 'Press F', body: 'The panel lists ready sizes: iPhone, iPad, MacBook, Instagram posts and stories, slides and paper. Click one and the frame appears next to your work.' },
  { title: 'Or drag any size', body: 'With F on, drag on the canvas to draw a frame exactly as big as you want.' },
  { title: "Change a frame's size later", body: 'Select it and pick another size in the panel, or flip it between portrait and landscape.' },
  { title: 'Templates', body: 'Sign in, dashboard, portfolio, waitlist and more. Find them in the F panel or the command palette (⌘/).' },
];
(async () => {
  const S = await LC.setup('learn-frames', STEPS); const { pg, snap, L, b } = S;
  await L.newPage(pg, 'Ideas'); await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(400);
  await pg.keyboard.press('Escape'); await pg.mouse.click(700, 450); await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  await L.glide(pg, 720, 460, 2);
  await S.title('Learn gitfri', 'Frames, sizes and templates', 'Every screen starts as a frame. Here are the quick ways to make one.');
  const rec = await S.start(); await pg.waitForTimeout(2600); await snap();
  await S.title(); await pg.waitForTimeout(700);
  // 1
  await S.step(1, 900);
  await S.key('f', ['F']); await pg.waitForTimeout(1300); await snap();
  const iph = pg.locator('[data-frame-preset-item="iPhone 16 Pro"]').first();
  if (await iph.count()) { await L.clickLoc(pg, iph, 35); } else console.log('no iphone preset');
  await pg.waitForTimeout(1800); await snap();
  await pg.keyboard.press('f'); await pg.waitForTimeout(900);
  const ig = pg.locator('[data-frame-preset-item="Desktop"]').first();
  if (await ig.count()) { await ig.scrollIntoViewIfNeeded(); await L.clickLoc(pg, ig, 35); } else console.log('no ig preset');
  await pg.waitForTimeout(1800); await snap();
  // 2
  await S.step(2, 600);
  await S.key('f', ['F']); await pg.waitForTimeout(600);
  await pg.evaluate(L.FIT); await pg.waitForTimeout(900);
  await S.drag(...(process.env.DRAG || '760,220,1010,560').split(',').map(Number), 40); await pg.waitForTimeout(1500); await snap();
  // 3
  await S.step(3, 900);
  const sel = pg.locator('[data-frame-preset]').first();
  if (await sel.count()) { await sel.scrollIntoViewIfNeeded(); const bb = await sel.boundingBox(); await L.glide(pg, bb.x + bb.width / 2, bb.y + bb.height / 2, 30); await S.L.press(pg, bb.x + bb.width / 2, bb.y + bb.height / 2);
    const opts = await sel.evaluate(s => [...s.options].map(o => o.value + '|' + o.textContent)); console.log(opts.slice(0, 40).join(' ; '));
    await sel.selectOption(process.env.PRESET || 'iPad mini').catch(e => console.log('select', String(e).slice(0, 120))); }
  else console.log('no preset select');
  await pg.waitForTimeout(1500); await snap();
  const rot = pg.locator('[data-frame-orientation]').first();
  if (await rot.count()) { await L.clickLoc(pg, rot, 30); } await pg.waitForTimeout(900); await pg.evaluate(L.ZSEL); await pg.waitForTimeout(1300); await snap();
  // 4
  await S.step(4, 700);
  await S.key('f', ['F']); await pg.waitForTimeout(900);
  const tpl = pg.locator('[data-tool-template]').nth(Number(process.env.TPL || 1));
  if (await tpl.count()) { await tpl.scrollIntoViewIfNeeded(); await pg.waitForTimeout(500); await L.clickLoc(pg, tpl, 40); } else console.log('no tpl');
  await pg.waitForTimeout(2500); await snap();
  await pg.evaluate(L.FIT); await pg.waitForTimeout(2200); await snap();
  await S.step(0); await pg.waitForTimeout(500);
  if (rec) await rec.stop();
  await b.close();
})();
