// node learn.js <slug>   (THEME=dark for the dark version, SHOT=1 for stills instead of a recording)
// Records one Learn guide from the real editor: a title card, then the guide's steps as captions.
const fs = require('fs'), path = require('path');
const LC = require('./learn-common'), L = require('./lib');
const slug = process.argv[2];
const A = require('./articles.json').find(a => a.slug === slug);
const G = require('./guides/' + slug);
(async () => {
  const S = await LC.setup(slug, G.captions || A.steps.map(s => ({ title: s.title, body: s.body })));
  const { pg, b } = S;
  if (G.before) await G.before(S);
  if (G.prep) await G.prep(S); else await LC.emptyPage(S, G.page || 'Ideas');
  await L.glide(pg, 720, 460, 2);
  await S.title('Learn gitfri', A.title, A.blurb);
  const rec = await S.start(); S.t0 = Date.now();
  await pg.waitForTimeout(2800); await S.snap();
  await S.title(); await pg.waitForTimeout(700);
  await G.run(S);
  await S.step(0); await pg.waitForTimeout(600);
  const length = (Date.now() - S.t0) / 1000;
  if (rec) await rec.stop();
  if (!S.SHOT) fs.writeFileSync(`/tmp/out/${S.name}.json`, JSON.stringify({ slug, title: A.title, theme: process.env.THEME === 'dark' ? 'dark' : 'light', length: +length.toFixed(1), titleCard: [0, 3.5], steps: S.times }, null, 1));
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
