const L = require('./lib'), C = require('./common'), { OVERLAY } = require('./tut');
const sleep = ms => new Promise(r => setTimeout(r, ms));
exports.setup = async (name, steps) => {
  const S = await C.setup(name, { extra: OVERLAY });
  const { pg } = S;
  const n = steps.length;
  S.step = async (i, wait = 0) => { const s = steps[i - 1] || {}; await pg.evaluate(([i, n, t, d]) => window.__step(i, n, t, d), [i, n, s.title, s.body]); await pg.waitForTimeout(wait); };
  S.keys = async (k, ms) => pg.evaluate(([k, ms]) => window.__keys(k, ms), [k, ms]);
  S.title = async (kicker, h, p) => pg.evaluate(([a, b, c]) => window.__title(a, b, c), [kicker, h, p]);
  S.drag = async (x0, y0, x1, y1, n = 30, mods = []) => { await L.glide(pg, x0, y0, 25); for (const m of mods) await pg.keyboard.down(m); await pg.mouse.down(); for (let i = 1; i <= n; i++) { const t = i / n, e = 1 - Math.pow(1 - t, 3); const x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e; await pg.mouse.move(x, y); await pg.evaluate(([a, b2]) => window.__cur(a, b2), [x, y]); await pg.waitForTimeout(16); } await pg.mouse.up(); for (const m of mods) await pg.keyboard.up(m); };
  S.key = async (k, label) => { if (label) await S.keys(label); await pg.waitForTimeout(250); await pg.keyboard.press(k); };
  S.L = L;
  return S;
};
