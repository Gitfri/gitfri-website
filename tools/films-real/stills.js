// Product stills for the website, from the real editor (see README.md). THEME=dark|light.
const L = require('./lib');
const THEME = process.env.THEME || 'dark', OUT = process.env.OUT || '/tmp/darkshots';
const W = 1440, H = 900;
const away = async pg => { await pg.mouse.move(5, 600); await pg.evaluate(() => window.__cur && window.__cur(-80, -80)); await pg.waitForTimeout(300); };
const seed = async (pg, phone) => {
  await L.newPage(pg, 'Ideas'); await pg.keyboard.press('Escape');
  await pg.evaluate(() => window.__ccOps(window.__clubOps)); await pg.waitForTimeout(800);
  if (phone) { await pg.evaluate(() => window.__ccOps(window.__phoneOps)); await pg.waitForTimeout(800); }
};
const which = process.argv.slice(2);
(async () => {
  const b = await L.launch();
  const open = async () => { const c = await L.ctx(b, { w: W, h: H, theme: THEME, dsf: 2 }); return [c, await L.page(c, { wait: 9000 })]; };
  if (which.includes('split')) {
    const [c, pg] = await open();
    await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500);
    const ib = await pg.locator('iframe').first().boundingBox();
    const rel = await pg.frameLocator('iframe').first().locator('h1').first().evaluate(e => { const r = e.getBoundingClientRect(); return [(r.left + r.width * .3) / innerWidth, (r.top + r.height / 2) / innerHeight]; });
    await pg.mouse.click(ib.x + ib.width * rel[0], ib.y + ib.height * rel[1]); await pg.waitForTimeout(800);
    await pg.locator('[data-view-tab=split]').first().click(); await pg.waitForTimeout(4000);
    await pg.evaluate(L.ZSEL); await pg.waitForTimeout(1500);
    await pg.mouse.move(350, 700); await pg.mouse.down({ button: 'middle' }); await pg.mouse.move(370, 790, { steps: 10 }); await pg.mouse.up({ button: 'middle' }); await pg.waitForTimeout(800);
    await away(pg); await pg.screenshot({ path: `${OUT}/split.png` }); await c.close();
  }
  if (which.includes('claude')) {
    const [c, pg] = await open();
    await seed(pg, false); await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(400);
    await pg.mouse.click(800, 150); await pg.waitForTimeout(300); await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
    const ids = await pg.evaluate(() => [...document.querySelectorAll('[data-design-id]')].map(e => e.getAttribute('data-design-id')));
    await pg.evaluate(ids => window.__ccAgent({ by: 'tural', via: 'Claude', state: 'editing', created: ids.slice(-30), text: 'Laying out the plans' }), ids);
    await pg.waitForTimeout(1250); await away(pg); await pg.screenshot({ path: `${OUT}/claude.png` }); await c.close();
  }
  if (which.includes('changes')) {
    // The Board: three tasks with owners (a teammate, another teammate, Claude) and due dates, next to the fake PRs and edits.
    const [c, pg] = await open();
    await pg.locator('[data-view-tab="changes"]').first().click(); await pg.waitForTimeout(1500);
    const day = n => { const d = new Date(Date.now() + n * 864e5); return d.toISOString().slice(0, 10); };
    for (const [t, owner, due] of [['Show the pickup times under the hero', 'andrea', day(4)], ['Add a gluten-free note to the menu', 'maya', day(1)], ['Make the order button stand out', 'Claude', null]]) {
      await pg.locator('[data-request-input]').first().fill(t);
      await pg.locator('[data-owner-button]').first().click(); await pg.waitForTimeout(300);
      await pg.locator('[data-owner-option]').filter({ hasText: owner }).first().click(); await pg.waitForTimeout(300);
      if (due) await pg.locator('[data-due-input]').first().evaluate((e, v) => { Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, due);
      await pg.waitForTimeout(300);
      await pg.locator('[data-request-input]').first().click(); await pg.keyboard.press('Enter'); await pg.waitForTimeout(600);
    }
    await away(pg); await pg.screenshot({ path: `${OUT}/changes.png` }); await c.close();
  }
  if (which.includes('device')) {
    const [c, pg] = await open();
    await seed(pg, true); await pg.mouse.click(900, 140); await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
    await pg.getByText('Bread club — Phone').first().click(); await pg.waitForTimeout(1200);
    await away(pg); await pg.screenshot({ path: `${OUT}/device.png` }); await c.close();
  }
  await b.close();
})();
