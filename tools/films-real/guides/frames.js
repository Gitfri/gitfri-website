module.exports = {
  async run(S) {
    const { pg, snap, L } = S;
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
  },
};
