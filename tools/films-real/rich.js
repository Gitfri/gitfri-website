process.env.SITE ||= 'demo-site'; // the bakery
// Richer product stills for the website (THEME=dark). node rich.js claude device split changes
const fs = require('fs'), path = require('path');
const L = require('./lib');
const THEME = process.env.THEME || 'dark', OUT = process.env.OUT || '/tmp/rich';
const W = 1440, H = 900;
const RICH = fs.readFileSync(path.join(__dirname, '../shots/club-rich.js'), 'utf8');
const away = async pg => { await pg.mouse.move(5, 600); await pg.evaluate(() => window.__cur && window.__cur(-80, -80)); await pg.waitForTimeout(300); };
const which = process.argv.slice(2);
const ago = m => Date.now() - m * 60e3;
module.exports = { L, RICH, away, ago, W, H, THEME, OUT };
if (require.main === module) (async () => {
  const b = await L.launch();
  const open = async (extra = '', me = 'tural') => { const c = await L.ctx(b, { w: W, h: H, theme: THEME, dsf: 2, extra }); await c.addInitScript({ content: RICH }); return [c, await L.page(c, { wait: 9000, me })]; };
  const seed = async (pg, phone) => {
    await L.newPage(pg, 'Ideas'); await pg.keyboard.press('Escape');
    const r = await pg.evaluate(() => window.__ccOps(window.__richOps)); await pg.waitForTimeout(800);
    if (phone) await pg.evaluate(() => window.__ccOps(window.__richPhoneOps));
    await pg.waitForTimeout(2500); return r;
  };
  for (const w of which) {
    const t0 = Date.now();
    try { await require('./rich-' + w)({ b, open, seed, L, away, ago, OUT, W, H }); } catch (e) { console.log(w, 'failed', e.message); }
    console.log(w, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  await b.close();
})();
