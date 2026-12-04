const LC = require('../learn-common');
module.exports = {
  async prep(S) { await LC.club(S, { designs: true }); },
  async run(S) {
    const { pg, L } = S;
    await S.step(1, 1200);
    await S.clickSel('[data-project-menu-button]', 35, 1000);
    await S.clickSel('[data-project-menu-versions]', 25, 1500);
    await S.step(2, 1400);
    await S.clickSel('[data-version-save]', 30, 700);
    if (await pg.locator('[data-version-name]').count()) { await S.clickSel('[data-version-name]', 20, 300); await S.type('Before the redesign', 55); await pg.keyboard.press('Enter'); }
    await S.wait(1500);
    // a change after the save: the heading gets new words and colour
    const h = await LC.textId(S, 'A loaf every Saturday, kept for you.');
    if (h) { await S.ops([{ op: 'update', id: h, props: { text: 'Fresh bread, every single week.', color: '#a9542a' } }]); }
    await S.wait(1600);
    console.log('panel', await pg.locator('[data-version-panel]').count(), 'rows', await pg.locator('[data-version-row]').count());
    if (!await pg.locator('[data-version-panel]').count()) { await S.clickSel('[data-project-menu-button]', 30, 800); await S.clickSel('[data-project-menu-versions]', 25, 1200); }
    await S.step(3, 1200);
    console.log('rows', await pg.locator('[data-version-row]').count(), await pg.evaluate(() => document.querySelector('[data-version-panel]')?.innerHTML.slice(0, 300)));
    await S.hover('[data-version-row]', 30); await S.wait(500);
    if (await S.clickSel('[data-version-preview]', 25, 2600)) { await L.click(pg, 720, 420, 30); await S.wait(1400); await pg.keyboard.press('Escape'); await S.wait(900); }
    await S.step(4, 1200);
    await S.hover('[data-version-row]', 25); await S.wait(300);
    if (await S.clickSel('[data-version-restore]', 25, 900)) { await S.clickSel('[data-version-confirm]', 25, 2200); }
    await S.key('Meta+z', ['⌘', 'Z']); await S.wait(1800);
    await S.key('Meta+Shift+z', ['⇧', '⌘', 'Z']); await S.wait(1800);
  },
};
