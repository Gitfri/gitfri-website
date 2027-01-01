const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const { chromium } = require(process.env.PW || '/opt/node22/lib/node_modules/playwright');
const TOOLS = '' + require("path").join(__dirname, "../shots") + '';
const DEMO = path.join(TOOLS, process.env.SITE || 'merrowby-site');
const MONACO = '/tmp/monaco/package/min/vs';
const CURSOR = `if (window.top === window) document.addEventListener('DOMContentLoaded', () => {
  const c = document.createElement('div'); c.id = '__cur';
  c.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26"><path d="M5 3 L5 21 L9.6 16.9 L12.6 23.4 L15.6 22 L12.7 15.6 L19 15.4 Z" fill="#111" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
  c.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483647;pointer-events:none;transform:translate(-5px,-3px);transition:none;filter:drop-shadow(0 1px 2px rgba(0,0,0,.3))';
  const ring = document.createElement('div'); ring.style.cssText = 'position:fixed;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(0,110,255,.25);z-index:2147483646;pointer-events:none;opacity:0;transform:scale(.4);transition:opacity .35s, transform .35s';
  document.body.append(ring, c);
  window.__cur = (x, y) => { c.style.left = x + 'px'; c.style.top = y + 'px'; };
  window.__press = (x, y) => { ring.style.transition = 'none'; ring.style.left = x + 'px'; ring.style.top = y + 'px'; ring.style.opacity = 1; ring.style.transform = 'scale(.4)'; requestAnimationFrame(() => { ring.style.transition = 'opacity .45s, transform .45s'; ring.style.opacity = 0; ring.style.transform = 'scale(1.3)'; }); };
  window.__cur(-50, -50);
});`;
// 2 = every pixel a Retina screen has (2880×1620); DSF=1.3333 is the old 1920×1080
const DSF = +process.env.DSF || 2;
// drawing that many pixels is slow without a graphics card, so the page's clock runs SLOW times slower while it is filmed
// (timers, animations and the waits in the scripts alike) and the film is sped up again: every move stays smooth
const SLOW = +process.env.SLOW || 2.5;
const CLOCK = `(() => { const K = ${SLOW}, D = Date, d0 = D.now(), pn = performance.now.bind(performance), p0 = pn(), st = setTimeout, si = setInterval, ra = requestAnimationFrame;
  const now = () => d0 + (D.now() - d0) / K; performance.now = () => p0 + (pn() - p0) / K;
  window.Date = new Proxy(D, { construct: (t, a) => a.length ? new t(...a) : new t(now()), get: (t, k) => k === 'now' ? () => Math.floor(now()) : typeof t[k] === 'function' ? t[k].bind(t) : t[k] });
  window.setTimeout = (f, ms, ...a) => st(f, (ms || 0) * K, ...a); window.setInterval = (f, ms, ...a) => si(f, (ms || 0) * K, ...a);
  window.requestAnimationFrame = f => ra(() => f(performance.now())); })();`;
const pos = new WeakMap();
const sleep = ms => new Promise(r => setTimeout(r, ms * SLOW));
const MIME = { '.js': 'application/javascript', '.css': 'text/css', '.ttf': 'font/ttf', '.json': 'application/json' };
async function launch(more = []) { return chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', /* without this the screencast comes out at 1× and is only blown up */ `--force-device-scale-factor=${DSF}`, /* sandboxed page frames in the page's own process, or they draw at the wrong scale */ '--disable-features=IsolateSandboxedIframes', '--disable-site-isolation-trials', '--enable-unsafe-swiftshader', '--use-angle=swiftshader', ...more] }); }
async function ctx(b, { w = 1440, h = 810, theme = process.env.THEME || 'light', dsf = DSF, extra = '' } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36' });
  // every page of this context waits and animates on the slowed clock too, whoever opens it
  const open = c.newPage.bind(c);
  c.newPage = async () => {
    const pg = await open(), wait0 = pg.waitForTimeout.bind(pg); pg.waitForTimeout = ms => wait0(ms * SLOW);
    if (SLOW !== 1) { const an = await c.newCDPSession(pg); await an.send('Animation.enable'); await an.send('Animation.setPlaybackRate', { playbackRate: 1 / SLOW }); }
    return pg;
  };
  if (SLOW !== 1) await c.addInitScript({ content: CLOCK });
  await c.addInitScript(`try{localStorage.setItem('cc.theme','${theme}');localStorage.setItem('cc.tips.v1','1');localStorage.setItem('cc.tips.v2','1');localStorage.setItem('cc.helper','off');${process.env.GREY ? `localStorage.setItem('cc.look','quiet');localStorage.setItem('cc.grey','${process.env.GREY}');` : ''}${process.env.FLOATING === '0' ? '' : `localStorage.setItem('cc.floating','1');localStorage.setItem('cc.agentLook','1');`}}catch(e){}` + extra);
  await c.addInitScript("Object.defineProperty(Navigator.prototype,'platform',{get:()=>'MacIntel'})");
  await c.addInitScript({ content: fs.readFileSync(path.join(TOOLS, 'fakes.js'), 'utf8') });
  await c.addInitScript({ content: fs.readFileSync(path.join(TOOLS, 'club.js'), 'utf8') });
  if (!process.env.SITE) await c.addInitScript({ content: fs.readFileSync(path.join(__dirname, 'fakes-merrowby.js'), 'utf8') });
  await c.addInitScript(`window.__ccSaveChanges = async () => ({ ok: true, data: { sha: 'def' + Date.now() } });`);
  await c.addInitScript({ content: CURSOR });
  await c.route('**/api/p/*/file*', async r => {
    const q = new URL(r.request().url()).searchParams.get('path'); const p = [path.join(DEMO, 'app', q), path.join(DEMO, 'club', q), path.join(DEMO, q)].find(f => fs.existsSync(f)) || path.join(DEMO, q);
    if (fs.existsSync(p)) await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ content: fs.readFileSync(p, 'utf8') }) });
    else await r.fulfill({ status: 404, body: '{}' });
  });
  await c.route('https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs/**', async r => {
    const rel = new URL(r.request().url()).pathname.split('/min/vs/')[1]; const p = path.join(MONACO, rel);
    if (fs.existsSync(p)) await r.fulfill({ status: 200, body: fs.readFileSync(p), contentType: MIME[path.extname(p)] || 'application/javascript', headers: { 'Access-Control-Allow-Origin': '*' } });
    else await r.fulfill({ status: 404, body: '' });
  });
  return c;
}
async function page(c, { me = 'tural', wait = 7000, query = '' } = {}) {
  const pg = await c.newPage();
  pg.on('console', m => m.type() === 'error' && !m.text().includes('500') && console.log('console:', m.text().slice(0, 160)));
  pg.on('pageerror', e => console.log('pageerror:', String(e).slice(0, 200)));
  await pg.goto(`${process.env.EDITOR || 'http://localhost:3005/zmock'}?me=${me}${query}`, { timeout: 180000 });
  await pg.waitForTimeout(wait);
  return pg;
}
const FIT = 'window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit1", key: "!", shiftKey: true }))';
const ZSEL = 'window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit2", key: "@", shiftKey: true }))';
// Layers off, if it's open (in the floating look it opens only when asked).
const HIDE_LAYERS = 'document.querySelector("[data-layers-panel]") && window.dispatchEvent(new KeyboardEvent("keydown", { code: "Digit1", key: "¡", altKey: true }))';
async function showLayers(pg) { const l = pg.locator('[data-show-layers]').first(); if (!await pg.locator('[data-layers-panel]').count() && await l.count()) { await clickLoc(pg, l, 25); await pg.waitForTimeout(500); } }
async function newPage(pg, name = 'Ideas') {
  await showLayers(pg);
  await clickLoc(pg, pg.locator('[data-add-page]').first(), 30); await pg.waitForTimeout(600);
  if (!await pg.locator('[data-page-name-input]').count()) { await pg.locator('[data-page-row]').last().dblclick(); await pg.waitForTimeout(300); }
  if (await pg.locator('[data-page-name-input]').count()) { await pg.keyboard.press('Control+a'); await typeSlow(pg, name, 60); await pg.keyboard.press('Enter'); }
  await pg.waitForTimeout(500);
}
// Screencast recorder: real time.
async function recorder(pg, name, outDir) {
  const cdp = await pg.context().newCDPSession(pg);
  const frames = []; const dir = `/tmp/rec-${name}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
  let n = 0, last = null;
  cdp.on('Page.screencastFrame', async f => {
    const file = path.join(dir, `f${String(n++).padStart(5, '0')}.jpg`);
    fs.writeFileSync(file, Buffer.from(f.data, 'base64'));
    const t = Date.now(); frames.push({ file, t });
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
  });
  const vp = pg.viewportSize();
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 95, maxWidth: Math.round(vp.width * DSF), maxHeight: Math.round(vp.height * DSF), everyNthFrame: 1 });
  const t0 = Date.now();
  return {
    async stop() {
      await sleep(300); const end = Date.now();
      await cdp.send('Page.stopScreencast');
      const list = frames.filter(f => f.t >= t0);
      let txt = '';
      for (let i = 0; i < list.length; i++) { const d = ((i + 1 < list.length ? list[i + 1].t : end) - list[i].t) / 1000 / SLOW; txt += `file '${list[i].file}'\nduration ${Math.max(d, 0.001).toFixed(3)}\n`; }
      txt += `file '${list[list.length - 1].file}'\n`;
      fs.writeFileSync(path.join(dir, 'list.txt'), txt);
      const mp4 = path.join(outDir, `${name}.mp4`);
      const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'list.txt'), '-vf', 'fps=30,format=yuv420p', '-c:v', 'libx264', '-crf', process.env.CRF || '23', '-preset', 'slow', '-movflags', '+faststart', mp4]);
      if (r.status) console.log(String(r.stderr));
      const dur = (end - t0) / 1000 / SLOW;
      spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(Math.max(0, dur - 0.6)), '-i', mp4, '-frames:v', '1', '-q:v', '3', path.join(outDir, `${name}.jpg`)]);
      console.log(name, list.length, 'frames', dur.toFixed(1) + 's');
    }
  };
}
// smooth mouse
async function glide(pg, x, y, steps = 25) {
  const p = pos.get(pg) || { x: 700, y: 500 };
  for (let i = 1; i <= steps; i++) { const t = i / steps, e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const cx = p.x + (x - p.x) * e, cy = p.y + (y - p.y) * e; await pg.mouse.move(cx, cy); await pg.evaluate(([a, b]) => window.__cur && window.__cur(a, b), [cx, cy]); await pg.waitForTimeout(14); }
  pos.set(pg, { x, y });
}
async function press(pg, x, y) { await pg.evaluate(([a, b]) => window.__press && window.__press(a, b), [x, y]); }
async function click(pg, x, y, steps = 30, opts) { await glide(pg, x, y, steps); await pg.waitForTimeout(120); await press(pg, x, y); await pg.mouse.click(x, y, opts); }
async function clickLoc(pg, loc, steps = 30) { const bb = await loc.boundingBox(); await click(pg, bb.x + bb.width / 2, bb.y + bb.height / 2, steps); }
async function typeSlow(pg, text, delay = 45) { for (const ch of text) { await pg.keyboard.insertText(ch); await pg.waitForTimeout(delay); } }
// Put a layer at x, y with this width (the floating look has panels over the canvas's sides).
async function place(pg, id, x, y, w) {
  const box = () => pg.locator(`[data-design-id="${id}"]`).first().boundingBox(); await pg.mouse.move(600, 400);
  for (let i = 0; i < 70; i++) { const r = w / (await box()).width; if (Math.abs(r - 1) < .004) break; await pg.keyboard.down('Control'); await pg.mouse.wheel(0, Math.max(-30, Math.min(30, -Math.log(r) * 100))); await pg.keyboard.up('Control'); await pg.waitForTimeout(40); }
  for (let i = 0; i < 4; i++) { const q = await box(); await pg.mouse.wheel(q.x - x, q.y - y); await pg.waitForTimeout(150); }
  await pg.mouse.move(720, 804); await pg.waitForTimeout(500);
}
// Everything in view, clear of the Design panel on the right.
async function fitLeft(pg) {
  await pg.evaluate(FIT); await pg.waitForTimeout(1000); await pg.mouse.move(76, 400); await pg.keyboard.down('Control');
  for (let i = 0; i < 8; i++) { await pg.mouse.wheel(0, 3.4); await pg.waitForTimeout(30); }
  await pg.keyboard.up('Control'); await pg.waitForTimeout(200);
}
module.exports = { SLOW, DSF, CLOCK, place, fitLeft, launch, ctx, page, sleep, FIT, ZSEL, HIDE_LAYERS, showLayers, newPage, recorder, glide, typeSlow, press, click, clickLoc };
