// Code pages on the canvas load React and friends from esm.sh. This answers those from npm packages in a local folder
// (ESM_DIR, default /tmp/esm: `npm i esbuild react@19.2.0 react-dom@19.2.0 react-native-web @expo/vector-icons`), and
// serves one of the small merrowby apps in tools/shots (merrowby-next, merrowby-expo, merrowby-flutter) as the repo.
const fs = require('fs'), path = require('path');
const DIR = process.env.ESM_DIR || '/tmp/esm', made = new Map();
const H = { 'Access-Control-Allow-Origin': '*' };
async function js(spec) {
  const req = require('module').createRequire(DIR + '/x.js'), es = req('esbuild');
  const names = Object.keys(req(spec)).filter(k => /^[A-Za-z_$][\w$]*$/.test(k) && k !== 'default');
  const entry = `import * as M from ${JSON.stringify(spec)}; const m = M.default && M.default.__esModule ? M.default : (M.default ?? M); ${names.map(n => `export const ${n} = M[${JSON.stringify(n)}] ?? m[${JSON.stringify(n)}];`).join('')} export default (m.default ?? m);`;
  const r = await es.build({ stdin: { contents: entry, resolveDir: DIR }, bundle: true, format: 'esm', write: false, platform: 'browser', define: { 'process.env.NODE_ENV': '"development"' }, mainFields: ['module', 'main'], logLevel: 'error',
    plugins: [{ name: 'one-react', setup(b) { b.onResolve({ filter: /^react(-dom)?$/ }, a => a.path === spec ? null : { path: a.path, namespace: 'ext' }); b.onLoad({ filter: /.*/, namespace: 'ext' }, a => ({ contents: `import * as R from ${JSON.stringify('cc:' + a.path)}; module.exports = R.default ?? R;`, loader: 'js' })); b.onResolve({ filter: /^cc:/ }, a => ({ path: a.path.slice(3), external: true })); } }] });
  return r.outputFiles[0].text;
}
module.exports = (c, app) => Promise.all([
  c.route('https://esm.sh/**', async r => {
    const u = new URL(r.request().url()), m = u.pathname.slice(1).match(/^(@[^/]+\/[^/@]+|[^/@]+)(?:@[^/]+)?(\/.*)?$/), spec = m[1] + (m[2] || '');
    try { if (!made.has(spec)) made.set(spec, js(spec)); await r.fulfill({ status: 200, contentType: 'application/javascript', headers: H, body: await made.get(spec) }); } catch (e) { console.log('esm', spec, String(e.message).slice(0, 160)); await r.fulfill({ status: 404, headers: H, body: '' }); }
  }),
  c.route('https://cdn.jsdelivr.net/npm/@expo/vector-icons*/**', async r => {
    const f = path.join(DIR, 'node_modules/@expo/vector-icons', new URL(r.request().url()).pathname.split(/vector-icons@[^/]+\//)[1]);
    await (fs.existsSync(f) ? r.fulfill({ status: 200, headers: H, body: fs.readFileSync(f) }) : r.fulfill({ status: 404, headers: H, body: '' }));
  }),
  app && c.route('**/api/p/*/file*', async r => {
    const f = path.join(__dirname, '../shots/merrowby-' + app, new URL(r.request().url()).searchParams.get('path') || '');
    await (fs.existsSync(f) ? r.fulfill({ json: { content: fs.readFileSync(f, 'utf8') } }) : r.fulfill({ status: 404, body: '{}' }));
  }),
]);
