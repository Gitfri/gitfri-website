// The Learn tutorial films (frames, shapes): a title card, then the guide's steps as captions over the real editor.
// Captions use the step titles and words from the app's Learn guides (canvas-code lib/learn/articles.ts).
const L = require('./lib');
const MARK = 'http://localhost:3005/gitfri-mark.svg';
const CSS = `
#__lt{pointer-events:none;position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;
  background:rgba(243,242,238,.72);backdrop-filter:blur(22px) saturate(1.2);transition:opacity .6s;font-family:-apple-system,system-ui,sans-serif;color:#1c1b19}
html.dark #__lt{background:rgba(26,26,26,.72);color:#f2f2f2}
#__lt .k{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#0b5cd6}html.dark #__lt .k{color:#add7ff}
#__lt .k img{width:26px;height:26px}
#__lt h1{margin:0;font-size:54px;font-weight:700;letter-spacing:-1.6px}
#__lt p{margin:0;font-size:19px;opacity:.7;letter-spacing:-.2px}
#__lc{pointer-events:none;position:fixed;left:18px;bottom:84px;z-index:2147483600;width:300px;padding:12px 14px 13px;border-radius:6px;background:rgba(28,27,25,.92);color:#f4f3ef;
  font-family:-apple-system,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);transition:opacity .35s, transform .35s;opacity:0;transform:translateY(8px)}
html.dark #__lc{background:rgba(44,44,44,.96);box-shadow:0 0 0 1px rgba(255,255,255,.12),0 10px 30px rgba(0,0,0,.5)}
#__lc .s{font-size:10.5px;color:#8ec5ff;letter-spacing:.2px;display:flex;align-items:center;gap:8px}
#__lc .bar{flex:1;height:2px;background:rgba(255,255,255,.15);border-radius:2px;overflow:hidden}#__lc .bar i{display:block;height:100%;background:#1f9aff;transition:width .5s}
#__lc b{display:block;margin-top:6px;font-size:14.5px;font-weight:600;letter-spacing:-.2px}
#__lc span.t{display:block;margin-top:3px;font-size:12px;line-height:1.4;color:#c3c1ba}`;
async function install(pg) {
  await pg.evaluate(([css, mark]) => {
    const st = document.createElement('style'); st.textContent = css; document.head.append(st);
    const c = document.createElement('div'); c.id = '__lc'; c.innerHTML = '<div class="s"><em></em><div class="bar"><i></i></div></div><b></b><span class="t"></span>'; document.body.append(c);
    window.__title = (h, p) => { let t = document.getElementById('__lt'); if (!t) { t = document.createElement('div'); t.id = '__lt'; document.body.append(t); }
      t.innerHTML = `<div class="k"><img src="${mark}">Learn gitfri</div><h1></h1><p></p>`; t.querySelector('h1').textContent = h; t.querySelector('p').textContent = p; t.style.opacity = 1; };
    window.__untitle = () => { const t = document.getElementById('__lt'); if (t) { t.style.opacity = 0; setTimeout(() => t.remove(), 700); } };
    window.__step = (i, n, title, body) => { c.style.opacity = 0; c.style.transform = 'translateY(8px)'; setTimeout(() => {
      c.querySelector('em').textContent = `Step ${i} of ${n}`; c.querySelector('.bar i').style.width = (i / n * 100) + '%';
      c.querySelector('b').textContent = title; c.querySelector('.t').textContent = body; c.style.opacity = 1; c.style.transform = 'none'; }, 250); };
    window.__nostep = () => { c.style.opacity = 0; };
  }, [CSS, MARK]);
}
const title = (pg, h, p) => pg.evaluate(([h, p]) => window.__title(h, p), [h, p]);
const untitle = pg => pg.evaluate(() => window.__untitle());
const step = (pg, i, n, t, b) => pg.evaluate(a => window.__step(...a), [i, n, t, b]);
async function drag(pg, x0, y0, x1, y1, n = 34, mods = []) {
  await L.glide(pg, x0, y0, 25); for (const m of mods) await pg.keyboard.down(m); await pg.mouse.down();
  for (let i = 1; i <= n; i++) { const t = i / n, e = 1 - Math.pow(1 - t, 3); const x = x0 + (x1 - x0) * e, y = y0 + (y1 - y0) * e; await pg.mouse.move(x, y); await pg.evaluate(([a, b]) => window.__cur(a, b), [x, y]); await pg.waitForTimeout(18); }
  await pg.mouse.up(); for (const m of mods) await pg.keyboard.up(m); L.glide(pg, x1, y1, 1);
}
// Key caps shown in the middle top while a shortcut is pressed.
async function key(pg, label, k) {
  await pg.evaluate(l => { const d = document.createElement('div'); d.textContent = l;
    d.style.cssText = 'position:fixed;left:50%;top:70px;transform:translateX(-50%);z-index:2147483601;min-width:34px;padding:6px 10px;text-align:center;border-radius:6px;background:#fff;color:#1c1b19;font:600 16px -apple-system,system-ui;box-shadow:0 1px 0 rgba(0,0,0,.15),0 6px 18px rgba(0,0,0,.15);transition:opacity .4s';
    document.body.append(d); setTimeout(() => { d.style.opacity = 0; setTimeout(() => d.remove(), 450); }, 900); }, label);
  await pg.keyboard.press(k);
}
// A new empty canvas page, with the start templates closed and the layers list hidden.
async function blank(pg, name = 'Learn') {
  await L.newPage(pg, name); await pg.keyboard.press('Escape'); await pg.waitForTimeout(500);
  const x = pg.locator('[data-start-templates] button[aria-label="Close"]').first(); if (await x.count()) await x.click();
  await pg.keyboard.press('Escape'); await pg.waitForTimeout(300);
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(600);
}
module.exports = { install, title, untitle, step, drag, key, blank };
