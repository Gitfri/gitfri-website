// node stills.js [scene…]: every product still on gitfri.com, from the real editor. Scenes run three at a time.
const { L, club, open } = require('./lib');
const CH = '00000000-0000-0000-0000-000000000001';
const say = (x, msgs) => x.pg.evaluate(({ ch, msgs }) => { const c = new BroadcastChannel(`cc:${ch}`); for (const msg of msgs) c.postMessage({ kind: 'm', msg }); }, { ch: CH, msgs });
const seed = async (x, phone = true) => { const ids = await x.make([club.desktop(false), ...(phone ? [club.phone()] : [])]); await x.esc(); return ids; };
const WARM = { fill: 'linear-gradient(180deg, #f6c992 0%, #f7f2ea 85%)' };
const HERO = [245, 118, 680]; // where the bread club page sits in the home page's hero (x, y, width of 1440)
const S = {};
// ---- the home page's hero: three agents taking turns ----
S.hero = async b => {
  const sub = 'Choose your loaf the night before. We bake it at 4am in Alfama and keep it warm until you come by.';
  for (const a of ['claude', 'codex', 'gemini']) {
    const x = await open(b, { agentLook: true }); await seed(x); const { pg } = x;
    const page = await x.id('Bread club');
    await x.place(page, HERO); await x.away();
    const text = await x.id('Hero text'), hero = await x.id('Hero'), plans = await x.id('Plans');
    if (a === 'claude') {
      await x.shot('hero-before');
      console.log('boxes', JSON.stringify(await pg.evaluate(ids => ids.map(id => { const r = document.querySelector(`[data-design-id="${id}"]`).getBoundingClientRect(); return [r.x / 14.4, r.y / 9, r.width / 14.4, r.height / 9].map(n => +n.toFixed(1)); }), [hero, plans, text])));
    }
    const via = { claude: 'Claude', codex: 'Codex', gemini: 'Gemini' }[a], on = { claude: hero, codex: plans, gemini: text }[a];
    await x.agent({ via, state: 'looking', ids: [on], text: { claude: 'Looking at Hero', codex: 'Looking at Plans', gemini: 'Looking at Hero text' }[a] });
    await pg.waitForTimeout(900); await x.shot(`hero-${a}-working`);
    if (a === 'claude') { for (const n of [0, 1]) { await x.patch(await x.id('Hero', n), WARM); await x.patch(await x.id('Headline', n), { color: '#96411a' }); await x.patch(await x.id('Join button', n), { fill: '#b5561f' }); } }
    if (a === 'codex') await pg.evaluate(([p, n]) => window.__ccDesign().create(p, [n]), [plans, JSON.parse(JSON.stringify(club.cafe(), (k, v) => k === 'ref' ? undefined : v))]);
    if (a === 'gemini') for (const n of [0, 1]) { await x.patch(await x.id('Headline', n), { text: 'Warm sourdough, saved for your Saturday.' }); await x.patch(await x.id('Intro', n), { text: sub }); }
    await pg.waitForTimeout(1500);
    await x.agent({ via, state: 'done', ids: [on], text: { claude: 'Made the hero warmer: a sunrise glow, a crust-red headline and button.', codex: 'Added a fourth plan for cafés: the Café box, €79 a week.', gemini: 'Rewrote the hero copy: a warmer headline and a shorter line under it.' }[a] });
    await pg.waitForTimeout(1300); await x.shot(`hero-${a}-done`); await x.done();
  }
};
// ---- agents ----
S.agents = async (b, as = {}) => { // two agents at once, each with its own request over its screen
  const x = await (as.open || open)(b, { agentLook: true }); const { pg } = x;
  const d = club.desktop(false); await x.make([d, club.phone(), { ...club.desktop(false), name: 'Menu', x: 0, y: 1400 }].slice(0, 2)); await x.esc();
  await x.place(await x.id('Bread club'), [200, 170, 560]);
  const plans = await x.id('Plans'), phone = await x.id('Bread club — Phone');
  const ask = async (agent, at, text) => {
    const f = await pg.locator(`[data-agent-pick="${agent}"]`).first().boundingBox(); await pg.mouse.move(f.x + f.width / 2, f.y + f.height / 2); await pg.mouse.down(); await pg.mouse.move(at[0], at[1], { steps: 8 }); await pg.waitForTimeout(250); await pg.mouse.up();
    await pg.locator('[data-ask-text]').fill(text); await pg.keyboard.press('Enter'); await pg.waitForTimeout(900);
  };
  await pg.locator('[data-dock-agent]').first().waitFor();
  const pb = await x.box(plans), hb = await x.box(phone);
  await ask('codex', [hb.x + hb.width / 2, hb.y + hb.height - 30], 'fit the plans on a small phone');
  await ask('claude', [pb.x + 60, pb.y - 8], 'make the family table the one to pick');
  await x.esc();
  await say(x, [{ type: 'agent', by: 'tural', via: 'Codex', state: 'editing', changed: [phone], text: 'Stacking the plans in one column' }, { type: 'agent', by: 'tural', via: 'Claude', state: 'editing', changed: [await x.id('Bread club')], text: 'Lifting the family table card' }]);
  await pg.waitForTimeout(1400); await x.away(); await (as.shot ? as.shot(x, as.name) : x.shot('agents-at-work')); await x.done();
};
S.log = async b => {
  const ago = m => Date.now() - m * 60e3, e = (min, state, via, text, n) => ({ id: 'e' + min + state, at: ago(min), by: 'tural', via, state, text, ids: Array.from({ length: n }, (_, i) => 'x' + i), ...(state === 'note' ? { change: 'c' + min } : {}) });
  const log = [e(.5, 'looking', 'Claude', 'Looking at Bread club — Phone', 1), e(.6, 'note', 'Claude', 'Built a phone version of the Bread club page', 60), e(1, 'note', 'Codex', 'Added an “out of the oven” card to the hero photo', 6), e(2, 'note', 'Claude', 'Fitted the photos', 4), e(3, 'note', 'Gemini', 'Rewrote the line under the headline', 1), e(4, 'note', 'Claude', 'Built the bread club page from the brief', 48)];
  const x = await open(b); const { pg } = x; await seed(x);
  await pg.evaluate(l => window.__ccLog(l), log); await pg.waitForTimeout(300); // hook.patch
  await pg.locator('[data-project-menu-button]').first().click(); await pg.waitForTimeout(400); await pg.locator('[data-project-menu-agent-log]').first().click(); await pg.waitForTimeout(900);
  await x.place(await x.id('Bread club'), [180, 160, 560]);
  await x.agent({ via: 'Claude', state: 'editing', changed: [await x.id('Headline', 1)], text: 'Fitting the phone version' }); await x.away(); await pg.waitForTimeout(1000); await x.shot('agent-log'); await x.done();
};
S.ask = async b => { // ⌘K, the ask line in the dock's place
  const x = await open(b, { agentLook: true }); const { pg } = x; await seed(x); await x.place(await x.id('Bread club'), [190, 120, 620]);
  await x.click(await x.id('Plans'), { x: 6, y: 6 }); await pg.keyboard.press('Meta+k'); await pg.waitForTimeout(500); if (!await pg.locator('[data-ask-text]').count()) { await pg.keyboard.press('Control+k'); await pg.waitForTimeout(500); }
  await pg.locator('[data-ask-text]').fill('add a fourth plan for cafés, same style'); await pg.waitForTimeout(500);
  await x.shot('ask'); console.log('ask box', JSON.stringify(await pg.locator('[data-ask-field]').first().boundingBox())); await x.done();
};
const CARD = (o) => ({ type: 'frame', name: 'Bread club card', x: 0, y: 0, width: 420, height: 'hug', layout: 'column', fill: '#f7f2ea', gap: 0, padding: [0, 0, 12, 0], radius: 0, clip: true, children: [
  { type: 'image', name: 'Photo', src: `http://127.0.0.1:8123/img/${o.img || 'loaf'}.jpg`, width: 'fill', height: 260, fit: 'cover' },
  { type: 'frame', name: 'Words', layout: 'column', gap: 12, padding: 32, width: 'fill', height: 'hug', children: [
    { type: 'text', name: 'Eyebrow', text: 'THE BREAD CLUB', fontFamily: 'Inter', fontSize: 12, fontWeight: 700, letterSpacing: 2, color: '#c2692b' },
    { type: 'text', name: 'Headline', text: 'A loaf every Saturday, kept for you.', fontFamily: 'Fraunces', fontSize: 40, fontWeight: 500, lineHeight: 1.05, letterSpacing: -.8, color: '#1d1a16', width: 'fill' },
    { type: 'text', name: 'Intro', text: 'Baked at 4am, ready by 7.', fontFamily: 'Inter', fontSize: 16, color: '#7a7268', width: 'fill' },
    { type: 'frame', name: 'Join', layout: 'row', padding: [14, 24], radius: 999, width: 'hug', height: 'hug', fill: '#1d1a16', children: [{ type: 'text', name: 'Join', text: 'Join the club', fontFamily: 'Inter', fontSize: 15, fontWeight: 600, color: '#ffffff' }] }] }] });
S.takes = async (b, as = {}) => { // `as`: more.js takes the same scene in the Mac app
  const x = await (as.open || open)(b); const { pg } = x; await pg.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {}, write: async () => {} } }));
  const [id] = await x.make([CARD({})]); await x.esc(); await x.fit();
  const cb = await x.box(id); await x.click(id, { x: 6, y: cb.height - 6 }, { button: 'right' }); await pg.getByRole('menuitem', { name: 'Make a few takes…' }).click(); await pg.waitForTimeout(400);
  await pg.locator('[data-takes-ask]').fill('three moods: morning, midnight, straight from the oven'); await pg.waitForTimeout(300); await x.shot('takes-dialog');
  await pg.locator('[data-takes-make]').click(); await pg.waitForTimeout(2500); const shut = pg.locator("[data-work-dialog='handed'] [data-work-close]"); if (await shut.count()) await shut.click(); await pg.waitForTimeout(500);
  const looks = [{ img: 'loaf', bg: 'linear-gradient(180deg, #fbe3bd 0%, #f7f2ea 100%)', h: 'Good morning. Your loaf is ready.', ink: '#1d1a16', mut: '#6d6358', eye: '#a8501a' }, { img: 'rye', bg: '#17130f', h: 'Saturday smells like this.', ink: '#fbf0df', mut: '#b7a892', eye: '#e8a25e' }, { img: 'hands', bg: '#b5561f', h: 'Still warm. Still yours.', ink: '#fff4e4', mut: '#fbdcbf', eye: '#ffd9a8' }];
  await pg.evaluate(looks => { const o = window.__ccDesign(); const slots = [...o.doc.getMap('takes').values()][0].slots.map(s => s.id); window.__slots = slots; console.log('slots', slots.length);
    slots.forEach((id, i) => { const L = looks[i], n = o.get(id); if (!L || !n) return; const at = (p, name) => (o.get(p).children || []).find(c => o.get(c).name === name), img = at(id, 'Photo'), words = at(id, 'Words'), w = ['Eyebrow', 'Headline', 'Intro', 'Join'].map(n => at(words, n)); o.patch(id, { fill: L.bg }); o.patch(img, { src: `http://127.0.0.1:8123/img/${L.img}.jpg` }); o.patch(w[0], { color: L.eye }); o.patch(w[1], { color: L.ink, text: L.h }); o.patch(w[2], { color: L.mut }); o.patch(w[3], { fill: L.ink }); o.patch(o.get(w[3]).children[0], { color: i ? '#17130f' : '#ffffff' }); });
    window.__ccAgent({ by: 'tural', via: 'Claude', state: 'looking', ids: slots }); }, looks);
  await pg.waitForTimeout(800); await pg.evaluate(() => window.__ccAgent({ by: 'tural', via: 'Claude', state: 'done', ids: window.__slots, text: 'Three moods for the bread club card' }));
  await x.fit(); await pg.mouse.click(700, 170); await pg.waitForTimeout(6000); await x.away(); await (as.shot ? as.shot(x, as.name) : x.shot('takes')); await x.done();
};
S.line = async b => {
  const x = await open(b); const { pg } = x; await seed(x); await x.place(await x.id('Bread club'), [340, 130, 600]);
  await pg.evaluate(() => { const m = window.__ccDesign().doc.getMap('requests'); ['Show the pickup times under the hero', 'Make the family table the one to pick', 'Write the visit us section', 'Check it all on a phone'].forEach((text, i) => m.set('r' + i, { id: 'r' + i, text, by: 'tural', at: i + 1, status: i ? 'asked' : 'working', target: null, line: i + 1, ...(i ? {} : { sentTo: 'claude' }) })); });
  await pg.waitForTimeout(700); await pg.locator('[data-line-toggle]').first().click(); await pg.waitForTimeout(600); await x.away(); await x.shot('line'); console.log('tray', JSON.stringify(await pg.locator('[data-line-tray]').first().boundingBox())); await x.done();
};
S.ink = async b => {
  const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Bread club'), [210, 112, 680]);
  await pg.keyboard.press('Shift+KeyM'); await pg.waitForTimeout(300);
  const c = async (id, px = 16) => { const q = await x.box(id); const cx = q.x + q.width / 2, cy = q.y + q.height / 2, rx = q.width / 2 + px, ry = q.height / 2 + px; await pg.mouse.move(cx + rx, cy); await pg.mouse.down(); for (let i = 1; i <= 40; i++) { const t = i / 40 * 2 * Math.PI * 1.04; await pg.mouse.move(cx + rx * Math.cos(t) * (1 + .03 * Math.sin(3 * t)), cy + ry * Math.sin(t) * (1 + .05 * Math.sin(2 * t))); } await pg.mouse.up(); await pg.waitForTimeout(400); return [cx, cy, rx, ry]; };
  const r = await c(await x.id('Menu button')); const ph = await x.box(await x.id('Hero photo'));
  await pg.mouse.move(r[0] + r[2] + 6, r[1]); await pg.mouse.down(); await pg.mouse.move(ph.x + ph.width * .4, ph.y + ph.height * .62, { steps: 20 }); await pg.mouse.up(); await pg.waitForTimeout(500);
  await pg.locator('[data-area-field]').fill('move this onto the photo, bottom left'); await pg.waitForTimeout(400); await x.shot('draw-and-ask'); await x.done();
};
S.shift = async b => {
  const x = await open(b); const { pg } = x; const a = await x.make([club.desktop(false), { ...club.phone() }]); await x.esc();
  const hero = await x.id('Hero'), head = await x.id('Headline'), join = await x.id('Join button');
  await pg.evaluate(([a, p]) => { const m = window.__ccDesign().doc.getMap('requests'); m.set('t1', { id: 't1', text: 'Make the hero warmer', by: 'tural', at: 1, status: 'asked', target: { label: 'Bread club', link: 'x', ids: [a] } }); m.set('t2', { id: 't2', text: 'Fit the plans on a small phone', by: 'maya', at: 2, status: 'asked', target: { label: 'Bread club — Phone', link: 'x', ids: [p] } }); }, a);
  await pg.keyboard.press('Control+/'); await pg.getByPlaceholder('Search actions and shortcuts…').fill('Night shift'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(500); await x.shot('shift-hand');
  await pg.locator('[data-shift-hand]').click(); await pg.waitForTimeout(500);
  await pg.evaluate(([a, p]) => { const ops = window.__ccDesign(); const sub = (id, out = {}) => { out[id] = ops.get(id); for (const c of out[id].children || []) sub(c, out); return out; }; const reqs = ops.doc.getMap('requests');
    [['t1', a, 'Sunrise behind the hero, crust-red headline and button.'], ['t2', p, 'Stacked the plans, family table first.']].forEach(([t, id, r], i) => { ops.doc.getMap('befores').set(t, { at: i + 1, roots: [id], nodes: sub(id), tops: [a, p], made: [] }); reqs.set(t, { ...reqs.get(t), status: 'review', line: null, sentTo: 'claude-code', doneAt: i + 1, result: r }); }); }, a);
  await x.patch(hero, WARM); await x.patch(head, { color: '#96411a' }); await x.patch(join, { fill: '#b5561f' });
  await pg.locator('[data-shift-open]').click(); await pg.waitForTimeout(9000); await x.shot('night-shift'); await x.done();
};
// ---- the canvas on a real site ----
const headline = async x => { const { pg } = x; const f = pg.locator('iframe').first(), ib = await f.boundingBox(); const r = await pg.frameLocator('iframe').first().locator('h1').first().evaluate(e => { const r = e.getBoundingClientRect(); return [(r.left + r.width * .3) / innerWidth, (r.top + r.height / 2) / innerHeight]; }); await pg.mouse.click(ib.x + ib.width * r[0], ib.y + ib.height * r[1]); await pg.waitForTimeout(900); };
S.split = async b => {
  const x = await open(b, { query: '', wait: 7000 }); const { pg } = x; await headline(x);
  await pg.locator('[data-view-tab=split]').first().click(); await pg.waitForTimeout(5000); await pg.evaluate(L.ZSEL); await pg.waitForTimeout(1500);
  await pg.mouse.move(400, 640); await pg.mouse.wheel(0, -60); await pg.waitForTimeout(700); await x.away(); await x.shot('split'); await x.done();
};
S.site = async b => {
  const x = await open(b, { query: '', wait: 7000 }); const { pg } = x; await x.fit(); await headline(x); await x.away(); await x.shot('real-page');
  await pg.keyboard.press('Escape'); await pg.locator('[data-publish-button]').first().click(); await pg.waitForTimeout(1200); await x.shot('go-live');
  const g = pg.locator('[data-publish-menu], [data-publish-panel]').first(); console.log('golive', await g.count() && JSON.stringify(await g.boundingBox())); await x.done();
};
S.board = async b => {
  const x = await open(b, { query: '', wait: 5000 }); const { pg } = x; const now = Date.now(); const day = n => new Date(now + n * 864e5).toISOString().slice(0, 10);
  await pg.evaluate(({ now, d1, d4 }) => { const m = window.__ccDesign().doc.getMap('requests'); const r = (id, text, by, min, status, o = {}) => m.set(id, { id, text, by, at: now - min * 6e4, status, target: null, ...o });
    r('a', 'Photos of the new rye loaf', 'maya', 40, 'asked', { owner: 'andrea', due: d4 }); r('b', 'Write the visit us page', 'tural', 70, 'asked', { owner: 'maya', due: d1 }); r('c', 'A gift card plan for the holidays', 'andrea', 130, 'asked');
    r('d', 'Turn the phone screen into next.js', 'tural', 12, 'working', { owner: 'Claude Code', sentTo: 'claude-code' }); r('e', 'Make the family table the one to pick', 'maya', 25, 'working', { owner: 'Codex', sentTo: 'codex' });
    r('f', 'Out of the oven card on the hero', 'tural', 90, 'review', { owner: 'Claude', sentTo: 'claude', doneAt: now - 5 * 6e4, result: 'Added the card, bottom left of the photo, on both sizes.' }); }, { now, d1: day(1), d4: day(4) });
  await pg.locator('[data-view-tab="changes"]').first().click(); await pg.waitForTimeout(1800); await x.away(); await x.shot('board'); await x.done();
};
S.comments = async b => {
  const x = await open(b); const { pg } = x; await seed(x); await x.place(await x.id('Bread club'), [130, 140, 620]);
  const ids = [await x.id('Hero photo'), await x.id('Plans'), await x.id('Headline')];
  await pg.evaluate(([photo, plans, head]) => { const m = window.__ccDesign().doc.getMap('comments'), now = Date.now(); let n = 0;
    const t = (id, layer, resolved, ...msgs) => { m.set('t:' + id, { id, layer, page: 'designs', by: msgs[0][0], avatar: null, at: now - msgs[0][2] * 6e4, ...(resolved ? { resolved } : {}) }); for (const [by, text, min, via] of msgs) { const k = 'c' + n++; m.set(`m:${id}:${k}`, { id: k, thread: id, by, avatar: null, text, at: now - min * 6e4, ...(via ? { via } : {}) }); } };
    t('a', photo, false, ['maya', 'love this crumb. can we show when it comes out of the oven?', 42], ['tural', 'Added an “out of the oven” card, bottom left, on both sizes.', 31, 'Claude'], ['maya', 'perfect, that’s the one', 24]);
    t('b', plans, false, ['andrea', 'the family table is what most people pick, so it should stand out', 12]); }, ids);
  await pg.waitForTimeout(500); await x.click(await x.id('Hero')); await x.esc(); await x.esc(); await pg.keyboard.press('c'); await pg.waitForTimeout(900); await pg.evaluate(() => document.activeElement?.blur()); await x.away(); await x.shot('comments'); await x.done();
};
S.device = async b => {
  const x = await open(b); const { pg } = x; await x.make([club.phone()]); await x.esc(); await x.place(await x.id('Bread club — Phone'), [640, 100, 310]);
  await x.layers(); await pg.locator('[data-layer-row]').filter({ hasText: 'Bread club — Phone' }).first().click({ position: { x: 90, y: 10 } }); await x.noLayers(); await pg.waitForTimeout(700); await x.away(); await x.shot('device'); await x.done();
};
S.layout = async b => {
  const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Bread club'), [380, 118, 680]);
  await x.click(await x.id('Plans'), { x: 5, y: 40 }); await pg.waitForTimeout(400); await x.away();
  await x.shot('auto-layout'); await x.click(await x.id('Headline'), { x: 30, y: 20 }, { modifiers: ['Meta'] }); await x.layers(); for (const n of ['Bread club', 'Hero', 'Hero text']) { const r = pg.locator('[data-layer-row]').filter({ hasText: n }); await r.first().click({ position: { x: n === 'Bread club' ? 9 : n === 'Hero' ? 21 : 33, y: 14 } }); await pg.waitForTimeout(300); } await x.away(); await x.shot('layers'); await x.done();
};
S.effects = async b => {
  const x = await open(b); const { pg } = x; const ids = await x.make([club.desktop(true)]); await x.esc(); await x.place(ids[0], [230, 118, 680]);
  await pg.waitForTimeout(1500); await x.click(await x.id('Loaf'), { x: 30, y: 30 }, { modifiers: ['Meta'] }); await pg.waitForTimeout(500); await x.away(); await x.shot('effects'); await x.done();
};
S.theme = async b => {
  const x = await open(b); const { pg } = x; await seed(x);
  await pg.evaluate(() => { const o = window.__ccDesign(); o.setTokens({ 'colors.crust': '#b5561f', 'colors.ink': '#1d1a16', 'colors.paper': '#f7f2ea', 'colors.honey': '#e8a25e', 'colors.muted': '#7a7268', 'colors.live': '#3fb950', 'spacing.sm': 8, 'spacing.md': 16, 'spacing.lg': 24, 'spacing.xl': 48, 'radii.card': 16, 'radii.pill': 999, 'fonts.display': 'Fraunces', 'fonts.sans': 'Inter', 'typography.headline': { fontFamily: '$fonts.display', fontSize: 64, fontWeight: 500, lineHeight: 1.02 }, 'typography.body': { fontFamily: '$fonts.sans', fontSize: 17, fontWeight: 400, lineHeight: 1.55 } }); });
  await x.place(await x.id('Bread club'), [390, 130, 600]); await x.layers(); await pg.getByRole('tab', { name: 'Theme' }).first().click(); await pg.waitForTimeout(900); await x.away(); await x.shot('theme'); await x.done();
};
S.controls = async b => {
  const x = await open(b, { agentLook: true }); const { pg } = x; await seed(x, false); const page = await x.id('Bread club'); await x.place(page, [260, 118, 680]);
  const hero = await x.id('Hero'), head = await x.id('Headline'); await x.patch(hero, { fill: '#e6b27c' });
  await pg.evaluate(([page, hero, head]) => { window.__ccDesign().meta.set('controls:sunset', { id: 'sunset', name: 'Morning light', on: page, by: 'tural', via: 'Claude', at: Date.now(), items: [ { id: 'a', label: 'Time of day', min: 5, max: 21, step: .25, value: 17, time: true, sets: [{ layer: hero, prop: 'fill', stops: [{ at: 5, value: '#c9d6e8' }, { at: 9, value: '#f7e3c0' }, { at: 17, value: '#e6b27c' }, { at: 21, value: '#6b4a58' }] }] }, { id: 'b', label: 'Headline', min: 60, max: 140, step: 1, value: 100, unit: '%', sets: [{ layer: head, prop: 'fontSize', stops: [{ at: 60, value: 38 }, { at: 140, value: 90 }] }] } ] }); }, [page, hero, head]);
  await pg.waitForTimeout(400); await pg.keyboard.press('Control+/'); await pg.getByPlaceholder('Search actions and shortcuts…').fill('Controls'); await pg.waitForTimeout(300); await x.shot('controls-try'); await pg.keyboard.press('Enter'); await pg.waitForTimeout(900); await x.away(); await x.shot('controls'); await x.done();
};
S.preview = async b => {
  const x = await open(b, { query: '', wait: 6000 }); const { pg } = x; await pg.locator('[data-preview-button], [aria-label^="Preview"]').first().click(); await pg.waitForTimeout(5000); await x.away(); await pg.mouse.move(20, 600); await pg.waitForTimeout(800); await x.shot('preview'); await x.done();
};
S.settings = async b => { const x = await open(b); const { pg } = x; await seed(x); await x.fit(); await pg.keyboard.press('Control+,'); await pg.waitForTimeout(900); await x.shot('settings'); await x.done(); };
module.exports = { S, seed, say };
if (require.main === module) (async () => {
  const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(S), b = await L.launch(); let i = 0;
  await Promise.all([0, 1, 2].map(async () => { while (i < want.length) { const n = want[i++]; try { await S[n](b); } catch (e) { console.log(n, 'FAILED', String(e.message).slice(0, 400)); } } }));
  await b.close();
})();
