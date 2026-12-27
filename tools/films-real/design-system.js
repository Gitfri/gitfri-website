// The design system film: three mockup files (tokens, dark tokens, DESIGN.md from ./design-system)
// are dropped on the Theme tab, brought in, written into the repo, and Claude links the page to them.
const fs = require('fs'), path = require('path');
const L = require('./lib'), C = require('./common');
const DIR = path.join(__dirname, 'design-system');
const FILES = ['moonbake.tokens.json', 'moonbake.dark.tokens.json', 'DESIGN.md'].map(name => ({ name, text: fs.readFileSync(path.join(DIR, name), 'utf8') }));

// A Finder-like window with the three files and a peek at each, drawn over the editor.
const FINDER = files => {
  const dark = document.documentElement.classList.contains('dark');
  const ink = dark ? '#f2f2f2' : '#1d1d1f', soft = dark ? '#a1a1a1' : '#6e6e73', bg = dark ? '#2a2a2a' : '#ffffff', edge = dark ? '#3a3a3a' : '#dedede', code = dark ? '#1e1e1e' : '#f6f6f7';
  const w = document.createElement('div'); w.id = '__finder';
  w.style.cssText = `position:fixed;left:50%;top:50%;width:900px;transform:translate(-50%,-46%) scale(.96);opacity:0;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1);z-index:2147483600;background:${bg};border:1px solid ${edge};border-radius:12px;box-shadow:0 30px 80px -20px rgba(0,0,0,.45);font:13px -apple-system,BlinkMacSystemFont,'SF Pro Text',Inter,sans-serif;color:${ink};overflow:hidden`;
  const dots = '<span style="display:inline-flex;gap:7px"><i style="width:12px;height:12px;border-radius:50%;background:#ff5f57"></i><i style="width:12px;height:12px;border-radius:50%;background:#febc2e"></i><i style="width:12px;height:12px;border-radius:50%;background:#28c840"></i></span>';
  const peek = t => t.split('\n').slice(0, 11).map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n');
  const icon = n => n.endsWith('.md')
    ? `<svg width="44" height="54" viewBox="0 0 44 54"><path d="M4 2h26l10 10v38a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="${dark ? '#3a3a3a' : '#fff'}" stroke="${edge}"/><text x="22" y="36" font-size="11" font-weight="700" text-anchor="middle" fill="#0a6cff">MD</text></svg>`
    : `<svg width="44" height="54" viewBox="0 0 44 54"><path d="M4 2h26l10 10v38a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="${dark ? '#3a3a3a' : '#fff'}" stroke="${edge}"/><text x="22" y="36" font-size="10" font-weight="700" text-anchor="middle" fill="#a9542a">{ }</text></svg>`;
  w.innerHTML = `<div style="display:flex;align-items:center;gap:14px;padding:12px 14px;border-bottom:1px solid ${edge}">${dots}<b style="font-weight:600">moonbake-brand</b><span style="color:${soft}">· from your team’s design folder</span></div>
    <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:14px">${files.map((f, i) => `<div data-f="${i}" style="min-width:0;display:flex;flex-direction:column;gap:8px;padding:10px;border-radius:9px;transition:background .2s">
      <div style="display:flex;align-items:center;gap:10px">${icon(f.name)}<div style="min-width:0"><div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.name}</div><div style="color:${soft};font-size:12px">${f.name.endsWith('.md') ? 'the rules' : f.name.includes('dark') ? 'dark values' : 'colours, spacing, corners, fonts'}</div></div></div>
      <pre style="margin:0;height:180px;overflow:hidden;font-size:9.5px;background:${code};border-radius:7px;padding:9px 10px;font:10.5px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace;color:${soft};white-space:pre">${peek(f.text)}</pre></div>`).join('')}</div>`;
  document.body.append(w);
  requestAnimationFrame(() => { w.style.opacity = 1; w.style.transform = 'translate(-50%,-50%) scale(1)'; });
};
const SELECT_ALL = () => { const dark = document.documentElement.classList.contains('dark'); document.querySelectorAll('#__finder [data-f]').forEach(e => { e.style.background = dark ? 'rgba(10,108,255,.28)' : 'rgba(10,108,255,.12)'; }); };
// The dragged stack follows the pointer (window.__cur moves it too).
const GHOST = files => {
  const g = document.createElement('div'); g.id = '__ghost';
  g.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483640;pointer-events:none;transform:translate(10px,12px)';
  g.innerHTML = files.map((f, i) => `<div style="position:absolute;left:${i * 7}px;top:${i * 7}px;width:150px;padding:7px 9px;border-radius:7px;background:rgba(255,255,255,.95);box-shadow:0 8px 20px rgba(0,0,0,.25);font:600 11.5px -apple-system,Inter,sans-serif;color:#1d1d1f;white-space:nowrap">${f.name}</div>`).join('') + `<div style="position:absolute;left:142px;top:-8px;min-width:20px;height:20px;border-radius:10px;background:#ff3b30;color:#fff;font:600 12px/20px -apple-system,Inter,sans-serif;text-align:center">${files.length}</div>`;
  document.body.append(g);
  const move = window.__cur; window.__cur = (x, y) => { move(x, y); g.style.left = x + 'px'; g.style.top = y + 'px'; };
  const f = document.getElementById('__finder'); f.style.transition = 'opacity .5s'; f.style.opacity = '.0';
};
const DROP = files => {
  const card = document.querySelector('[data-design-system]');
  const dt = new DataTransfer(); for (const f of files) dt.items.add(new File([f.text], f.name, { type: f.name.endsWith('.md') ? 'text/markdown' : 'application/json' }));
  for (const t of ['dragenter', 'dragover', 'drop']) card.dispatchEvent(new DragEvent(t, { bubbles: true, cancelable: true, dataTransfer: dt }));
  document.getElementById('__ghost')?.remove(); document.getElementById('__finder')?.remove();
};

(async () => {
  const { b, pg, snap, ops, agent, seedClub, start, byText } = await C.setup('design-system');
  const made = await seedClub('Bread club');
  // the layers panel back, on the Theme tab
  await pg.evaluate(L.HIDE_LAYERS); await pg.waitForTimeout(700);
  await pg.addStyleTag({ content: '[data-from-code="new"]{display:none!important}' });
  await pg.keyboard.press('Escape'); await pg.keyboard.press('Escape'); await L.showLayers(pg);
  await pg.locator('[data-left-tab="theme"]').first().click(); await pg.waitForTimeout(800);
  await L.place(pg, made.club, 345, 150, 780);
  await L.glide(pg, 900, 640, 2);
  const rec = await start(); await pg.waitForTimeout(900); await snap();

  // 1. the team's files
  await pg.evaluate(FINDER, FILES); await pg.waitForTimeout(2600); await snap();
  const f0 = await pg.locator('#__finder [data-f="0"]').boundingBox();
  await L.glide(pg, f0.x + 60, f0.y + 30, 30); await pg.waitForTimeout(300);
  await L.press(pg, f0.x + 60, f0.y + 30); await pg.evaluate(SELECT_ALL); await pg.waitForTimeout(900);
  // 2. dragged onto the design system card
  await pg.evaluate(GHOST, FILES);
  const card = await pg.locator('[data-design-system]').first().boundingBox();
  await L.glide(pg, card.x + card.width / 2, card.y + card.height / 2, 55); await pg.waitForTimeout(500);
  await pg.evaluate(DROP, FILES); await pg.waitForTimeout(1600); await snap();
  // 3. what it brings, then bring it in
  const apply = pg.locator('[data-ds-apply]').first();
  const ab = await apply.boundingBox(); await L.glide(pg, ab.x + ab.width / 2, ab.y - 70, 25); await pg.waitForTimeout(1500);
  await L.clickLoc(pg, apply, 25); await pg.waitForTimeout(1800); await snap();
  const rt = pg.locator('[data-ds-rules-toggle]').first();
  if (await rt.count() && (await rt.getAttribute('aria-expanded')) !== 'true') { await L.clickLoc(pg, rt, 25); await pg.waitForTimeout(1400); }
  await snap();

  // 4. Claude reads it and links the page to it
  const grid = await pg.locator(`[data-design-id="${made.grid}"]`).boundingBox();
  await L.click(pg, grid.x + grid.width * 0.5, grid.y + 6, 40); await pg.waitForTimeout(600);
  await L.glide(pg, grid.x + grid.width * 0.75, grid.y + grid.height + 40, 25);
  await agent([made.grid], 'Reading the design system', 'looking'); await pg.waitForTimeout(2200);
  const cards = await pg.evaluate(id => [...document.querySelector(`[data-design-id="${id}"]`).children].map(e => e.closest('[data-design-id]')?.getAttribute('data-design-id')).filter(Boolean), made.grid);
  const fam = (await byText('FAMILY TABLE'))[0];
  const famCard = await pg.evaluate(id => document.querySelector(`[data-design-id="${id}"]`).parentElement.closest('[data-design-id]').getAttribute('data-design-id'), fam);
  const changes = cards.map(id => ({ op: 'update', id, props: id === famCard ? { radius: '$radii.card' } : { fill: '$colors.oat', stroke: null, radius: '$radii.card' } }));
  await ops(changes);
  const badge = await ops([{ op: 'create', parent: famCard, index: 0, node: { ref: 'badge', type: 'frame', name: 'Badge', layout: 'row', padding: [6, 12], radius: '$radii.pill', fill: '$colors.honey', width: 'hug', height: 'hug', children: [{ type: 'text', text: 'MOST LOVED', fontSize: 11, fontWeight: 600, letterSpacing: 1.6, fontFamily: 'Inter Tight', color: '$colors.rye' }] } }]);
  await agent([badge.created.badge], 'Oat cards, 14px corners and a honey badge, from your design system', 'editing', cards); await pg.waitForTimeout(3200); await snap();
  await L.glide(pg, 1200, 760, 25); await pg.waitForTimeout(600);

  // 5. written into the repo
  await L.clickLoc(pg, pg.locator('[data-view-tab="code"]').first(), 40); await pg.waitForTimeout(1500);
  await L.clickLoc(pg, pg.locator('summary', { hasText: 'design-system' }).first(), 30); await pg.waitForTimeout(700);
  await L.clickLoc(pg, pg.locator('details li button, details li', { hasText: 'DESIGN.md' }).last(), 25); await pg.waitForTimeout(3200);
  await snap(); await pg.waitForTimeout(1500);
  if (rec) await rec.stop();
  await b.close();
})();
