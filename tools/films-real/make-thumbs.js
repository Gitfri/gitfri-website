// Pictures for the fake Home's project cards (zhome): pages of the demo site and a few posters.
const fs = require('fs'); const L = require('./lib');
const IMG = require('path').join(__dirname, '../shots/demo-site/img');
const img = f => 'data:image/jpeg;base64,' + fs.readFileSync(`${IMG}/${f}`).toString('base64');
const poster = (bg, ink, kicker, title, pic) => `<body style="margin:0;width:1280px;height:800px;background:${bg};font-family:Georgia,serif;color:${ink};display:flex;overflow:hidden">
<div style="flex:1;padding:90px 80px;display:flex;flex-direction:column;justify-content:center"><div style="font:600 18px/1 Inter,system-ui,sans-serif;letter-spacing:.2em;opacity:.7">${kicker}</div><div style="font-size:110px;line-height:1;margin-top:30px">${title}</div></div>
${pic ? `<div style="width:520px;background:url(${img(pic)}) center/cover"></div>` : ''}</body>`;
(async () => {
  const b = await L.launch(); const pg = await b.newPage({ viewport: { width: 1280, height: 800 } });
  const shot = async (slug) => { await pg.screenshot({ path: `/tmp/thumbs/${slug}.png` }); };
  await pg.goto('http://127.0.0.1:8123/index.html'); await pg.waitForTimeout(1500); await shot('moonbake');
  await pg.goto('http://127.0.0.1:8123/menu.html'); await pg.waitForTimeout(1500); await shot('loaf-and-co');
  const P = [['saturday-market', poster('#e9c58f', '#231f1a', 'SATURDAY · 8AM', 'The bread market', 'croissant.jpg')],
    ['pitch-deck', poster('#101828', '#f5f5f2', 'SEED ROUND · 2027', 'Bread, by the week.', null)],
    ['rezolve', poster('#eef3ff', '#0b2a6b', 'REZOLVE', 'Support that solves itself.', null)],
    ['wedding', poster('#f7efe9', '#5b3a2e', 'JUNE 14 · LISBON', 'Ana & Tomás', 'hands.jpg')],
    ['bean-and-co', poster('#2b1d14', '#f3e6d2', 'BEAN & CO · IOS', 'Order ahead, skip the line.', 'counter.jpg')],
    ['field-notes', poster('#e7efe4', '#1f3a2a', 'FIELD NOTES', 'Notes for the trail.', 'rye.jpg')]];
  for (const [slug, html] of P) { await pg.setContent(html); await pg.waitForTimeout(300); await shot(slug); }
  await b.close();
})();
