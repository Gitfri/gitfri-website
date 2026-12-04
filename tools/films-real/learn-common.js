const L = require('./lib'), C = require('./common'), { OVERLAY } = require('./tut');
exports.setup = async (slug, steps) => {
  const name = slug + (process.env.THEME === 'dark' ? '-dark' : '');
  const S = await C.setup(name, { extra: OVERLAY });
  const { pg } = S;
  S.name = name; S.times = []; S.L = L;
  const n = steps.length;
  S.step = async (i, wait = 0) => {
    const s = steps[i - 1] || {};
    if (S.SHOT) await S.snap();
    if (i && S.t0) S.times.push({ n: i, title: s.title, start: +((Date.now() - S.t0) / 1000).toFixed(1) });
    await pg.evaluate(([i, n, t, d]) => window.__step(i, n, t, d), [i, n, s.title, s.body]); await pg.waitForTimeout(wait);
  };
  S.hide = () => pg.evaluate(() => window.__step(0));
  S.keys = async (k, ms) => pg.evaluate(([k, ms]) => window.__keys(k, ms), [k, ms]);
  S.title = async (kicker, h, p) => pg.evaluate(([a, b, c]) => window.__title(a, b, c), [kicker, h, p]);
  S.drag = async (x0, y0, x1, y1, n = 30, mods = []) => { await L.glide(pg, x0, y0, 25); for (const m of mods) await pg.keyboard.down(m); await pg.mouse.down(); for (let i = 1; i <= n; i++) { const t = i / n, e = 1 - Math.pow(1 - t, 3); const x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e; await pg.mouse.move(x, y); await pg.evaluate(([a, b2]) => window.__cur(a, b2), [x, y]); await pg.waitForTimeout(16); } await pg.mouse.up(); for (const m of mods) await pg.keyboard.up(m); };
  S.key = async (k, label) => { if (label) await S.keys(label); await pg.waitForTimeout(250); await pg.keyboard.press(k); };
  S.clickSel = async (sel, steps = 30, wait = 700) => { const l = pg.locator(sel).first(); await l.waitFor({ state: 'attached', timeout: 3000 }).catch(() => {}); if (!await l.count()) { console.log('missing', sel); return false; } await l.scrollIntoViewIfNeeded(); await L.clickLoc(pg, l, steps); await pg.waitForTimeout(wait); return true; };
  S.hover = async (sel, steps = 30) => { const l = pg.locator(sel).first(); await l.waitFor({ state: 'attached', timeout: 3000 }).catch(() => {}); if (!await l.count()) { console.log('missing', sel); return null; } const bb = await l.boundingBox(); await L.glide(pg, bb.x + bb.width / 2, bb.y + bb.height / 2, steps); return bb; };
  S.box = async sel => { const l = pg.locator(sel).first(); return (await l.count()) ? l.boundingBox() : null; };
  S.layer = async id => S.box(`[data-design-id="${id}"]`);
  S.field = async (sel, text) => { const l = pg.locator(sel).first(); if (!await l.count()) { console.log('missing', sel); return; } await L.clickLoc(pg, l, 25); await pg.keyboard.press('Control+a'); await L.typeSlow(pg, text, 45); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500); };
  S.fill = hex => S.field('[data-fill-editor] input', hex);
  S.type = (t, d = 45) => L.typeSlow(pg, t, d);
  S.wait = ms => pg.waitForTimeout(ms);
  return S;
};
exports.emptyPage = async (S, name = 'Ideas') => {
  const { pg } = S;
  await L.newPage(pg, name); await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(400);
  await pg.keyboard.press('Escape'); await pg.mouse.click(700, 450); await pg.keyboard.press('Escape'); await pg.waitForTimeout(400);
};
// The fake Home (canvas-code app/zhome, not committed) with pictures on the cards and teammates live.
exports.home = async (S, extra = '') => {
  const { c, pg } = S; const fs = require('fs');
  await c.route('**/api/thumb/**', async r => {
    const slug = new URL(r.request().url()).pathname.split('/').pop(); const f = `/tmp/thumbs/${slug}.png`;
    if (!fs.existsSync(f)) return r.fulfill({ status: 404, body: '' });
    const u = 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
    await r.fulfill({ status: 200, contentType: 'text/html', headers: { 'X-Gitfri-Thumb': '1' }, body: `<body style="margin:0"><img src="${u}" style="width:100%;height:100%;object-fit:cover;object-position:top;display:block"></body>` });
  });
  await pg.evaluate(() => { localStorage.setItem('cc.recent', JSON.stringify([{ slug: 'moonbake', at: Date.now() - 3e5 }, { slug: 'loaf-and-co', at: Date.now() - 4e6 }, { slug: 'bean-and-co', at: Date.now() - 9e7 }, { slug: 'saturday-market', at: Date.now() - 2e8 }])); localStorage.removeItem('cc.starred'); });
  await c.addInitScript(`window.__ccHomeLive = { p1: [{ login: 'maya', color: '#e0457b' }, { login: 'andrea', color: '#1f9d55' }], p4: [{ login: 'maya', color: '#e0457b' }] };` + extra);
  await pg.goto('http://localhost:3005/zhome', { timeout: 180000 }); await pg.waitForTimeout(4000);
};
// The bread club page on a fresh "Ideas" page, fitted. Returns { club, grid, ... } ids.
exports.club = async (S, { layers = false, designs = false } = {}) => {
  const { pg } = S;
  if (designs) {
    const Y = require('./layers');
    if (!await pg.locator('[data-page-row]').count()) { await pg.keyboard.press('Alt+Digit1'); await pg.waitForTimeout(600); }
    const des = pg.locator('[data-page-row="designs"]').first(); if (await des.count()) { await des.click(); await pg.waitForTimeout(600); } else console.log('no designs row');
    await pg.keyboard.press('Escape');
    const r = await S.ops([{ op: 'create', parent: 'canvas', node: { ...Y.clubFrame(0, -1600), ref: 'club', children: [Y.heading, { ...Y.grid, ref: 'grid', children: Y.plans }] } }]);
    await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500); await pg.mouse.click(1300, 760); await pg.evaluate(L.FIT); await pg.waitForTimeout(1200);
    S.made = r.created;
  } else S.made = await S.seedClub('Ideas');
  if (layers) { await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500); await pg.evaluate(L.FIT); await pg.waitForTimeout(900); }
  await pg.keyboard.press('Escape'); return S.made;
};
// Children ids of a layer, in order.
exports.kids = (S, id) => S.pg.evaluate(id => [...document.querySelector(`[data-design-id="${id}"]`).querySelectorAll(':scope > [data-design-id], :scope > * > [data-design-id]')].map(e => e.getAttribute('data-design-id')), id);
exports.textId = async (S, t) => (await S.byText(t))[0];
