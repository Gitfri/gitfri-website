# product shots from the real editor

The product shots in `img/` (`win-*.webp`, `panel-*.webp`) are screenshots of the real gitfri
editor (Gitfri/canvas-code, moved from TuralJ on Dec 5), not drawings. The project in the newer pictures
and films is merrowby, a made-up team planner: its site is `merrowby-site/`, its designs are `merrowby-canvas.js` and `merrowby-pages.js`, and
`merrowby-next/`, `merrowby-expo/` and `merrowby-flutter/` are small apps. The older shots in `img/` show a bakery, `demo-site/`. The editor runs in its local test mode, so nothing touches Supabase
or GitHub: `fakes.js` stands in for GitHub and the connector, and the bread club
layers (`club.js`) are laid out through a small test hook, the way Claude's edit_design would.

To take them again after the editor changes:

1. In a canvas-code checkout: `npm ci`, copy `mock-page.tsx` to `app/zmock/page.tsx`, apply
   `git apply ../gitfri-website/tools/films-real/hook.patch` (adds `window.__ccOps` in local mode; don't commit either), and run `npx next dev -p 3005` with no `.env.local`.
2. Serve the demo site: `python3 tools/shots/serve.py tools/shots/merrowby-site` (port 8123; `demo-site` for the older scripts).
3. Monaco loads from jsDelivr; if that's blocked, unpack `monaco-editor@0.55.1` and set `MONACO`
   to its `min/vs` folder.
4. `pip install playwright pillow numpy`, then
   `python3 tools/shots/capture.py split changes claude team ask asklight design` (screenshots land
   in `/tmp/shots`).
5. `python3 tools/shots/frame.py` adds the window corners and shadow and writes the `.webp`s to
   `/tmp/out`; copy them into `img/`.

`tools/mockups/` is the older hand-drawn version, kept for the decorative pieces.
