// Product stills for gitfri.com in the app's own look (Quiet, Charcoal). See README.md.
const L = require('../films-real/lib');
const club = require('../shots/merrowby-pages');
const OUT = process.env.OUT || '/tmp/stills';
require('fs').mkdirSync(OUT, { recursive: true });
const URL0 = process.env.EDITOR || 'http://localhost:3005/zmock';
const strip = n => { if (Array.isArray(n)) return n.map(strip); if (n && typeof n === 'object') { const { ref, ...r } = n; if (r.children) r.children = strip(r.children); return r; } return n; };
async function open(b, { me = 'tural', query = '&sketch=1', w = 1440, h = 900, floating = true, agentLook = true, extra = '', wait = 2500, dsf = 2, prep } = {}) {
  const c = await L.ctx(b, { w, h, theme: 'dark', dsf, extra: `try{localStorage.setItem('cc.look','quiet');localStorage.setItem('cc.grey','charcoal');localStorage.setItem('cc.floating','${+floating}');localStorage.setItem('cc.agentLook','${+(agentLook || floating)}')}catch(e){}
document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#__cur,nextjs-portal{display:none!important}';document.head.append(s)});` + extra });
  await prep?.(c);
  const pg = await c.newPage();
  pg.on('pageerror', e => console.log('pageerror:', String(e).slice(0, 200)));
  await pg.goto(`${URL0}?me=${me}${query}`, { timeout: 180000 });
  await pg.locator('[data-tool-dock]').first().waitFor({ timeout: 90000 });
  await pg.waitForFunction(() => !!window.__ccDesign?.());
  await pg.waitForTimeout(wait);
  const x = {
    c, pg,
    make: async (specs, page = 'designs') => { const r = await pg.evaluate(([s, p]) => { const o = window.__ccDesign(); if (!o.get(p)) o.put({ id: p, type: 'page', name: 'Designs', children: [] }); return o.create(p, s); }, [strip(specs), page]); await pg.waitForTimeout(1800); return r; },
    id: (name, n = 0, under) => pg.evaluate(([name, n, under]) => { const o = window.__ccDesign(); const out = []; const go = id => { const x = o.get(id); if (!x) return; if (x.name === name) out.push(id); (x.children || []).forEach(go); }; go(under || 'designs'); return out[n]; }, [name, n, under]),
    patch: (id, p) => pg.evaluate(([i, p]) => window.__ccDesign().patch(i, p), [id, p]),
    agent: e => pg.evaluate(e => window.__ccAgent({ by: 'tural', ...e }), e),
    fit: async () => { await pg.keyboard.press('Shift+Digit1'); await pg.waitForTimeout(900); },
    esc: async () => { await pg.evaluate(() => document.activeElement?.blur()); await pg.keyboard.press('Escape'); await pg.waitForTimeout(150); },
    box: id => pg.locator(`[data-design-id="${id}"]`).first().boundingBox(),
    place: async (id, [px, py, pw]) => {
      const mid = [w / 2, h / 2]; await pg.mouse.move(...mid);
      for (let i = 0; i < 70; i++) { const r = pw / (await x.box(id)).width; if (Math.abs(r - 1) < .004) break; await pg.keyboard.down('Control'); await pg.mouse.wheel(0, Math.max(-30, Math.min(30, -Math.log(r) * 100))); await pg.keyboard.up('Control'); await pg.waitForTimeout(60); }
      for (let i = 0; i < 4; i++) { const q = await x.box(id); await pg.mouse.wheel(q.x - px, q.y - py); await pg.waitForTimeout(200); }
      await pg.waitForTimeout(700); return x.box(id);
    },
    click: async (id, pos = { x: 6, y: 6 }, o = {}) => { await pg.locator(`[data-design-id="${id}"]`).first().click({ position: pos, force: true, ...o }); await pg.waitForTimeout(400); },
    // floating look: Layers opens from its button; picking a layer there brings the Design panel in
    layers: async () => { if (!await pg.locator('[data-layers-panel]').count()) { await pg.locator('[data-show-layers]').click(); await pg.waitForTimeout(500); } },
    noLayers: async () => { if (await pg.locator('[data-layers-panel]').count()) { await pg.keyboard.press('Alt+Digit1'); await pg.waitForTimeout(500); } },
    away: async () => { await pg.mouse.move(w / 2, h - 3); await pg.waitForTimeout(500); },
    shot: async (name, clip) => { await pg.screenshot({ path: `${OUT}/${name}.png`, ...(clip ? { clip } : {}) }); console.log('shot', name); },
    done: () => c.close(),
  };
  return x;
}
module.exports = { L, club, open, OUT };
