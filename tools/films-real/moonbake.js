process.env.SITE ||= 'demo-site'; // the bakery
// The bread club stills on the home page (img/next/hero-*.webp, app-agents.webp): a project with no repo yet, dark,
// 1440x900. The design is ../shots/club-canvas.js.
// node moonbake.js hero agents -> /tmp/rich/*.png
const L = require('./lib');
const { away, ago, OUT } = require('./rich');
const { desktop, phone, cafe } = require('../shots/club-canvas');
const which = process.argv.slice(2);
(async () => {
  const b = await L.launch();
  const open = async ({ halftone = true } = {}) => {
    const c = await L.ctx(b, { w: 1440, h: 900, theme: 'dark', dsf: 2 });
    const pg = await L.page(c, { wait: 7000, query: '&sketch=1' });
    const nodes = [desktop(halftone), phone()];
    const made = (await pg.evaluate(o => window.__ccOps(o), nodes.map(node => ({ op: 'create', parent: 'canvas', node })))).created;
    await pg.waitForTimeout(2500); await pg.keyboard.press('Escape');
    return { c, pg, made, ops: a => pg.evaluate(o => window.__ccOps(o), a), agent: e => pg.evaluate(e => window.__ccAgent({ by: 'tural', ...e }), e) };
  };
  const row = (pg, id) => pg.locator(`[data-layer-row="${id}"]`).first();
  const expand = async (pg, id) => { if (await row(pg, id).getAttribute('aria-expanded') !== 'true') await row(pg, id).locator('button').first().click(); await pg.waitForTimeout(250); };
  // The page at x 349, y 121 and 498 wide: the home page's overlay boxes are measured from this.
  const place = async (pg, id, [x, y, w]) => {
    const box = () => pg.locator(`[data-design-id="${id}"]`).first().boundingBox();
    await pg.mouse.move(700, 500);
    for (let i = 0; i < 60; i++) { const r = w / (await box()).width; if (Math.abs(r - 1) < .004) break;
      await pg.keyboard.down('Control'); await pg.mouse.wheel(0, Math.max(-30, Math.min(30, -Math.log(r) * 100))); await pg.keyboard.up('Control'); await pg.waitForTimeout(60); }
    for (let i = 0; i < 4; i++) { const q = await box(); await pg.mouse.wheel(q.x - x, q.y - y); await pg.waitForTimeout(200); }
    await pg.waitForTimeout(800);
    return box();
  };
  const shot = async (pg, name) => { await away(pg); await pg.screenshot({ path: `${OUT}/${name}.png` }); };
  if (which.includes('hero')) {
    const sub = 'Choose your loaf the night before. We bake it at 4am in Alfama and keep it warm until you come by.';
    const stories = {
      claude: { via: 'Claude', look: ['hero'], reading: 'Looking at Hero', done: 'Made the hero warmer: a sunrise glow behind it, crust-red headline and button.',
        ops: m => [['hero', { fill: 'linear-gradient(180deg, #f6c992 0%, #f7f2ea 85%)' }], ['head', { color: '#96411a' }], ['join', { fill: '#b5561f' }],
          ['phero', { fill: 'linear-gradient(180deg, #f6c992 0%, #f7f2ea 85%)' }], ['phead', { color: '#96411a' }], ['pjoin', { fill: '#b5561f' }]].map(([id, props]) => ({ op: 'update', id: m[id], props })) },
      codex: { via: 'Codex', look: ['plans'], reading: 'Looking at Plans', done: 'Added a fourth plan for cafés: the Café box, €79 a week.',
        ops: m => [{ op: 'create', parent: m.plans, node: cafe() }] },
      gemini: { via: 'Gemini', look: ['text'], reading: 'Looking at Hero text', done: 'Rewrote the hero copy: warmer headline and a shorter line under it.',
        ops: m => [['head', 'Warm sourdough, saved for your Saturday.'], ['sub', sub], ['phead', 'Warm sourdough, saved for your Saturday.'], ['psub', sub]].map(([id, text]) => ({ op: 'update', id: m[id], props: { text } })) },
    };
    for (const [name, s] of Object.entries(stories)) {
      const { c, pg, made, ops, agent } = await open();
      for (const id of ['page', 'hero', 'photo']) await expand(pg, made[id]);
      await pg.evaluate(() => document.activeElement?.blur()); await pg.keyboard.press('Escape');
      await place(pg, made.page, [349, 121, 498]); await pg.waitForTimeout(1500);
      if (name === 'claude') {
        await shot(pg, 'hero-before');
        const pct = await pg.evaluate(ids => ids.map(id => { const r = document.querySelector(`[data-design-id="${id}"]`).getBoundingClientRect(); return [r.x / 14.4, r.y / 9, r.width / 14.4, r.height / 9].map(n => +n.toFixed(1)); }), ['hero', 'plans', 'text'].map(id => made[id]));
        console.log('overlay boxes (hero, plans, hero text)', JSON.stringify(pct));
      }
      await agent({ via: s.via, state: 'looking', ids: s.look.map(id => made[id]), text: s.reading });
      await pg.waitForTimeout(700); await shot(pg, name === 'claude' ? 'hero-working' : `hero-${name}-working`);
      await ops(s.ops(made)); await pg.waitForTimeout(1500);
      await agent({ via: s.via, state: 'done', ids: s.look.map(id => made[id]), text: s.done });
      await pg.waitForTimeout(1500); await shot(pg, name === 'claude' ? 'hero-done' : `hero-${name}-done`);
      await c.close();
    }
  }
  if (which.includes('agents')) {
    const e = (min, state, text, n) => ({ id: 'e' + min + state, at: ago(min), by: 'tural', via: 'Claude', state, text, ids: Array.from({ length: n }, (_, i) => 'x' + i), ...(state === 'note' ? { change: 'c' + min } : {}) });
    const log = [e(.5, 'looking', 'Looking at Bread club — Phone', 1), e(.6, 'note', 'Built a phone version of the Bread club page', 60), e(1, 'note', 'Added an “out of the oven” card to the hero photo', 6), e(2, 'note', 'Fitted the photos', 4), e(3, 'note', 'Put in new pictures for the three plans', 3), e(4, 'note', 'Built the bread club page from the brief', 48)];
    const { c, pg, made, agent } = await open({ halftone: false }); await pg.evaluate(l => window.__ccLog(l), log);
    await expand(pg, made.page);
    await row(pg, made.ways).click(); await pg.waitForTimeout(300); await expand(pg, made.ways);
    await pg.locator('[data-project-menu-button]').first().click(); await pg.waitForTimeout(500); await pg.locator('[data-project-menu-agent-log]').first().click(); await pg.waitForTimeout(1000);
    await place(pg, made.page, [349, 121, 498]);
    await agent({ via: 'Claude', state: 'editing', created: [], changed: [made.phead, made.psub, made.pjoin], text: 'Fitting the phone version: stacked hero, plans in a column' });
    await pg.waitForTimeout(1300); await shot(pg, 'app-agents'); await c.close();
  }
  await b.close();
})();
