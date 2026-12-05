// The preview film: four bread club phone screens (club.js __protoOps) linked with clicks,
// Preview mode with a button's link open, then Preview in the phone, then the frame menu: a Safari window, back to the phone.
const L = require('./lib'), C = require('./common');
(async () => {
  const { b, pg, snap, ops, start } = await C.setup('prototype');
  await L.newPage(pg, 'Preview'); await pg.keyboard.press('Escape');
  const r = await ops(await pg.evaluate(() => window.__protoOps));
  await pg.evaluate(c => window.__ccOps(window.__protoWire(c)), r.created);
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(400);
  await pg.mouse.click(1200, 760); await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
  await L.glide(pg, 760, 520, 2);
  // Where a text in the playing screen is, in page pixels (the player scales its frames).
  const inPlayer = async text => {
    for (const f of [...pg.frames()].reverse()) {
      if (f === pg.mainFrame()) continue;
      try {
        const fe = await f.frameElement();
        if (!await fe.evaluate(e => { if (!e.closest('[data-player]')) return false; for (let n = e; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < .5) return false; } return true; })) continue;
        const fb = await fe.boundingBox(); const k = fb.width / await fe.evaluate(e => e.clientWidth);
        const loc = f.getByText(text, { exact: true });
        for (let i = 0; i < await loc.count(); i++) {
          const q = await loc.nth(i).evaluate(e => { const r = e.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; });
          const x = fb.x + (q[0] + q[2] / 2) * k, y = fb.y + (q[1] + q[3] / 2) * k;
          if (q[2] > 0 && x > 0 && y > 0 && x < 1440 && y < 810) return [x, y];
        }
      } catch (e) { /* frame went away */ }
    }
    return null;
  };
  const rec = await start(); await pg.waitForTimeout(900); await snap();
  await L.clickLoc(pg, pg.locator('[data-mode="prototype"]').first(), 30); await pg.waitForTimeout(1700); await snap();
  await L.clickLoc(pg, pg.getByText('Join the club', { exact: true }).first(), 35); await pg.waitForTimeout(2600); await snap();
  await L.click(pg, 1050, 740, 25); await pg.waitForTimeout(700);
  await L.clickLoc(pg, pg.locator('[data-play-button]').first(), 35); await pg.waitForTimeout(2000); await snap();
  const tap = async (label, wait) => {
    const at = await inPlayer(label);
    if (at) { await L.click(pg, at[0], at[1], 30); await pg.waitForTimeout(wait); } else console.log('missing', label);
    await snap();
  };
  for (const [label, wait] of [['Family table', 1900], ['Join the club', 1900], ['Pay $19 a week', 2100], ['Back to plans', 1900]]) await tap(label, wait);
  const pick = async v => {
    const sel = pg.locator('[data-player-frame-select]').first();
    await L.clickLoc(pg, sel, 25); await pg.waitForTimeout(500);
    await sel.selectOption(v); await pg.keyboard.press('Escape').catch(() => {}); await pg.waitForTimeout(2000); await snap();
  };
  await pick('safari');
  await tap('Family table', 1900);
  await L.clickLoc(pg, pg.locator('[data-player-tone]').first(), 25); await pg.waitForTimeout(1500); await snap();
  await pick('auto');
  await pg.waitForTimeout(800);
  if (rec) await rec.stop();
  await b.close();
})();
