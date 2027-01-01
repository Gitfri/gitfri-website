// node features.js [scene…]: one real picture for every small card on /features, from the real editor, with merrowby in it.
// Full windows land in /tmp/stills/f-<name>.png; features.py crops them into img/look/f/. See README.md.
const fs = require('fs'), path = require('path');
const { L, club: M, open } = require('./lib');
const { seed, say } = require('./stills');
const esm = require('./esm');
const { T, F, pill, IMG } = M;
const INK = '#111111', BLUE = '#2b6fd6', AMBER = '#f2c063';
const S = {};
const at = async (x, loc) => console.log('  box', JSON.stringify(await (typeof loc === 'string' ? x.pg.locator(loc) : loc).first().boundingBox()));
const shot = (x, n) => x.shot('f-' + n);
const headline = async (x, sel = 'h1') => { const f = x.pg.locator('iframe').first(), ib = await f.boundingBox(); const r = await x.pg.frameLocator('iframe').first().locator(sel).first().evaluate(e => { const r = e.getBoundingClientRect(); return [(r.left + r.width * .3) / innerWidth, (r.top + r.height * .3) / innerHeight]; }); await x.pg.mouse.click(ib.x + ib.width * r[0], ib.y + ib.height * r[1]); await x.pg.waitForTimeout(1500); };
const panel = async (x, loc) => { await loc.first().scrollIntoViewIfNeeded(); await x.pg.waitForTimeout(400); };
const deep = (x, id, pos = { x: 30, y: 20 }) => x.click(id, pos, { modifiers: ['Meta'] });
// ---- the canvas ----
S.html = async b => { const x = await open(b, { query: '', wait: 7000 }); await x.fit(); await headline(x); await x.pg.mouse.move(60, 840); await x.pg.waitForTimeout(900); await shot(x, 'html'); await x.done(); };
S.next = async b => { const x = await open(b, { query: '&app=next', wait: 11000, prep: c => esm(c, 'next') }); await x.fit(); await headline(x); await x.pg.waitForTimeout(1200); await x.away(); await shot(x, 'next'); await x.done(); };
S.expo = async b => { const x = await open(b, { query: '&app=expo', wait: 12000, prep: c => esm(c, 'expo') }); await x.fit(); await x.away(); await shot(x, 'expo'); await x.done(); };
S.flutter = async b => {
  const page = fs.readFileSync(path.join(__dirname, '../shots/merrowby-flutter/today.html'), 'utf8').replace(/http:\/\/127\.0\.0\.1:8123\/([\w./-]+)/g, (_, f) => `data:${/woff2$/.test(f) ? 'font/woff2' : 'image/webp'};base64,${fs.readFileSync(path.join(__dirname, '../shots/merrowby-site', f)).toString('base64')}`);
  const x = await open(b, { query: '&app=flutter', wait: 5000, prep: async c => { await esm(c, 'flutter'); await c.route('http://localhost:5999/**', r => r.fulfill({ contentType: 'text/html', body: page })); },
    extra: `window.__fl={};window.gitfriDesktop={tabs:true,flutter:{start(){},write(){},folder(){},restart(){},stop(){},fix(){},onStatus:f=>((window.__fl.emit=f),()=>{})}};` });
  await x.pg.evaluate(s => window.__fl.emit({ slug: 'merrowby', url: null, root: null, folder: null, suggested: '~/gitfri/merrowby', message: '', previews: [], theirs: [], reloads: 0, ...s }), { state: 'ready', url: 'http://127.0.0.1:5999', root: '/Users/t/gitfri/merrowby', folder: '~/gitfri/merrowby', previews: [{ name: 'TodayScreen', group: 'today.dart' }] });
  await x.pg.waitForTimeout(2500); await x.fit(); const fr = x.pg.locator('iframe[src*="preview=__app"]').first(); await fr.contentFrame().locator('h1').dispatchEvent('pointerdown').catch(e => console.log(e.message.slice(0, 200))); await x.pg.waitForTimeout(1200); await x.away(); await shot(x, 'flutter'); await x.done();
};
S.many = async b => { const x = await open(b, { query: '&app=many', wait: 9000, prep: c => c.route('**/api/p/*/file*', r => { const f = new URL(r.request().url()).searchParams.get('path'); r.fulfill({ json: { content: fs.readFileSync(path.join(__dirname, '../shots/merrowby-site', /css$/.test(f) ? f : f.length % 2 ? 'index.html' : 'teams.html'), 'utf8') } }); }) }); await x.fit(); await x.pg.keyboard.press('Meta+f'); await x.pg.waitForTimeout(900); await x.away(); await shot(x, 'many'); await x.done(); };
S.live = async b => { const x = await open(b, { query: '', wait: 7000 }); const { pg } = x; await x.fit(); await headline(x); await shot(x, 'live-bar'); await pg.keyboard.press('Escape'); await pg.locator('[data-play-page="index.html"]').click(); await pg.waitForTimeout(1500); await shot(x, 'live'); await x.done(); };
// ---- design tools ----
S.variants = async b => {
  const x = await open(b); const { pg } = x; const [id] = await x.make([{ ...pill('Button', 'Plan this week', true, { padding: [22, 36] }, 26), x: 0, y: 0 }]); await x.esc(); await x.place(id, [380, 250, 250]);
  await x.click(id, { x: 8, y: 30 }); await pg.keyboard.press('Meta+Alt+k'); await pg.waitForTimeout(600);
  for (let i = 0; i < 2; i++) { await pg.locator('[data-add-variant]').first().click(); await pg.waitForTimeout(700); }
  const set = await pg.evaluate(() => { const o = window.__ccDesign(); const t = o.get(o.get('designs').children[0]); return [t.id, t.children]; }); console.log('  set', JSON.stringify(set));
  const kids = set[1] || []; const fills = [null, [BLUE, '#ffffff'], ['#f0f0ee', INK]];
  for (const i of [1, 2]) if (kids[i]) { await x.patch(kids[i], { fill: fills[i][0] }); const t = await pg.evaluate(k => window.__ccDesign().get(k).children[0], kids[i]); await x.patch(t, { color: fills[i][1] }); }
  await pg.waitForTimeout(600); await x.away(); await shot(x, 'variants'); await x.done();
};
S.booleans = async b => {
  const x = await open(b); const { pg } = x; const sh = (shape, X, Y, w, h, fill, o = {}) => ({ type: 'shape', shape, name: shape, x: X, y: Y, width: w, height: h, fill, ...o });
  const ids = await x.make([sh('rect', 0, 0, 220, 220, BLUE, { radius: 32 }), sh('ellipse', 130, -70, 180, 180, AMBER), sh('ellipse', 400, -20, 220, 220, '#e9803f')]); await x.esc(); await x.place(ids[0], [360, 320, 230]);
  await x.click(ids[2], { x: 100, y: 60 }); const q = pg.locator('[data-arc-preset="Ring"]').first(); if (await q.count()) { await panel(x, q); await q.click(); await pg.waitForTimeout(500); }
  await x.esc(); await x.click(ids[0], { x: 20, y: 180 }); await pg.keyboard.down('Shift'); await x.click(ids[1], { x: 150, y: 40 }); await pg.keyboard.up('Shift'); await pg.waitForTimeout(600); const bo = pg.locator('[data-boolean]'); if (await bo.count()) { await panel(x, bo); await at(x, '[data-boolean]'); } await shot(x, 'booleans-before');
  await pg.locator('[data-boolean="subtract"]').first().click(); await pg.waitForTimeout(900); await x.away(); await shot(x, 'booleans'); await x.done();
};
S.pen = async b => {
  const x = await open(b); const { pg } = x; await x.esc(); await pg.keyboard.press('p'); await pg.waitForTimeout(300);
  const d = async (a, c) => { await pg.mouse.move(...a); await pg.mouse.down(); await pg.mouse.move(...c, { steps: 8 }); await pg.mouse.up(); await pg.waitForTimeout(150); };
  await d([420, 520], [470, 380]); await d([640, 300], [730, 330]); await d([820, 480], [900, 560]); await d([960, 340], [1000, 260]); await pg.waitForTimeout(400); await pg.mouse.move(960, 341); await shot(x, 'pen'); await x.done();
};
S.text = async b => {
  const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Home'), [560, 118, 900]); const h = await x.id('Headline'); await x.patch(h, { runs: [{ from: 4, to: 8, color: BLUE }] }); await deep(x, h);
  const f = pg.locator('[data-font-current], [data-font-picker]').first(); await panel(x, f); await f.click(); await pg.waitForTimeout(900); await pg.locator('[data-font-search]').first().fill('inter').catch(() => {}); await pg.waitForTimeout(1500); await shot(x, 'text'); await x.done();
};
S.picture = async b => {
  const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Home'), [60, 118, 960]); await deep(x, await x.id('This week'), { x: 30, y: 30 }); await pg.waitForTimeout(500);
  const t = pg.getByRole('button', { name: 'Tools' }).first(); await panel(x, t); await t.click(); await pg.waitForTimeout(600); await x.pg.mouse.move(5, 890); await shot(x, 'picture'); await x.done();
};
S.masks = async b => {
  const x = await open(b); const { pg } = x; const P = { type: 'image', name: 'Painting', src: IMG('paint-sea'), width: 560, height: 420, fit: 'cover', x: 20, y: 20 };
  const [id] = await x.make([F('Poster', { width: 600, height: 620, layout: 'none', fill: '#ffffff', x: 0, y: 0 }, [T('Title', 'A quiet Friday', { x: 40, y: 490, fontSize: 68, fontWeight: 600, letterSpacing: -3 }), { type: 'shape', shape: 'ellipse', name: 'Circle', x: 100, y: 30, width: 400, height: 400, fill: INK }, P])]); await x.esc(); await x.place(id, [480, 130, 560]);
  await x.layers(); const [c, p] = [await x.id('Circle'), await x.id('Painting')]; await deep(x, p, { x: 20, y: 20 }); await pg.waitForTimeout(600); await pg.locator('[data-layer-row]').filter({ hasText: 'Circle' }).first().click({ modifiers: ['Shift'] });
  await pg.keyboard.press('Control+Meta+m'); await pg.waitForTimeout(900); await x.away(); await shot(x, 'masks'); await x.done();
};
S.device = async b => { const x = await open(b); await x.make([M.phone()]); await x.esc(); const id = await x.id('Home — Phone'); await x.place(id, [640, 110, 330]); await x.layers(); await x.pg.locator('[data-layer-row]').filter({ hasText: 'Home — Phone' }).first().click({ position: { x: 90, y: 10 } }); await x.noLayers(); const d = x.pg.getByText('Device', { exact: true }).first(); if (await d.count()) await panel(x, d); await x.away(); await shot(x, 'device'); await x.done(); };
S.export = async b => { const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Home'), [60, 118, 960]); await deep(x, await x.id('This week'), { x: 30, y: 30 }); const more = pg.getByText(/^More: .*export/).first(); if (await more.count()) { await panel(x, more); await more.click(); await pg.waitForTimeout(600); } const e = pg.locator('[data-export-button], [data-export-scales]').first(); await panel(x, e); const add = pg.getByRole('button', { name: /export/i }); console.log('  export buttons', await add.count(), (await add.allInnerTexts()).join('|')); await x.away(); await shot(x, 'export'); await x.done(); };
S.effects = async b => {
  const x = await open(b); const { pg } = x; await x.make([M.desktop(true)]); await x.esc(); await x.place(await x.id('Home'), [60, 118, 960]); await pg.waitForTimeout(1200); await deep(x, await x.id('This week'), { x: 30, y: 30 });
  const h = pg.getByText('Halftone', { exact: true }).first(); await panel(x, h); await h.click(); await pg.waitForTimeout(1000); await x.pg.mouse.move(5, 890); await shot(x, 'effects'); await x.done();
};
// ---- agents ----
S.area = async b => {
  const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Home'), [170, 118, 760]); const a = pg.locator('[data-area-tool], [aria-label^="Ask about an area"], [aria-label*="rea"]').first(); console.log('  area', await a.getAttribute('aria-label').catch(() => null));
  if (await a.count()) await a.click(); const q = await x.box(await x.id('Plans')); await pg.mouse.move(q.x - 12, q.y - 12); await pg.mouse.down(); await pg.mouse.move(q.x + q.width + 12, q.y + Math.min(q.height, 300), { steps: 12 }); await pg.mouse.up(); await pg.waitForTimeout(700); const f = pg.locator('[data-area-field]'); if (await f.count()) await f.fill('make small team the one to pick'); await pg.waitForTimeout(400); await shot(x, 'area'); await x.done();
};
S.mcp = async b => { const x = await open(b); const { pg } = x; await seed(x); await pg.evaluate(() => { window.__ccConnector = { url: 'https://app.gitfri.com/api/mcp', configured: true, setup: 'ok', connections: 2, agents: ['claude', 'codex'] }; }); await pg.getByRole('button', { name: 'Show the design panel' }).click().catch(() => {}); await pg.waitForTimeout(500); await pg.locator('[data-mcp-open]').first().click(); await pg.waitForTimeout(1500); await x.away(); await at(x, '[data-mcp-dialog] > div'); await shot(x, 'mcp'); await x.done(); };
S.pill = async b => { const x = await open(b, { agentLook: true }); await seed(x); await x.place(await x.id('Home'), [200, 118, 760]); await x.agent({ via: 'Claude', state: 'editing', ids: [await x.id('Headline')], changed: [await x.id('Headline')], text: 'Writing a shorter headline' }); await say(x, [{ type: 'agent', by: 'maya', via: 'Codex', state: 'editing', changed: [await x.id('Home — Phone')], text: 'Fitting the phone' }]); await x.pg.waitForTimeout(1500); await x.away(); await shot(x, 'pill'); await x.done(); };
S.told = async b => { const x = await open(b, { agentLook: true }); await seed(x); const id = await x.id('Hero'); await x.place(await x.id('Home'), [245, 150, 680]); await x.agent({ via: 'Claude', state: 'looking', ids: [id], text: 'Looking at Hero' }); await x.pg.waitForTimeout(700); await x.patch(id, { fill: 'linear-gradient(180deg, #ffd9a0 0%, #fff6ea 85%)' }); await x.agent({ via: 'Claude', state: 'done', ids: [id], text: 'Made the hero feel like a morning.' }); await x.pg.waitForTimeout(1300); await shot(x, 'told'); await x.done(); };
S.taste = async b => {
  const x = await open(b); const { pg } = x; const ids = await x.make([0, 440, 880].map((X, i) => ({ ...M.card({ img: ['mw-week', 'mw-launch', 'mw-team'][i], h: ['Your week, sorted.', 'Launch day, calmly.', 'See who has room.'][i] }), name: 'Card', x: X, radius: 28 }))); await x.esc();
  await x.agent({ via: 'Claude', state: 'editing', created: ids, ids }); await pg.waitForTimeout(1300); await x.fit(); await pg.keyboard.press('Control+a'); await pg.keyboard.press('Meta+a'); await pg.evaluate(i => i.forEach(id => window.__ccDesign().patch(id, { radius: 0 })), ids); await pg.keyboard.press('ArrowRight'); await pg.waitForTimeout(1500); await at(x, '[data-taste-card]'); await x.away(); await shot(x, 'taste'); await x.done();
};
// ---- team ----
S.cursors = async b => {
  const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Home'), [200, 118, 800]); const ids = [await x.id('Headline'), await x.id('Plans')];
  const p2 = await x.c.newPage(); await p2.goto(pg.url().replace('me=tural', 'me=maya')); await p2.waitForTimeout(6000); await p2.keyboard.press('Shift+Digit1'); await p2.waitForTimeout(800);
  const h = p2.locator(`[data-design-id="${ids[0]}"]`).first(); console.log('  maya sees', await h.count()); await h.click({ position: { x: 20, y: 12 }, modifiers: ['Meta'], force: true }); const r = await h.boundingBox(); await p2.mouse.move(r.x + r.width * .7, r.y + r.height * .8, { steps: 6 }); await pg.bringToFront(); await pg.waitForTimeout(900); await x.away(); await shot(x, 'cursors'); await x.done();
};
S.sticky = async b => {
  const x = await open(b); const { pg } = x; await seed(x, false); await x.place(await x.id('Home'), [60, 118, 800]);
  for (const [X, Y, t] of [[1310, 60, 'can friday be empty? like, properly empty 🙌'], [1340, 330, 'love this painting. more of these please']]) { await x.esc(); await pg.keyboard.press('s'); await pg.waitForTimeout(900); await pg.keyboard.type(t, { delay: 15 }); await pg.waitForTimeout(300); await x.esc(); await x.esc(); const id = await pg.evaluate(() => { const o = window.__ccDesign(); return o.get('designs').children.filter(i => o.get(i).sticky).pop(); }); await x.patch(id, { x: X, y: Y }); await pg.waitForTimeout(400); }
  await pg.mouse.click(1000, 860); await x.away(); await shot(x, 'sticky'); await x.done();
};
S.versions = async b => {
  const x = await open(b); const { pg } = x; await seed(x); await x.place(await x.id('Home'), [90, 130, 620]);
  await pg.keyboard.press('Control+/'); await pg.getByPlaceholder('Search actions and shortcuts…').fill('version'); await pg.waitForTimeout(300); await pg.keyboard.press('Enter'); await pg.waitForTimeout(700);
  for (const n of ['First sketch', 'Before the new plans', 'Ready for Monday']) { const i = pg.locator('[data-version-panel] input').first(); await i.fill(n); await pg.keyboard.press('Enter'); await pg.waitForTimeout(700); }
  await pg.evaluate(() => { const m = [3, 48, 190]; document.querySelectorAll('[data-version-row]').forEach((r, i) => console.log(r.innerText)); }); await x.away(); await at(x, '[data-version-panel]'); await shot(x, 'versions'); await x.done();
};
for (const n of ['share', 'team']) S[n] = async b => { const c = await L.ctx(b, { w: 1440, h: 900, theme: 'dark', dsf: 2, extra: `localStorage.setItem('cc.look','quiet');localStorage.setItem('cc.grey','charcoal');document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#__cur,nextjs-portal{display:none!important}';document.head.append(s)});` }); const pg = await c.newPage(); await pg.goto('http://localhost:3005/zmock/' + n); await pg.waitForTimeout(5000); if (n === 'team') { await pg.locator('[data-home-teams]').getByText('merrowby').first().click(); await pg.waitForTimeout(1200); await pg.evaluate(pics => document.querySelectorAll('[data-project-card]').forEach((c, i) => { const r = [...c.querySelectorAll('*')].filter(e => e.clientHeight > 100 && !e.children.length)[0] || c.lastElementChild; r.style.cssText += `;background:#212121 url(${pics[i]}) top center/cover`; }), ['f-html', 'f-expo', 'takes'].map(n => 'data:image/png;base64,' + fs.readFileSync(`/tmp/stills/${n}.png`).toString('base64'))); await pg.waitForTimeout(800); } await pg.screenshot({ path: `/tmp/stills/f-${n}.png` }); console.log('shot f-' + n); await c.close(); };
// ---- code ----
S.code = async b => { const x = await open(b); const { pg } = x; await x.make([M.phone()]); await x.esc(); const id = await x.id('Home — Phone'); await x.place(id, [640, 110, 330]); await x.layers(); await pg.locator('[data-layer-row]').filter({ hasText: 'Home — Phone' }).first().click({ position: { x: 90, y: 10 } }); await x.noLayers(); await x.away(); await shot(x, 'code'); await x.done(); };
S.step = async b => { // the design moved on since its code was written
  const APP = process.env.APP || path.join(__dirname, '../../../canvas-code'), out = '/tmp/code-sync.cjs'; require('module').createRequire((process.env.ESM_DIR || '/tmp/esm') + '/x.js')('esbuild').buildSync({ entryPoints: [path.join(APP, 'lib/codegen/code-sync.ts')], bundle: true, platform: 'node', format: 'cjs', outfile: out, tsconfigRaw: JSON.stringify({ compilerOptions: { baseUrl: APP, paths: { '@/*': [APP + '/*'] } } }), logLevel: 'error' }); const { screenPrints } = require(out);
  const x = await open(b, { query: '&app=step', wait: 8000, prep: c => esm(c, 'next') }); const { pg } = x; const { children, ...top } = JSON.parse(JSON.stringify(M.phone()));
  const nodes = await pg.evaluate(([top, children]) => { const o = window.__ccDesign(); if (!o.get('designs')) o.put({ id: 'designs', type: 'page', name: 'Designs', children: [] }); o.put({ ...top, id: 'mwphone', parent: 'designs', children: [] }); o.put({ ...o.get('designs'), children: [...o.get('designs').children, 'mwphone'] }); o.create('mwphone', children); const all = {}; const go = id => { all[id] = o.get(id); (all[id].children || []).forEach(go); }; go('mwphone'); return all; }, [top, children]);
  await pg.evaluate(p => window.__ccDesign().meta.set('codePrints', { mwphone: p }) && window.__ccDesign().meta.set('codeScreens', { mwphone: 'app/phone/page.tsx' }), screenPrints(id => nodes[id], 'mwphone'));
  await x.layers(); await pg.locator('[data-page-row]').filter({ hasText: 'Designs' }).first().click(); await pg.waitForTimeout(800); await x.patch(await x.id('Headline'), { text: 'Monday, already sorted.' }); await x.patch(await x.id('Intro'), { text: 'One week everyone can see.' }); await x.patch(await x.id('Plan button'), { fill: BLUE });
  await x.place('mwphone', [640, 110, 330]); await pg.locator('[data-layer-row]').filter({ hasText: 'Home — Phone' }).first().click({ position: { x: 90, y: 10 } }); await x.noLayers(); await pg.waitForTimeout(900); await x.away(); await shot(x, 'step'); await x.done();
};
S.styles = async b => { const x = await open(b, { query: '&app=next', wait: 9000, prep: c => esm(c, 'next') }); const { pg } = x; await pg.locator('[data-view-tab=code]').first().click(); await pg.waitForTimeout(3500); await pg.getByText(/^\W*app$/).first().click(); await pg.waitForTimeout(500); await pg.getByText('theme.css').first().click(); await pg.waitForTimeout(2500); await shot(x, 'styles'); await x.done(); };
S.repo = async b => { const x = await open(b, { query: '', wait: 6000 }); const { pg } = x; await pg.locator('[data-view-tab=code]').first().click(); await pg.waitForTimeout(2500); await pg.getByText('index.html').first().click(); await pg.waitForTimeout(3000); await shot(x, 'repo'); await x.done(); };
S.quiet = async b => {
  const x = await open(b, { extra: `try{localStorage.setItem('cc.helper','on')}catch(e){}` }); const { pg } = x; const d = JSON.parse(JSON.stringify(M.card({ ink: '#9a9a95' }))); d.children[1].name = 'Frame 12'; d.children[1].children[3].name = 'Frame 13'; d.children[1].children[0].name = 'Text 4'; await x.make([d]); await x.esc(); await x.place((await pg.evaluate(() => window.__ccDesign().get('designs').children))[0], [480, 110, 400]);
  const card = await x.id('Team card'), cb = await x.box(card); await x.click(card, { x: 8, y: cb.height - 5 }); await pg.waitForTimeout(2200); const m = pg.locator('[data-helper-folded]').first(); console.log('  mark', await m.count()); if (await m.count()) { await m.hover(); await pg.waitForTimeout(900); await at(x, '[data-helper-bar]'); } await shot(x, 'quiet'); await x.done();
};
S.templates = async b => { const x = await open(b); const { pg } = x; await x.esc(); await pg.keyboard.press('f'); await pg.waitForTimeout(900); const t = pg.locator('[data-tool-template="landing"], [data-tool-template]').first(); await t.scrollIntoViewIfNeeded(); await t.click(); await pg.waitForTimeout(2500); await x.fit(); await pg.keyboard.press('f'); await pg.waitForTimeout(700); await pg.locator('[data-tool-template]').first().scrollIntoViewIfNeeded(); await pg.waitForTimeout(700); await at(x, '[data-tool-template]'); await shot(x, 'templates'); await x.done(); };
// an agent's own check, in the Mac app's terminal (the same stand-in as films-real/terminal.js)
S.check = async b => {
  const TERM = process.env.TERM_DIR || '/tmp/term', FAKE = fs.readFileSync(path.join(__dirname, '../films-real/term-fake.js'), 'utf8');
  const x = await open(b, { extra: FAKE, prep: c => c.route('http://term.local/**', r => { const f = path.join(TERM, new URL(r.request().url()).pathname); return fs.existsSync(f) ? r.fulfill({ status: 200, body: fs.readFileSync(f), contentType: /html$/.test(f) ? 'text/html' : /css$/.test(f) ? 'text/css' : 'application/javascript' }) : r.fulfill({ status: 404, body: '' }); }) });
  const { pg } = x; await x.make([M.phone()]); await x.esc(); const id = await x.id('Home — Phone'); await x.place(id, [330, 110, 330]);
  await pg.evaluate(() => window.__termOpen({})); await pg.waitForTimeout(2500); const f = pg.frames().find(f => f.url().includes('term.local')), e = '\x1b[', w = s => f.evaluate(s => window.__termWrite(s), s);
  const org = t => `${e}38;2;215;119;87m${t}${e}0m`, gry = t => `${e}90m${t}${e}0m`, B = t => `${e}1m${t}${e}0m`, grn = t => `${e}32m${t}${e}0m`, yel = t => `${e}33m${t}${e}0m`;
  await w(`${gry('> ')}fit the home page on a phone\r\n\r\n${org('●')} ${B('gitfri')} - edit_design ${gry('(5 operations)')}\r\n  ${gry('⎿  Updated Home — Phone')}\r\n\r\n${org('●')} ${B('gitfri')} - check_work ${gry('(Home — Phone)')}\r\n  ${gry('⎿')}  ${yel('fix')}   Intro: Hard to read: 2.9 : 1 against\r\n            what’s behind it, and it needs 4.5 : 1\r\n     ${yel('look')}  Try button: 32px tall, small to press with a thumb\r\n\r\n${org('●')} ${B('gitfri')} - edit_design ${gry('(2 operations)')}\r\n\r\n${org('●')} ${B('gitfri')} - check_work\r\n  ${gry('⎿')}  ${grn('✓')} Nothing to fix\r\n\r\n${org('●')} Done. Darker intro, taller button.\r\n`);
  await pg.waitForTimeout(1200); await x.away(); await at(x, '#__term'); await shot(x, 'check'); await x.done();
};
// gitfri's own view in a chat app (lib/connector/chat-view.ts), in a plain stand-in chat
S.chat = async b => {
  const APP = process.env.APP || path.join(__dirname, '../../../canvas-code'), es = require('module').createRequire((process.env.ESM_DIR || '/tmp/esm') + '/x.js')('esbuild');
  const out = '/tmp/chat-view.cjs'; es.buildSync({ entryPoints: [path.join(APP, 'lib/connector/chat-view.ts')], bundle: true, platform: 'node', format: 'cjs', outfile: out, tsconfigRaw: '{}', logLevel: 'error' }); const { VIEW_HTML } = require(out);
  const x = await open(b); const ids = await x.make([M.card({}), { ...M.card({ img: 'mw-launch', h: 'Launch day, without the panic.', fill: '#15131f', ink: '#f4f0ff', soft: '#a9a2c4', tag: '#b79bff' }), x: 480 }]); await x.esc(); await x.fit();
  const pics = []; for (const id of ids) pics.push((await x.pg.locator(`[data-design-id="${id}"]`).first().screenshot()).toString('base64')); await x.done();
  const p = await b.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 }); await p.setContent(`<body style="margin:0;background:#262624;color:#eee;font:16px/1.5 Inter,system-ui"><div style="width:720px;margin:36px auto"><p style="margin:0 0 20px auto;width:max-content;background:#141413;border-radius:14px;padding:11px 16px">two versions of the team card, please. one for launch day.</p><iframe id="v" sandbox="allow-scripts" style="border:0;width:720px;height:700px;border-radius:12px"></iframe></div></body>`);
  await p.evaluate(({ html, result }) => { const f = document.getElementById('v'); addEventListener('message', e => { const m = e.data, ans = r => f.contentWindow.postMessage({ jsonrpc: '2.0', id: m.id, result: r }, '*'); if (m.method === 'ui/initialize') ans({ protocolVersion: '2026-01-26', hostInfo: { name: 'chat', version: '1' }, hostCapabilities: {}, hostContext: { theme: 'dark' } }); else if (m.method === 'ui/notifications/initialized') f.contentWindow.postMessage({ jsonrpc: '2.0', method: 'ui/notifications/tool-result', params: result }, '*'); else if (m.id !== undefined && m.method) ans({}); }); f.srcdoc = html; }, { html: VIEW_HTML, result: { content: [{ type: 'text', text: 'Shown' }, ...pics.map(data => ({ type: 'image', data, mimeType: 'image/png' }))], structuredContent: { project: 'merrowby', name: 'Team card: 2 takes', link: 'https://app.gitfri.com/p/merrowby', takes: true, designs: ids.map((layer, i) => ({ layer, name: `Team card · Take ${i + 1}`, width: 420, height: 590, picture: true, take: i + 1 })) } } });
  await p.waitForTimeout(1500); await p.screenshot({ path: '/tmp/stills/f-chat.png' }); console.log('shot f-chat'); await p.close();
};
module.exports = { S };
if (require.main === module) (async () => {
  const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(S), b = await L.launch(); let i = 0;
  await Promise.all([0, 1, 2].slice(0, +process.env.AT_ONCE || 3).map(async () => { while (i < want.length) { const n = want[i++]; try { await S[n](b); } catch (e) { console.log(n, 'FAILED', String(e.message).slice(0, 300)); } } }));
  await b.close();
})();
