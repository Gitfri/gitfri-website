const L = require('./lib'), Y = require('./layers');
const SHOT = process.env.SHOT;
(async () => {
  const b = await L.launch(); const c = await L.ctx(b); const pg = await L.page(c, { wait: 9000 });
  const snap = async n => SHOT && pg.screenshot({ path: `/tmp/h-${n}.png` });
  const go = (loc, steps = 30) => L.clickLoc(pg, loc, steps);
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(600);
  await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
  await pg.locator('[data-view-tab=split]').click(); await pg.waitForTimeout(5000); await pg.locator('[data-view-tab=design]').click(); await pg.waitForTimeout(1500);
  await pg.evaluate(L.FIT); await pg.waitForTimeout(1200);
  // Move the pages down a little, clear of the Preview button.
  await pg.mouse.move(595, 400); await pg.mouse.wheel(0, -50); await pg.waitForTimeout(800);
  const rec = SHOT ? null : await L.recorder(pg, 'hero', '/tmp/out');
  await L.glide(pg, 1100, 700, 2); await pg.waitForTimeout(700);
  // 1. click the headline inside index.html
  const ib = await pg.locator('iframe').first().boundingBox();
  const fr = pg.frameLocator('iframe').first();
  const rel = await fr.locator('h1').first().evaluate(e => { const r = e.getBoundingClientRect(); return [r.left + r.width * 0.3, r.top + r.height * 0.5]; });
  const k = ib.width / await pg.locator('iframe').first().evaluate(e => e.clientWidth);
  const hx = ib.x + rel[0] * k, hy = ib.y + rel[1] * k;
  await L.click(pg, hx, hy, 45); await pg.waitForTimeout(1300); await snap(1);
  // 2. colour from the panel
  const hex = pg.locator('input[value="FBF6EE"], input[value="fbf6ee"]').first();
  if (await hex.count()) { await go(hex, 30); await pg.keyboard.press('Control+a'); await L.typeSlow(pg, 'F3BD72', 90); await pg.keyboard.press('Enter'); await pg.waitForTimeout(1300); }
  await snap(2);
  // 3. split view: the same element in the code
  await go(pg.locator('[data-view-tab=split]'), 35); await pg.waitForTimeout(3000); await snap(3);
  await go(pg.locator('[data-view-tab=design]'), 25); await pg.waitForTimeout(900);
  // 4. Claude builds a new section on a new page
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500);
  await L.newPage(pg, 'Bread club'); await L.glide(pg, 1150, 720, 30); await pg.waitForTimeout(300); await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500);
  const ops = a => pg.evaluate(o => window.__ccOps(o), a);
  const agent = (ids, text, state = 'editing') => pg.evaluate(([ids, text, state]) => window.__ccAgent({ by: 'tural', via: 'Claude', state, created: ids, ids, text }), [ids, text, state]);
  await agent([], 'Reading the site', 'looking'); await pg.waitForTimeout(1200);
  const r1 = await ops([{ op: 'create', parent: 'canvas', node: { ...Y.clubFrame(0, 0), ref: 'club', children: [Y.heading] } }]);
  const club = r1.created.club; await pg.evaluate(L.FIT); await agent([club], 'Laying out the bread club'); await pg.waitForTimeout(1400); await snap(4);
  const r2 = await ops([{ op: 'create', parent: club, node: { ...Y.grid, ref: 'grid' } }]); const grid = r2.created.grid;
  for (const [i, p] of Y.plans.entries()) {
    const r = await ops([{ op: 'create', parent: grid, node: { ...p, ref: 'p' } }]);
    await agent([r.created.p], ['Adding the weekly plan', 'Making the family table the one to pick', 'Adding office drop'][i]);
    await pg.evaluate(L.FIT); await pg.waitForTimeout(1300);
  }
  await snap(5); await pg.waitForTimeout(1500);
  // 5. Go live
  await go(pg.locator('[data-publish-button]').first(), 40); await pg.waitForTimeout(1400); const gl = pg.getByRole('button', { name: 'Go live', exact: true }).last(); if (await gl.count()) { const bb = await gl.boundingBox(); await L.glide(pg, bb.x + bb.width / 2, bb.y + bb.height / 2, 30); } await pg.waitForTimeout(2200); await snap(6);
  if (rec) await rec.stop();
  await b.close();
})();
