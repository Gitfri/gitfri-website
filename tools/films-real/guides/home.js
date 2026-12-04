const LC = require('../learn-common');
module.exports = {
  async prep(S) { await LC.home(S); },
  async run(S) {
    const { pg, L } = S;
    await S.step(1, 1500);
    await S.clickSel('[data-home-nav="recents"]', 30, 1600);
    await S.clickSel('[data-home-nav="all"]', 30, 1400);
    await S.clickSel('[data-home-nav="shared"]', 30, 1600);
    await S.clickSel('[data-home-nav="all"]', 30, 1000);
    await S.step(2, 1200);
    const card = await S.hover('[data-project-card="bean-and-co"]', 30); await S.wait(500);
    await S.clickSel('[data-card-menu="bean-and-co"]', 25, 900);
    await S.clickSel('[data-card-star="bean-and-co"]', 25, 1400);
    await S.hover('[data-home-starred]', 30); await S.wait(1600);
    await S.step(3, 1200);
    await S.key('Meta+k', ['⌘', 'K']); await S.wait(600); await S.type('bean', 90); await S.wait(1500);
    await pg.keyboard.press('Control+a'); await pg.keyboard.press('Backspace'); await S.wait(400); await pg.keyboard.press('Escape'); await S.wait(500);
    await S.step(4, 1200);
    const sort = pg.locator('[data-home-sort]').first(); if (await sort.count()) { await S.hover('[data-home-sort]'); await S.L.press(pg, 0, 0); await sort.selectOption({ index: 2 }).catch(() => {}); await S.wait(1400); await sort.selectOption({ index: 0 }).catch(() => {}); }
    await S.clickSel('[data-home-layout="list"]', 30, 1600);
    await S.clickSel('[data-home-layout="grid"]', 30, 1200);
    await S.step(5, 900);
    await S.hover('[data-project-card="moonbake"] [data-live-badge]', 35); await S.wait(2200);
  },
};
