// node repo.js: the three pictures in "bring the repo you already have" on the home page (img/look/repo-*.webp come from
// webp.py). Same set-up as stills.js; the first two use the app's own /test/home and /test/editor pages.
const { L, open, OUT } = require('./lib');
const BASE = process.env.APP || 'http://localhost:3005';
(async () => {
  const b = await L.launch();
  const plain = async (path, h = 900) => {
    const c = await L.ctx(b, { w: 1440, h, theme: 'dark', dsf: 3, extra: `try{localStorage.setItem('cc.look','quiet');localStorage.setItem('cc.grey','charcoal')}catch(e){}
document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#__cur,nextjs-portal{display:none!important}';document.head.append(s)});` });
    const pg = await c.newPage(); await pg.goto(BASE + path, { timeout: 90000 }); return pg;
  };
  const shot = async (pg, name, clip) => { await pg.screenshot({ path: `${OUT}/${name}.png`, clip }); console.log('shot', name); };
  // 1. New, then Connect a GitHub repo
  let pg = await plain('/test/home');
  await pg.locator('[data-home-new]').first().click();
  await pg.locator('[data-home-new-kind=repo]').hover(); await pg.waitForTimeout(600);
  let r = await pg.locator('[data-home-new-menu]').boundingBox(); console.log('menu', r);
  await shot(pg, 'repo-new', { x: r.x + r.width + 24 - 484, y: r.y - 48, width: 484, height: 330 });
  // 2. the repo picker, back from GitHub (the test page's made-up repo gets the bakery's name)
  pg = await plain('/test/editor?who=ana&connect=repo&gh=one&p=shot');
  await pg.locator('[data-connect-repo-pick]').waitFor(); await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const w = document.createTreeWalker(document.querySelector('[data-push-window]'), 4); while (w.nextNode()) w.currentNode.data = w.currentNode.data.replace('ana/bakery', 'moonbake/site'); });
  r = await pg.locator('[data-push-dialog]').boundingBox(); console.log('window', r);
  await shot(pg, 'repo-pick', { x: r.x - 20, y: r.y - 24, width: 480, height: 327 });
  // 3. its pages, on the canvas
  const x = await open(b, { query: '', wait: 7000, dsf: 2 });
  await x.fit(); await x.pg.mouse.move(180, 700); await x.pg.waitForTimeout(700); await x.shot('repo-canvas', { x: 0, y: 0, width: 1320, height: 900 }); await x.done();
  await b.close();
})();
