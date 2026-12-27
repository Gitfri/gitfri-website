// node tools/og/cards.js [out folder] [id…]: renders every card in cards.html at 2x (the link preview at 1x, 1200×630).
// The connect dialog comes from tools/shots-charcoal/more.js (mac-connect), read from $STILLS (default /tmp/stills).
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const out = process.argv[2] || '/tmp/cards', only = process.argv.slice(3), stills = process.env.STILLS || '/tmp/stills';
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const tmp = path.join(__dirname, '.cards.tmp.html');
  fs.writeFileSync(tmp, fs.readFileSync(path.join(__dirname, 'cards.html'), 'utf8').replaceAll('STILLS/', 'file://' + stills + '/'));
  const b = await chromium.launch();
  try {
    for (const dsf of [1, 2]) {
      const p = await b.newPage({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: dsf });
      await p.goto('file://' + tmp); await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode())); });
      for (const id of await p.$$eval('.card', e => e.map(x => x.id))) if ((dsf === 1) === (id === 'og') && (!only.length || only.includes(id))) await p.locator('#' + id).screenshot({ path: `${out}/${id}.png` });
      await p.close();
    }
  } finally { await b.close(); fs.unlinkSync(tmp); }
})();
