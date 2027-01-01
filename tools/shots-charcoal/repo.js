// node repo.js: the picture in "bring the repo you already have" on the home page (img/look/repo-pick.webp comes from
// webp.py). Same set-up as stills.js; it uses the app’s own /test/editor page (GITFRI_TEST_PAGES=1).
const { L, OUT } = require('./lib');
const BASE = process.env.APP || 'http://localhost:3005';
(async () => {
  const b = await L.launch();
  const plain = async (path, h = 900) => {
    const c = await L.ctx(b, { w: 1440, h, theme: 'dark', dsf: 3, extra: `try{localStorage.setItem('cc.look','quiet');localStorage.setItem('cc.grey','charcoal')}catch(e){}
document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#__cur,nextjs-portal{display:none!important}';document.head.append(s)});` });
    const pg = await c.newPage(); await pg.goto(BASE + path, { timeout: 90000 }); return pg;
  };
  const shot = async (pg, name, clip) => { await pg.screenshot({ path: `${OUT}/${name}.png`, clip }); console.log('shot', name); };
  // the repo picker, back from GitHub (the test page's made-up repo gets merrowby's name)
  const pg = await plain('/test/editor?who=ana&connect=repo&gh=one&p=shot');
  await pg.locator('[data-connect-repo-pick]').waitFor(); await pg.waitForTimeout(2500);
  await pg.evaluate(() => { const w = document.createTreeWalker(document.querySelector('[data-push-window]'), 4); while (w.nextNode()) w.currentNode.data = w.currentNode.data.replace('ana/bakery', 'merrowby/site'); });
  const r = await pg.locator('[data-push-dialog]').boundingBox(); console.log('window', r);
  await shot(pg, 'repo-pick', { x: r.x - 20, y: r.y - 24, width: 480, height: 327 });
  await b.close();
})();
