const LC = require('../learn-common'), Y = require('../layers');
module.exports = {
  async prep(S) { await LC.club(S); },
  async run(S) {
    const { pg, L } = S; const m = S.made;
    await S.step(1, 1200);
    const g = await S.layer(m.grid); await L.click(pg, g.x + g.width * 0.5, g.y + 8, 40); await S.wait(1200);
    await S.step(2, 1000);
    await S.key('Meta+k', ['⌘', 'K']); await S.wait(1400);
    await S.step(3, 600);
    await S.clickSel('[data-share-ask]', 20, 300); await S.type('add a café plan for shops, and make family table the one to pick', 38); await S.wait(800);
    await S.step(4, 800);
    await pg.evaluate(() => document.querySelectorAll('[data-share-link] *').forEach(e => { for (const n of e.childNodes) if (n.nodeType === 3 && n.data.includes('localhost:3005')) n.data = n.data.replace('localhost:3005', 'app.gitfri.com'); }));
    await S.clickSel('[data-share-copy]', 25, 2200);
    await pg.keyboard.press('Escape'); await S.wait(600); await L.glide(pg, 1250, 740, 20);
    await S.agent([m.grid], 'Reading the bread club', 'looking'); await S.wait(1800);
    await S.ops([{ op: 'update', id: m.grid, props: { columns: 4 } }]);
    const r = await S.ops([{ op: 'create', parent: m.grid, node: { ...Y.plan('Café shelf', '$60', 'per week', ['Twelve loaves by 7am', 'Invoice monthly']), ref: 'cafe' } }]);
    await S.agent([r.created.cafe], 'Adding a café plan'); await S.wait(2600);
    await S.step(5, 1000);
    await S.key('Meta+k', ['⌘', 'K']); await S.wait(1000);
    await S.clickSel('[data-share-ask]', 20, 300); await S.type('try a darker look for the whole page', 40); await S.wait(500);
    await S.clickSel('[data-share-more]', 25, 900);
    await S.clickSel('[data-share-board]', 25, 1800);
    const ch = pg.locator('button', { hasText: /^Changes$/ }).first(); if (await ch.count()) { await L.clickLoc(pg, ch, 35); await S.wait(2600); }
  },
};
