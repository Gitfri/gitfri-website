// The Studio film: a launch page for merrowby, from a plant shop's layout (./studio/reference.html, made up), its own home
// page's buttons, its colours and its logo. "Claude" is played through the build's own fields, the way the connector's
// studio_build and edit_design set them. SHOT=1 takes stills instead (/tmp/stills/studio.png, which ../shots-charcoal/webp.py
// turns into img/look/studio.webp for /features).
const path = require('path');
const L = require('./lib'), home = require('../shots/merrowby-canvas');
const SHOT = process.env.SHOT, W = 1440, H = SHOT ? 900 : 810;
const IMG = n => `http://127.0.0.1:8123/img/${n}.webp`, PAPER = '#FFFFFF', INK = '#111111', BLUE = '#2B6FD6', AMBER = '#F2C063', SOFT = '#6b6b66';
const LOGO = require('fs').readFileSync(path.join(__dirname, 'studio/merrowby.svg'), 'utf8').trim();
const T = (name, text, o = {}) => ({ type: 'text', name, text, color: INK, fontFamily: 'Inter Tight', fontSize: 16, ...o });
const F = (name, o, children) => ({ type: 'frame', name, width: 'hug', height: 'hug', layout: 'row', gap: 0, ...o, children });
const pill = (label, dark) => F(label, { fill: dark ? INK : '#f0f0ee', padding: [15, 24], radius: 999 }, [T(label, label, { color: dark ? '#ffffff' : INK, fontSize: 17, fontWeight: 600 })]);
const card = (name, line, img) => F(name, { width: 'fill', layout: 'column', gap: 12 }, [{ type: 'image', name, width: 'fill', height: 220, fit: 'cover', radius: 16, src: IMG(img) }, F('Words', { layout: 'column', gap: 4 }, [T(name, name, { fontSize: 18, fontWeight: 600, letterSpacing: -.3 }), T(line, line, { color: SOFT })])]);
const page = logo => F('Launch room', { width: 1280, clip: true, fill: PAPER, layout: 'column', gap: 40, padding: [36, 56, 56, 56], x: 1900, y: 0 }, [
  F('Nav', { width: 'fill', align: 'center', justify: 'between' }, [{ type: 'shape', shape: 'svg', name: 'Logo', svg: logo, width: 168, height: 36 }, F('Links', { gap: 28 }, ['Product', 'Launch room', 'Teams', 'Pricing'].map(l => T(l, l, l === 'Launch room' ? { fontWeight: 600, color: BLUE } : { fontWeight: 500 })))]),
  F('Top', { width: 'fill', align: 'stretch', gap: 40 }, [
    F('Words', { width: 'fill', height: 430, layout: 'column', justify: 'between' }, [
      T('Headline', 'Launch day, without the chase.', { fontSize: 84, fontWeight: 600, letterSpacing: -4.2, lineHeight: .98, width: 'fill' }),
      F('Below', { layout: 'column', gap: 24, width: 'fill' }, [T('Intro', 'One room with everything left to do, who has it, and cake at the end.', { color: SOFT, fontSize: 19, lineHeight: 1.5, width: 400 }), F('Buttons', { gap: 8 }, [pill('Open a launch room', true), pill('See a real one', false)])])]),
    F('Picture', { width: 'fill', height: 430, clip: true, radius: 24, layout: 'column' }, [{ type: 'image', name: 'Checklist', width: 'fill', height: 'fill', fit: 'cover', src: IMG('mw-launch') }])]),
  F('Cards', { width: 'fill', gap: 20 }, [card('This week', 'Five days, one page', 'mw-week'), card('Who has room', 'Before you ask', 'mw-team'), card('Monday', 'Three things, then lunch', 'mw-day'), card('Quiet Friday', 'Nothing planned', 'paint-dawn')])]);
(async () => {
  const b = await L.launch(); const c = await L.ctx(b, { w: W, h: H, dsf: SHOT ? 2 : 4 / 3 });
  await c.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://localhost:3005' });
  const ref = await c.newPage(); await ref.setViewportSize({ width: 1280, height: 960 }); await ref.goto('file://' + path.join(__dirname, 'studio/reference.html')); await ref.waitForTimeout(600);
  const picture = await ref.screenshot(); await ref.close();
  const pg = await L.page(c, { wait: 7000, query: '&sketch=1' });
  await pg.waitForFunction(() => !!window.__ccDesign?.());
  let n = 0; const snap = async () => SHOT && pg.screenshot({ path: `/tmp/studio-${n++}.png` });
  const make = async s => { const r = await pg.evaluate(s => { const o = window.__ccDesign(); if (!o.get('designs')) o.put({ id: 'designs', type: 'page', name: 'Designs', children: [] }); return o.create('designs', [s])[0]; }, JSON.parse(JSON.stringify(s, (k, v) => k === 'ref' ? undefined : v))); await pg.waitForTimeout(900); return r; };
  const ours = await make(home.desktop()); await pg.keyboard.press('Escape'); await pg.evaluate(L.FIT); await pg.waitForTimeout(1200);
  const nodes = () => pg.evaluate(() => { const out = []; window.__ccDesign().doc.getMap('studio').forEach((v, k) => k.startsWith('n:') && out.push(v)); return out; });
  const set = (id, patch, drop = []) => pg.evaluate(([id, patch, drop]) => { const m = window.__ccDesign().doc.getMap('studio'); const x = { ...m.get('n:' + id), via: 'Claude', ...patch }; drop.forEach(k => delete x[k]); m.set('n:' + id, x); }, [id, patch, drop]);
  const card = name => pg.getByRole('region', { name, exact: true });
  const go = (loc, steps = 28) => L.clickLoc(pg, loc, steps);
  const fit = async () => { await pg.locator('[data-studio-fit]').click(); await pg.waitForTimeout(500); };
  await L.glide(pg, 900, 640, 2);
  const rec = SHOT ? null : await L.recorder(pg, 'studio', '/tmp/out'); await pg.waitForTimeout(700); await snap();
  // 1. Studio, and a page from references
  await go(pg.locator('[data-view-tab="studio"]'), 40); await pg.waitForTimeout(1100); await snap();
  await go(pg.locator('[data-studio-start="page"]')); await pg.waitForTimeout(500); await fit(); await snap();
  // 2. what to take from where
  const choosing = pg.waitForEvent('filechooser'); await go(card('Home page I like').locator('[data-studio-upload]')); await (await choosing).setFiles({ name: 'fern and pot.png', mimeType: 'image/png', buffer: picture }); await pg.waitForTimeout(1200); await snap();
  await go(card('Buttons I like').locator('[data-studio-shelf]')); await pg.waitForTimeout(900); await snap();
  await go(pg.locator(`[data-style-tile="${ours}"]`)); await pg.waitForTimeout(1200);
  await go(pg.locator('[data-studio-colors]')); await pg.keyboard.insertText([PAPER, INK, BLUE, AMBER].join(' ')); await pg.waitForTimeout(350); await pg.keyboard.press('Enter'); await pg.waitForTimeout(700);
  await go(card('Our logo').locator('[data-studio-svg]')); await pg.keyboard.insertText(LOGO); await pg.waitForTimeout(900); await snap();
  // 3. what it should be
  const build = (await nodes()).find(x => x.kind === 'build');
  await go(card('Home page').getByRole('textbox', { name: 'Name' })); await pg.keyboard.press('Control+a'); await L.typeSlow(pg, 'Launch room', 60); await pg.keyboard.press('Enter'); await pg.waitForTimeout(300);
  await go(pg.getByRole('textbox', { name: 'What should it be?' })); await L.typeSlow(pg, 'a page for the launch room', 45); await pg.waitForTimeout(400); await snap();
  await go(pg.locator('[data-studio-go]')); await pg.waitForTimeout(1500); await snap();
  // 4. the agent works through them, one at a time
  const all = await nodes(), id = name => all.find(x => x.name === name).id;
  for (const [name, doing, ms] of [['Home page I like', 'Taking the big title, one picture, four cards', 2600], ['Buttons I like', 'Taking the round buttons', 2200], ['Colours', 'Putting your four colours in', 2000], ['Our logo', 'Placing the logo, top left', 1800]]) {
    await set(build.id, { seenAt: Date.now(), using: id(name), doing }); if (name === 'Home page I like') { await pg.waitForTimeout(300); await L.glide(pg, 1230, 300, 25); } await pg.waitForTimeout(ms); if (name === 'Buttons I like') await snap();
  }
  const made = await make(page(LOGO));
  await set(build.id, { result: [made], doneAt: Date.now(), said: 'The plant shop’s layout, with merrowby’s own buttons.' }, ['askedAt', 'seenAt', 'using', 'doing']);
  await pg.locator('[data-studio-result] img').waitFor(); await pg.waitForTimeout(1800); await snap();
  // 5. it leads the next one; then see it on the canvas
  await go(pg.locator('[data-studio-next]')); await pg.waitForTimeout(700); await go(pg.locator('[data-studio-fit]')); await pg.waitForTimeout(500);
  await go(pg.getByRole('textbox', { name: 'What should it be?' }).last()); await L.typeSlow(pg, 'the thank you page', 45); await pg.waitForTimeout(1300);
  if (SHOT) { await pg.evaluate(() => document.activeElement?.blur()); await L.glide(pg, W / 2, 70, 2); await pg.evaluate(() => document.getElementById('__cur').style.display = 'none'); await pg.waitForTimeout(500); await pg.screenshot({ path: '/tmp/stills/studio.png' }); } await snap();
  await go(pg.locator('[data-studio-result]')); await pg.waitForTimeout(500); await L.glide(pg, 110, H - 120, 30); await pg.waitForTimeout(2600); await snap();
  if (rec) await rec.stop();
  await b.close();
})();
