// Records tools/films/film.html into /video/<name>.mp4 (+ a poster .jpg).
// Usage (from the repo root, with a static server on :8765 and Playwright installed):
//   python3 -m http.server 8765 &
//   node tools/films/record.js hero effects terminal agents design
// The film plays SLOW times slower while Chrome sends every painted frame (CDP screencast);
// ffmpeg then lays the frames out on their real timestamps / SLOW, so the video plays at normal speed, smooth.
const { chromium } = require(process.env.PW || 'playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const SLOW = +process.env.SLOW || 3, OUT = path.resolve(__dirname, '../../video');

async function record(name) {
  const tmp = fs.mkdtempSync('/tmp/film-'); fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ executablePath: process.env.CHROME || undefined, args: ['--use-gl=swiftshader', '--ignore-gpu-blocklist', '--force-color-profile=srgb'] });
  const page = await (await b.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 })).newPage();
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: 1 / SLOW });
  const frames = []; let t0 = null, w0 = 0, on = false;
  cdp.on('Page.screencastFrame', async f => {
    cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    if (!on) return;
    const t = f.metadata.timestamp; if (t0 === null) { t0 = t; w0 = Date.now() / 1000; }
    const file = path.join(tmp, String(frames.length).padStart(6, '0') + '.jpg');
    fs.writeFileSync(file, Buffer.from(f.data, 'base64')); frames.push([file, t - t0]);
  });
  await page.goto(`http://localhost:8765/tools/films/film.html?s=${name}&slow=${SLOW}`);
  await page.waitForFunction(() => window.__started);
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 94, maxWidth: 1920, maxHeight: 1080, everyNthFrame: 1 }); on = true;
  const tick = setInterval(async () => { try { console.error(name, frames.length, await page.evaluate(() => document.querySelector('.film-cap').textContent.slice(0, 40))); } catch (e) {} }, 15000);
  await page.waitForFunction(() => window.__done, null, { timeout: 0, polling: 200 }); clearInterval(tick);
  const end = Date.now() / 1000 - w0; await page.waitForTimeout(300); on = false; await cdp.send('Page.stopScreencast'); await b.close();
  // concat list with each frame held until the next one, in film time
  const lines = ['ffconcat version 1.0'];
  frames.forEach(([f, t], i) => { const next = i + 1 < frames.length ? frames[i + 1][1] : Math.max(end, t + .1 * SLOW);
    lines.push(`file '${f}'`, `duration ${((next - t) / SLOW).toFixed(4)}`); });
  lines.push(`file '${frames[frames.length - 1][0]}'`);
  fs.writeFileSync(path.join(tmp, 'list.txt'), lines.join('\n'));
  const mp4 = path.join(OUT, name + '.mp4');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt'),
    '-vf', 'fps=30,scale=1920:1080:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', process.env.CRF || '24',
    '-profile:v', 'high', '-movflags', '+faststart', '-an', mp4]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-sseof', '-0.5', '-i', mp4, '-frames:v', '1', '-vf', 'scale=1280:-2', '-q:v', '4', path.join(OUT, name + '.jpg')]);
  const secs = end / SLOW;
  console.log(`${name}: ${frames.length} frames, ${secs.toFixed(1)} s, ${(frames.length / secs).toFixed(1)} fps captured, ${(fs.statSync(mp4).size / 1e6).toFixed(2)} MB`);
  fs.rmSync(tmp, { recursive: true, force: true });
}
(async () => { for (const n of process.argv.slice(2)) await record(n); })();
