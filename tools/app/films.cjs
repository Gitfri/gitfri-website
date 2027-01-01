// node tools/app/films.cjs [name…]: the films on the home cards and in the player over them, recorded from the site's own demos.
// Serve the site on :8600 first (with clean addresses). Writes app/th/big/<name>.mp4 (2560×1440, for the player) and app/th/<name>.mp4
// (1280×720, for the card; its .webp poster is a frame of it). One at a time, or frames go missing. FILMS=/tmp/films writes them somewhere else. STILL=1 only takes a picture of each scene.
const fs = require('fs'), path = require('path'), { spawnSync } = require('child_process');
const { chromium } = require(process.env.PLAYWRIGHT || '/opt/node22/lib/node_modules/playwright');
// the page's clock runs K times slower while it is filmed and the film is sped up again: see tools/films-real/README.md
const { SLOW: K, CLOCK } = require('../films-real/lib');
const OUT = process.env.FILMS || path.join(__dirname, '../../app/th'), W = 1280, H = 720, S = +process.env.S || 2, SITE = process.env.SITE || 'http://localhost:8600';
// name: [address, seconds (when nobody acts), what the hand does]
const A = {
  hero: ['merrowby', 0, async h => { await h.w(900); await h.tap('[data-say], .chips button, .zstage button:has-text("Make it feel like morning")'); await h.w(1200); await h.tap('.zstage [aria-label*="Send" i], .zstage button[type=submit]'); await h.w(7500); }],
  crew: ['agents', 12], takes: ['takes', 0, async h => { await h.w(6800); await h.tap('.zstage .tkc:nth-of-type(3) button, .zstage button:has-text("Keep this one") >> nth=1'); await h.w(2600); }],
  line: ['line-up', 10.5], board: ['board', 13], studio: ['studio', 12], draw: ['draw', 24],
  move: ['motion', 0, async h => { await h.w(3200); await h.tap('.zstage button:text-is("Pop")'); await h.w(3600); await h.tap('.zstage button:text-is("Letter by letter")'); await h.w(4500); }],
  fit: ['every-screen', 0, async h => { await h.w(900); const g = await h.box('#rgrip'); const y = g.y + g.height / 2, x = g.x + g.width / 2; await h.to(x, y); await h.p.mouse.down(); await h.to(x - 300, y, 60); await h.w(900); await h.to(x - 560, y, 50); await h.w(1400); await h.to(x, y, 80); await h.p.mouse.up(); await h.w(900); }],
  present: ['presenting', 0, async h => { await h.w(1500); for (const n of ['Night', 'Forest', 'Plum', 'Signal']) { await h.tap(`.zstage button:has-text("${n}")`); await h.w(1900); } }],
  light: ['light', 9], connect: ['agents', 14, null, () => { const z = document.querySelector('#zstage'); z.replaceChildren(document.querySelector('#wire')); z.style.setProperty('padding', '0 72px', 'important'); dispatchEvent(new Event('resize')); }],
  // three of the how it works lessons: the drawing at the top of that page, a step or two at a time
  'l-repo': ['how-it-works', 0, async h => { await h.w(900); await h.tap('.x0 .hwb'); await h.p.evaluate(() => document.querySelector('.hwp').style.opacity = 1); await h.w(300); await h.to(1180, 690); await h.w(2600); }, () => { const s = document.createElement('style'); s.textContent = '.hwst .hwp{animation:none!important;opacity:0;transition:opacity .7s!important}'; document.head.append(s); step(0); }],
  'l-edit': ['how-it-works', 0, async h => { await h.w(4600); await h.p.evaluate(() => step(2)); await h.w(4200); await h.p.evaluate(() => step(3)); await h.w(4000); }, () => step(1)],
  'l-live': ['how-it-works', 0, async h => { await h.w(2400); await h.p.evaluate(() => step(4)); await h.w(1500); await h.tap('#hwgo'); await h.w(3600); }, () => step(3)],
};
const CSS = `#hwst{position:fixed!important;inset:0!important;z-index:9000;width:100vw!important;height:100vh!important;max-height:none!important;aspect-ratio:auto!important;border:0!important;border-radius:0!important;background:#212121!important}.zstrip,.zl,.zr,.zdock,.zbar{display:none!important}.z{grid-template-rows:minmax(0,1fr)!important}.z,.zbody,.zed,.zmid{background:#212121!important}.zbody,.zed{display:block!important;height:100vh!important;background:#212121!important}.zmid{display:block!important;height:100vh!important;padding:0!important}.zstage{position:fixed!important;inset:0!important;height:auto!important;display:grid!important;padding:0!important;border:0!important;box-shadow:none!important;border-radius:0!important;background:none!important;overflow:visible!important}.again{display:none!important}body{background:#212121!important}.zstage .wire{width:100%}.zed::before,.zed::after{display:none!important}.z{background:#212121!important}
#cur{position:fixed;z-index:99999;left:0;top:0;width:22px;height:22px;pointer-events:none}`;
(async () => {
  const want = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(A); fs.mkdirSync(OUT + '/big', { recursive: true });
  const b = await chromium.launch({ args: [`--force-device-scale-factor=${S}`, '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const one = async n => {
    const [at, sec, act, prep] = A[n], c = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: S }), p = await c.newPage(); p.setDefaultTimeout(8000); const w0 = p.waitForTimeout.bind(p); p.waitForTimeout = ms => w0(ms * K);
    await c.addInitScript({ content: CLOCK }); const an = await c.newCDPSession(p); await an.send('Animation.enable'); await an.send('Animation.setPlaybackRate', { playbackRate: 1 / K });
    await p.addInitScript(css => addEventListener('DOMContentLoaded', () => { const s = document.createElement('style'); s.textContent = css; document.head.append(s); window.step = n => document.querySelector(`[data-h="${n}"]`).click(); const k = document.createElement('div'); k.id = 'cur'; k.innerHTML = '<svg viewBox="0 0 24 24" width="22"><path d="M5 2l14 11-6.5 1L9 21z" fill="#111" stroke="#fff" stroke-width="1.6"/></svg>'; k.style.transform = 'translate(-99px,0)'; document.body.append(k); addEventListener('mousemove', e => { if (e.clientX + e.clientY > 4) k.style.transform = `translate(${e.clientX - 4}px,${e.clientY - 2}px)`; }, true); }), CSS);
    await p.goto(`${SITE}/?film#${at}`); await p.waitForTimeout(1500); if (prep) { await p.evaluate(prep); await p.waitForTimeout(1200); }
    if (process.env.STILL) { await p.screenshot({ path: `${OUT}/${n}.png` }); return c.close(); }
    let X = W * .7, Y = H + 20; const h = { p, w: ms => p.waitForTimeout(ms), box: s => p.locator(s).first().boundingBox(), to: async (x, y, k = 26) => { const [a, d] = [X, Y]; for (let i = 1; i <= k; i++) { const t = i / k, e = t * t * (3 - 2 * t); await p.mouse.move(a + (x - a) * e, d + (y - d) * e); await p.waitForTimeout(14); } X = x; Y = y; }, tap: async s => { const q = await h.box(s); await h.to(q.x + q.width / 2, q.y + q.height / 2); await p.waitForTimeout(160); await p.mouse.down(); await p.mouse.up(); } };
    const dir = `/tmp/film-${n}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir); const fr = []; let k = 0; const cdp = await c.newCDPSession(p);
    cdp.on('Page.screencastFrame', f => { const file = `${dir}/${String(k++).padStart(5, '0')}.jpg`; fs.writeFileSync(file, Buffer.from(f.data, 'base64')); fr.push([file, f.metadata.timestamp]); cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {}); });
    // from the start: the demo is taken away and put back, so it begins again while the camera runs
    await p.goto('about:blank'); await p.goto(`${SITE}/?film#${at}`); await p.waitForTimeout(450); if (prep) { await p.evaluate(prep); await p.waitForTimeout(300); } await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 93, maxWidth: W * S, maxHeight: H * S, everyNthFrame: 1 });
    if (act) await act(h); else await p.waitForTimeout(sec * 1000); const end = Date.now() / 1000; await cdp.send('Page.stopScreencast'); await c.close();
    fs.writeFileSync(dir + '/l.txt', fr.map(([f, t], i) => `file '${f}'\nduration ${Math.max(.001, ((i + 1 < fr.length ? fr[i + 1][1] : end) - t) / K).toFixed(3)}`).join('\n') + `\nfile '${fr.at(-1)[0]}'\n`);
    const enc = (o, w, crf) => spawnSync('ffmpeg', ['-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', dir + '/l.txt', '-vf', `fps=30,scale=${w}:${w * 9 / 16}:flags=lanczos,format=yuv420p`, '-c:v', 'libx264', '-crf', crf, '-preset', 'slow', '-movflags', '+faststart', o]);
    const big = `${OUT}/big/${n}.mp4`; enc(big, 2560, n === 'light' ? '31' : '23'); if (!n.startsWith('l-')) enc(`${OUT}/${n}.mp4`, 1280, n === 'light' ? '31' : '25'); console.log(n, fr.length, 'frames', Math.round(fs.statSync(big).size / 1024) + 'KB');
  };
  let i = 0; await Promise.all([0].map(async () => { while (i < want.length) { const n = want[i++]; await one(n).catch(e => console.log(n, 'FAILED', e.message.slice(0, 300))); } })); await b.close();
})();
