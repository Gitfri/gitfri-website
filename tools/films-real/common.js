const L = require('./lib'), Y = require('./layers');
exports.setup = async (name, { theme = process.env.THEME || 'light', extra = '', query = '' } = {}) => {
  const b = await L.launch(); const c = await L.ctx(b, { theme, extra });
  await c.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://localhost:3005' });
  const pg = await L.page(c, { wait: 9000, query });
  const SHOT = process.env.SHOT; let n = 0;
  const snap = async () => SHOT && pg.screenshot({ path: `/tmp/${name}-${n++}.png` });
  const ops = a => pg.evaluate(o => window.__ccOps(o), a);
  const agent = (ids, text, state = 'editing', changed = []) => pg.evaluate(([ids, text, state, changed]) => window.__ccAgent({ by: 'tural', via: 'Claude', state, created: ids, changed, ids: [...ids, ...changed], text }), [ids, text, state, changed]);
  const ids = () => pg.evaluate(() => [...document.querySelectorAll('[data-design-id]')].map(e => [e.getAttribute('data-design-id'), (e.textContent || '').slice(0, 40)]));
  const byText = async t => (await pg.evaluate(t => { const els = [...document.querySelectorAll('[data-design-id]')]; const hit = els.filter(e => (e.textContent || '').trim() === t); return hit.map(e => e.getAttribute('data-design-id')); }, t));
  const seedPlans = async (pageName = 'Ideas') => {
    await L.newPage(pg, pageName); await pg.keyboard.press('Escape');
    const r1 = await ops([{ op: 'create', parent: 'canvas', node: { ...Y.plansFrame(0, 0), ref: 'page', children: [Y.heading, { ...Y.grid, ref: 'grid', children: Y.plans }] } }]);
    await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500); await pg.mouse.click(1300, 760); await pg.evaluate(L.FIT); await pg.waitForTimeout(1200);
    return r1.created;
  };
  const start = async () => SHOT ? null : L.recorder(pg, name, '/tmp/out');
  return { b, c, pg, snap, ops, agent, ids, byText, seedPlans, start, SHOT };
};
