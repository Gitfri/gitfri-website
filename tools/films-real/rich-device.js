module.exports = async ({ open, seed, L, away, OUT }) => {
  const [c, pg] = await open();
  await seed(pg, true);
  await pg.mouse.click(900, 140); await pg.evaluate(L.FIT); await pg.waitForTimeout(1500);
  await pg.getByText('Bread club — Phone').first().click(); await pg.waitForTimeout(1000);
  const row = pg.locator('[data-layer-row]').filter({ hasText: 'Bread club — Phone' }).first();
  if (await row.count()) { const bb = await row.boundingBox(); await pg.mouse.click(bb.x + 10, bb.y + bb.height / 2); await pg.waitForTimeout(600); }
  await away(pg); await pg.screenshot({ path: `${OUT}/device.png` }); await c.close();
};
