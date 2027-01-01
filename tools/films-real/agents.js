const L = require('./lib'), Y = require('./layers'), C = require('./common');
(async () => {
  const { b, pg, snap, ops, agent, seedPlans, start, byText } = await C.setup('agents');
  const made = await seedPlans();
  await pg.keyboard.press('Escape'); await pg.keyboard.press('Escape'); await L.place(pg, made.page, 100, 130, 1000);
  await L.glide(pg, 1120, 720, 2);
  const rec = await start(); await pg.waitForTimeout(600); await snap();
  // select the plans grid
  const plans = pg.locator(`[data-design-id="${made.grid}"]`);
  const pb = await plans.boundingBox();
  await L.click(pg, pb.x + pb.width * 0.5, pb.y + 6, 45); await pg.waitForTimeout(700);
  await L.clickLoc(pg, pg.locator('[data-ask-box] button').first(), 35); await pg.waitForTimeout(700); await snap();
  // the ask box is about what's selected
  await L.typeSlow(pg, 'add a plan for schools, and make small team the one to pick', 38); await pg.waitForTimeout(500); await snap();
  await L.clickLoc(pg, pg.locator('[data-ask-send]').first(), 30); await pg.waitForTimeout(1300);
  await snap(); await pg.keyboard.press('Escape'); await L.glide(pg, 1080, 660, 25);
  // Claude works through the connector
  await pg.evaluate(() => window.__ccOpened('Claude'));
  await agent([made.grid], 'Reading the plans', 'looking'); await pg.waitForTimeout(1800);
  await ops([{ op: 'update', id: made.grid, props: { columns: 4 } }]);
  const r = await ops([{ op: 'create', parent: made.grid, node: { ...Y.plan('School', '€4', 'a person, each month', ['Classes and clubs', 'Summer is free'], false, '#8a63c4'), ref: 'school' } }]);
  await agent([r.created.school], 'Adding a plan for schools'); await pg.waitForTimeout(2200); await snap();
  const fam = (await byText('Small team'))[0];
  const famCard = await pg.evaluate(id => document.querySelector(`[data-design-id="${id}"]`).parentElement.closest('[data-design-id]').getAttribute('data-design-id'), fam);
  const badge = await ops([{ op: 'create', parent: famCard, index: 0, node: { ref: 'badge', type: 'frame', name: 'Badge', layout: 'row', padding: [6, 12], radius: 99, fill: '#f2c063', width: 'hug', height: 'hug', children: [{ type: 'text', text: 'Most picked', fontSize: 13, fontWeight: 600, letterSpacing: -.1, fontFamily: 'Inter Tight', color: '#111111' }] } }]);
  await ops([{ op: 'update', id: famCard, props: { shadow: '0 30px 60px -20px rgba(17,17,17,0.45)' } }]);
  await agent([badge.created.badge], 'Making small team the one to pick', 'editing', [famCard]); await pg.waitForTimeout(2400); await snap();
  // the agent log
  // The agent log lives in the project name's menu (the top bar's robot button is gone).
  const menu = pg.locator('[data-project-menu-button]').first();
  if (await menu.count()) { await L.clickLoc(pg, menu, 40); await pg.waitForTimeout(700); await L.clickLoc(pg, pg.locator('[data-project-menu-agent-log]').first(), 25); await pg.waitForTimeout(2600); await snap(); }
  const entry = pg.locator('[data-agent-log-undo]').first();
  if (await entry.count()) { const eb = await entry.boundingBox(); await L.glide(pg, eb.x + eb.width / 2, eb.y + eb.height / 2, 30); await pg.waitForTimeout(1600); }
  if (rec) await rec.stop();
  await b.close();
})();
