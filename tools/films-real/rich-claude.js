module.exports = async ({ b, open, seed, L, away, ago, OUT }) => {
  const log = [
    { id: 'e2', at: ago(2), by: 'tural', via: 'Claude', state: 'note', text: 'Added the “out of the oven” card and member faces to the hero', ids: [], change: 'c2' },
    { id: 'e3', at: ago(4), by: 'tural', via: 'Claude', state: 'note', text: 'Built the nav and hero from the brief, using the bakery’s fonts and colours', ids: [], change: 'c1' },
    { id: 'e4', at: ago(5), by: 'tural', via: 'Claude', state: 'looking', text: 'Reading the Bread club frame and the theme', ids: [] },
    { id: 'e5', at: ago(38), by: 'maya', via: 'Codex', state: 'note', text: 'Tightened the spacing on the menu page', ids: [], change: 'c0' },
    { id: 'e6', at: ago(70), by: 'andrea', via: 'Claude Code', state: 'note', text: 'Turned the Phone screen into Next.js code', ids: [] },
  ];
  const seedLog = `if(location.search.includes('me=tural')){const S=${JSON.stringify(JSON.stringify(log))};let n=0;const g=Storage.prototype.getItem;Storage.prototype.getItem=function(k){if(k==='cc.agentLog.moonbake'){n++;console.error('LOGREAD '+n+' '+performance.now()|0);return n===2?S:'[]'}return g.call(this,k)}}`;
  const [c, pg] = await open(seedLog);
  const mp = await L.page(c, { me: 'maya', wait: 4000 });
  await seed(pg, false);
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(400);
  await pg.mouse.click(900, 150); await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
  await pg.locator('[data-project-menu-button]').first().click(); await pg.waitForTimeout(500); await pg.locator('[data-project-menu-agent-log]').first().click(); await pg.waitForTimeout(1000);
  await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
  const ids = await pg.evaluate(() => { const g = [...document.querySelectorAll('[data-design-id]')].find(e => e.textContent.startsWith('WEEKLY LOAF') && e.textContent.includes('OFFICE DROP') && !e.textContent.includes('Three ways')); return [...g.querySelectorAll('[data-design-id]')].map(e => e.getAttribute('data-design-id')); });
  await pg.evaluate(ids => window.__ccAgent({ by: 'tural', via: 'Claude', state: 'editing', created: ids.slice(-40), text: 'Laying out the three plans' }), ids);
  await pg.waitForTimeout(1300); await away(pg); await pg.screenshot({ path: `${OUT}/claude.png` });
  await mp.close(); await c.close();
};
