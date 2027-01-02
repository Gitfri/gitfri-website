// the connect film (video/l-connect.mp4): the live drawing on /#connect, filmed frame by frame on a clock we move ourselves.
// serve the folder (PORT, default 8000), then: node tools/films/connect.cjs [out folder] [only these seconds, for a look]
const { chromium } = require('playwright'); const { execFileSync } = require('child_process'); const fs = require('fs');
const OUT = process.argv[2] || '/tmp/connect-film', ONLY = process.argv[3]?.split(',').map(Number), FPS = 30, LEN = 14.4;
const W = 1120, H = 630, DSF = 16 / 7; /* 2560x1440, and a dot tile is 16 whole pixels */
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: DSF });
  await p.clock.install({ time: 0 }); await p.goto(`http://localhost:${process.env.PORT || 8000}/#connect`, { waitUntil: 'commit' }); await p.clock.pauseAt(2500); await p.waitForLoadState(); await p.waitForSelector('.znwi .wl button'); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => { let n = document.querySelector('.znwi'); for (let a = n.parentElement; a; a = a.parentElement) a.style.cssText += ';container-type:normal;transform:none;contain:none;overflow:visible;filter:none;animation:none;will-change:auto;z-index:auto;scale:none;translate:none';
    const s = document.createElement('style'); s.textContent = '.znwi{position:fixed!important;inset:0!important;z-index:2147483000!important;margin:0!important;border-radius:0!important;padding:0 28px!important;display:grid!important;align-content:center!important;max-width:none!important;width:auto!important}.znwi .wire{grid-template-columns:250px minmax(0,1fr) 250px!important;gap:0!important}.znwi .wc{width:190px!important;justify-self:center}body>*:not(:has(.znwi)){visibility:hidden}'; document.head.append(s); dispatchEvent(new Event('resize')); });
  const picked = () => p.evaluate(() => document.querySelector('.znwi .wl .on')?.dataset.ag);
  const liveOnMore = () => p.evaluate(() => !!document.querySelector('.znwi .wl .on[data-ag=more]') && !!document.querySelector('.znwi .wr .lit'));
  for (let i = 0; i < 2400 && !await liveOnMore(); i++) await p.clock.runFor(50); /* every third one goes live: after this one comes Claude Code, Codex, then Claude goes live */
  for (let i = 0; i < 2400 && await picked() !== 'codex'; i++) await p.clock.runFor(1000 / FPS); /* start as Codex is picked */
  for (let f = 0, n = Math.round(LEN * FPS); f < n; f++) {
    await p.evaluate((d) => document.querySelector('.znwi').getAnimations({ subtree: true }).forEach((a) => { if (a.playState !== 'paused') { a.pause(); a.currentTime = 0; } const e = a.effect.getComputedTiming().endTime; if ((a.currentTime += d) >= e) a.finish(); }), 1000 / FPS);
    if (!ONLY || ONLY.some((s) => Math.round(s * FPS) === f)) await p.screenshot({ path: `${OUT}/${String(f).padStart(4, '0')}.png` });
    await p.clock.runFor(1000 / FPS);
  }
  await b.close();
  if (!ONLY) { execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', `${OUT}/%04d.png`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', `${OUT}/l-connect.mp4`]); execFileSync('ffmpeg', ['-y', '-v', 'error', '-ss', '5', '-i', `${OUT}/l-connect.mp4`, '-frames:v', '1', '-q:v', '3', `${OUT}/l-connect.jpg`]); }
})();
