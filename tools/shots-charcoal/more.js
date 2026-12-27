// node more.js [scene…]: product pictures for places other than gitfri.com (App Store, Product Hunt, emails, the Chrome extension).
// Same set-up as stills.js. See README.md.
const path = require('path');
const { L, club, open, OUT } = require('./lib');
const { S: SITE, seed } = require('./stills');
const APP = process.env.APP || path.join(__dirname, '../../../canvas-code');
const WARM = { fill: 'linear-gradient(180deg, #f6c992 0%, #f7f2ea 85%)' };
const S = {};
// ---- gitfri for Mac: the app's own tab bar (desktop/tabs.html) over the page, 1440×900 at 2x ----
const STORE = `if(window.top===window)window.gitfriDesktop={platform:'darwin',store:true,tabs:true,terminal:false,signIn(){},onRename(){return()=>{}},openTerminal(){},hideTerminal(){},terminalContext(){},onTerminal(){return()=>{}},onTerminalRequest(){return()=>{}}};`;
const CONNECTED = `window.__ccConnector={url:'https://app.gitfri.com/api/mcp',configured:true,setup:'ok',connections:2,agents:['claude','codex']};`;
const mac = (b, o = {}) => open(b, { h: 860, ...o, extra: STORE });
async function macShot(x, name) {
  await x.pg.evaluate(() => document.documentElement.classList.add('desktop', 'desktop-tabs')); await x.pg.waitForTimeout(400); // what the page adds itself inside the Mac app
  const page = (await x.pg.screenshot()).toString('base64');
  const grey = await x.pg.evaluate(() => { const v = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim(); return [v('--c-chrome'), v('--c-canvas')]; });
  const p = await x.c.browser().newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2, bypassCSP: true });
  await p.addInitScript(() => { window.tabsApi = { onState: f => { window.__state = f; } }; });
  await p.goto('file://' + path.join(APP, 'desktop/tabs.html'));
  await p.evaluate(([grey, page]) => {
    window.__state({ tabs: [{ id: 0, home: true }, { id: 1, title: 'moonbake', active: true }], dark: true, quiet: true, grey: grey[0] && grey[1] ? grey : null, left: 84 });
    const css = document.documentElement.style; document.body.style.height = '40px'; css.background = '#181818';
    for (const [i, c] of ['#ff5f57', '#febc2e', '#28c840'].entries()) { const d = document.createElement('i'); d.style.cssText = `position:fixed;left:${14 + i * 20}px;top:14px;width:12px;height:12px;border-radius:50%;background:${c}`; document.body.append(d); }
    const im = document.createElement('img'); im.src = 'data:image/png;base64,' + page; im.style.cssText = 'position:fixed;left:0;top:40px;width:1440px;height:860px'; document.documentElement.append(im); return im.decode();
  }, [grey, page]).catch(e => console.log(name, 'strip', e.message.slice(0, 200)));
  await p.waitForTimeout(200); await p.screenshot({ path: `${OUT}/${name}.png` }); await p.close(); console.log('shot', name, JSON.stringify(grey));
}
S['mac-edit'] = async b => {
  const x = await mac(b); await seed(x); await x.place(await x.id('Bread club'), [190, 130, 600]);
  await x.click(await x.id('Headline'), { x: 30, y: 20 }, { modifiers: ['Meta'] }); await x.away(); await macShot(x, 'mac-edit'); await x.done();
};
S['mac-agents'] = async b => SITE.agents(b, { open: mac, shot: macShot, name: 'mac-agents' });
S['mac-phone'] = async b => {
  const x = await mac(b); await x.make([club.phone()]); await x.esc(); await x.place(await x.id('Bread club — Phone'), [570, 96, 290]);
  await x.layers(); await x.pg.locator('[data-layer-row]').filter({ hasText: 'Bread club — Phone' }).first().click({ position: { x: 90, y: 10 } }); await x.pg.waitForTimeout(700); await x.away(); await macShot(x, 'mac-phone'); await x.done();
};
S['mac-connect'] = async b => {
  const x = await mac(b); await seed(x); await x.place(await x.id('Bread club'), [245, 118, 640]); await x.esc(); await x.pg.evaluate(CONNECTED);
  await x.pg.getByRole('button', { name: 'Show the design panel' }).click(); await x.pg.waitForTimeout(500);
  await x.pg.locator('[data-mcp-open]').first().click(); await x.pg.waitForTimeout(1500); await x.away(); await macShot(x, 'mac-connect');
  await x.pg.locator('[data-mcp-dialog] > div').first().screenshot({ path: `${OUT}/connect.png` }); await x.done();
};
S['mac-preview'] = async b => {
  const x = await mac(b, { query: '', wait: 6000 }); await x.pg.locator('[data-preview-button], [aria-label^="Preview"]').first().click(); await x.pg.waitForTimeout(5000); await x.pg.mouse.move(20, 600); await x.pg.waitForTimeout(800); await macShot(x, 'mac-preview'); await x.done();
};
S['mac-takes'] = async b => SITE.takes(b, { open: mac, shot: macShot, name: 'mac-takes' });
// ---- emails ----
S.settings = async b => {
  const x = await open(b, { agentLook: true }); await seed(x); await x.pg.evaluate(CONNECTED); await x.pg.keyboard.press('Control+,'); await x.pg.waitForTimeout(900);
  await x.pg.getByText('Appearance', { exact: true }).first().click(); await x.pg.waitForTimeout(1200); await x.pg.mouse.move(850, 500); await x.pg.mouse.wheel(0, 330); await x.pg.waitForTimeout(700); await x.shot('settings'); console.log('settings', JSON.stringify(await x.pg.getByRole('dialog').first().boundingBox())); await x.done();
};
S.toolbar = async b => { // a request typed in the toolbar, then floating over the screen while Claude works on it
  const x = await open(b, { agentLook: true }); const { pg } = x; await x.make([club.phone()]); await x.esc(); const id = await x.id('Bread club — Phone'); await x.place(id, [595, 140, 250]);
  await x.layers(); await pg.locator('[data-layer-row]').filter({ hasText: 'Bread club — Phone' }).first().click({ position: { x: 90, y: 10 } }); await x.noLayers(); await pg.waitForTimeout(400);
  await pg.keyboard.press('Meta+k'); await pg.waitForTimeout(500); if (!await pg.locator('[data-ask-text]').count()) { await pg.keyboard.press('Control+k'); await pg.waitForTimeout(500); }
  await pg.locator('[data-ask-text]').fill('make the top warmer, and the title bigger'); await pg.waitForTimeout(600); await pg.mouse.move(1100, 760); await x.shot('toolbar-ask'); console.log('ask', JSON.stringify(await pg.locator('[data-ask-field]').first().boundingBox()));
  await pg.keyboard.press('Enter'); await pg.waitForTimeout(900);
  await x.patch(await x.id('Hero'), WARM); await x.patch(await x.id('Headline'), { color: '#96411a', fontSize: 42 });
  await pg.evaluate(([id]) => { const c = new BroadcastChannel('cc:00000000-0000-0000-0000-000000000001'); c.postMessage({ kind: 'm', msg: { type: 'agent', by: 'tural', via: 'Claude', state: 'editing', changed: [id], text: 'Warming up the top' } }); }, [id]);
  await pg.mouse.click(300, 700); await pg.waitForTimeout(1400); await x.away(); await x.shot('toolbar-working'); await x.done();
};
// ---- the Chrome extension: copying a page, then the same page pasted into gitfri ----
S.extension = async b => {
  const fs = require('fs'); let html = '';
  for (const scheme of ['dark', 'light']) {
    const c = await b.newContext({ viewport: { width: 1400, height: 875 }, colorScheme: scheme }), p = await c.newPage();
    await c.addInitScript("Object.defineProperty(Navigator.prototype,'platform',{get:()=>'MacIntel'})");
    await p.goto('http://127.0.0.1:8123/menu.html'); await p.waitForTimeout(1500);
    await p.evaluate(() => { window.chrome = { runtime: { getURL: () => 'http://127.0.0.1:8123/__mark.svg' } }; navigator.clipboard.write = async items => { window.__clip = await (await items[0].getType('text/html')).text(); }; });
    await p.route('**/__mark.svg', r => r.fulfill({ contentType: 'image/svg+xml', body: fs.readFileSync(path.join(APP, 'chrome-extension/icons/mark.svg')) }));
    await p.addScriptTag({ content: fs.readFileSync(path.join(APP, 'chrome-extension/picker.js'), 'utf8') }); await p.waitForTimeout(500);
    const h = await p.locator('h1').first().boundingBox(); await p.mouse.move(h.x + 60, h.y + 30, { steps: 5 }); await p.waitForTimeout(600); await p.screenshot({ path: `${OUT}/pick-${scheme}.png` });
    if (scheme === 'light') { await p.getByText('Whole page').click(); await p.waitForFunction(() => window.__clip, null, { timeout: 60000 }); await p.waitForTimeout(500); await p.screenshot({ path: `${OUT}/copied-light.png` }); html = await p.evaluate(() => window.__clip); }
    await c.close();
  }
  const x = await open(b, { w: 1400, h: 875, dsf: 1 });
  await x.pg.evaluate(html => { const d = new DataTransfer(); d.setData('text/html', html); d.setData('text/plain', 'page'); document.body.dispatchEvent(new ClipboardEvent('paste', { clipboardData: d, bubbles: true, cancelable: true })); }, html);
  await x.pg.waitForTimeout(6000); const top = await x.pg.evaluate(() => window.__ccDesign().get('designs').children[0]); await x.patch(top, { name: 'moonbake · menu' }); await x.place(top, [330, 100, 740]); await x.pg.mouse.click(265, 600); await x.pg.waitForTimeout(400); await x.layers(); await x.pg.locator('[data-layer-row]').first().click({ position: { x: 90, y: 10 } }); await x.pg.waitForTimeout(500); await x.away(); await x.shot('pasted-whole-page'); await x.done();
};
module.exports = { S };
if (require.main === module) (async () => {
  const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(S), b = await L.launch(); let i = 0;
  await Promise.all([0, 1, 2].map(async () => { while (i < want.length) { const n = want[i++]; try { await S[n](b); } catch (e) { console.log(n, 'FAILED', String(e.message).slice(0, 400)); } } }));
  await b.close();
})();
