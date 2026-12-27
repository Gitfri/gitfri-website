const fs = require('fs'), path = require('path');
const L = require('./lib'), Y = require('./layers'), C = require('./common');
const ESC = '\x1b[', dim = s => `${ESC}2m${s}${ESC}0m`, bold = s => `${ESC}1m${s}${ESC}0m`, org = s => `${ESC}38;2;217;119;87m${s}${ESC}0m`, grn = s => `${ESC}38;2;64;160;90m${s}${ESC}0m`, gry = s => `${ESC}38;2;140;134;125m${s}${ESC}0m`;
(async () => {
  const fake = fs.readFileSync(path.join(__dirname, 'term-fake.js'), 'utf8');
  const { b, c, pg, snap, ops, agent, seedClub, start, byText } = await C.setup('terminal');
  await c.route('http://term.local/**', async r => { const p = path.join('/tmp/term', new URL(r.request().url()).pathname); fs.existsSync(p) ? await r.fulfill({ status: 200, body: fs.readFileSync(p), contentType: p.endsWith('.js') ? 'application/javascript' : p.endsWith('.css') ? 'text/css' : 'text/html' }) : await r.fulfill({ status: 404, body: '' }); });
  await c.addInitScript({ content: fake });
  await pg.reload(); await pg.waitForTimeout(9000);
  await L.newPage(pg, 'Ideas'); await pg.keyboard.press('Escape');
  const made = (await ops([{ op: 'create', parent: 'canvas', node: Y.phone(0, 0) }])).created;
  made.grid = made.pgrid;
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(500); await pg.mouse.click(1300, 760); await pg.evaluate(L.FIT); await pg.waitForTimeout(1200);
  await pg.mouse.move(600, 400); await pg.mouse.wheel(260, 0); await pg.waitForTimeout(800);
  await L.glide(pg, 1200, 700, 2);
  const rec = await start(); await pg.waitForTimeout(800); await snap();
  // area tool: draw over the plans
  const plans = await pg.locator(`[data-design-id="${made.grid}"]`).boundingBox();
  await L.glide(pg, 560, 770, 30); await pg.keyboard.press('m'); await pg.waitForTimeout(500);
  const x0 = plans.x - 14, y0 = plans.y - 14, x1 = plans.x + plans.width + 14, y1 = plans.y + plans.height + 14;
  await L.glide(pg, x0, y0, 30); await pg.mouse.down();
  for (let i = 1; i <= 40; i++) { const t = i / 40, e = 1 - Math.pow(1 - t, 3); const cx = x0 + (x1 - x0) * e, cy = y0 + (y1 - y0) * e; await pg.mouse.move(cx, cy); await pg.evaluate(([a, b2]) => window.__cur(a, b2), [cx, cy]); await pg.waitForTimeout(16); }
  await pg.mouse.up(); await pg.waitForTimeout(1800); await snap();
  // the area's own card: say it, and Claude Code starts on it out of sight; its button in the top bar shows the terminal
  const ASK = 'give the weekly plan a winter look: deep brown card, gold price';
  await L.clickLoc(pg, pg.locator('[data-area-field]').first(), 25); await L.typeSlow(pg, ASK, 32); await pg.waitForTimeout(500); await snap();
  await L.clickLoc(pg, pg.getByRole('button', { name: /Run in Claude Code/ }).first(), 25); await pg.waitForTimeout(1500); await snap();
  const info = await pg.evaluate(() => window.__termInfo);
  console.log('term info', JSON.stringify(info)?.slice(0, 300));
  await pg.keyboard.press('Escape');
  await L.clickLoc(pg, pg.locator('[data-terminal-button]').first(), 40);
  if (!await pg.locator('#__term').count()) await pg.evaluate(() => window.__termOpen({}));
  await pg.waitForFunction(() => document.querySelector('#__term'));
  let tf; while (!(tf = pg.frames().find(f => f.url().startsWith('http://term.local')))) await pg.waitForTimeout(20);
  await tf.waitForFunction(() => window.__termState);
  await tf.evaluate(dark => window.__termState({ folder: '~/gitfri/moonbake', running: true, docked: false, name: 'moonbake', about: 'An area on Ideas', theme: 'system', dark }), process.env.THEME === 'dark');
  await pg.waitForTimeout(400);
  const w = s => tf.evaluate(s => window.__termWrite(s), s);
  const link = (info && info.link || 'https://app.gitfri.com/p/moonbake?area=ar_4f2k').replace('localhost:3005', 'app.gitfri.com').replace('http://', 'https://').replace(/&ask=.*/, '');
  await w(`${grn('tural@mac')} ${gry('~/gitfri/moonbake')} % `);
  await w(`gitfri-agent claude '${link}'\r\n`);
  await w(`\r\n ${org('✻')} ${bold('Welcome to Claude Code')}\r\n   ${gry('gitfri connected · an area on Ideas')}\r\n\r\n`);
  await w(`${gry('> ')}${ASK}\r\n\r\n`); await pg.waitForTimeout(1300);
  await w(`${org('●')} ${bold('gitfri')} - open_link ${gry('(area on Ideas)')}\r\n  ${gry('⎿  2 plans on Bread club — Phone · picture of the area')}\r\n`);
  await agent([made.grid], 'Looking at the area', 'looking'); await pg.waitForTimeout(1600);
  await w(`${org('●')} ${bold('gitfri')} - edit_design ${gry('(6 operations)')}\r\n`);
  // the change lands on the canvas
  const cards = await pg.evaluate(id => [...document.querySelector(`[data-design-id="${id}"]`).children].map(e => e.getAttribute('data-design-id') || e.querySelector('[data-design-id]')?.getAttribute('data-design-id')), made.grid);
  const tree = await pg.evaluate(ids => ids.map(id => { const el = document.querySelector(`[data-design-id="${id}"]`); return [...el.querySelectorAll('[data-design-id]')].map(e => [e.getAttribute('data-design-id'), e.textContent.trim().slice(0, 20), e.children.length]); }), cards.slice(0, 2));
  const upd = [];
  for (const [ci, list] of [[cards[0], tree[0]]]) {
    upd.push({ op: 'update', id: ci, props: { fill: '#3a2416', stroke: null } });
    list.forEach(([id, t]) => {
      if (/^\$/.test(t)) upd.push({ op: 'update', id, props: { color: '#e9b45c' } });
      else if (t === 'JOIN THE CLUB') upd.push({ op: 'update', id, props: { color: '#3a2416' } });
      else if (/PLAN|LOAF|DROP/.test(t)) upd.push({ op: 'update', id, props: { color: '#e9b45c' } });
      else if (/^—|per week/.test(t)) upd.push({ op: 'update', id, props: { color: '#ecdcc6' } });
    });
    const btn = list.find(([, t, n]) => t === 'JOIN THE CLUB' && n > 0); if (btn) upd.push({ op: 'update', id: btn[0], props: { fill: '#e9b45c' } });
  }
  try { await ops(upd); } catch (e) { console.log('ops', e.message); }
  await agent([], 'Warming up the plans', 'editing', [cards[0], cards[1]]);
  await w(`  ${gry('⎿  Updated Weekly loaf plan')}\r\n\r\n`); await pg.waitForTimeout(1400);
  await w(`${org('●')} Done. The weekly plan is deep brown with a gold price and button,\r\n  so both cards read as one winter set.\r\n\r\n${gry('> ')}`);
  await pg.waitForTimeout(3000); await snap();
  if (rec) await rec.stop();
  await b.close();
})();
