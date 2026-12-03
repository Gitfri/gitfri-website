# product shots from the real editor

The product shots in `img/` (`win-*.webp`, `panel-*.webp`) are screenshots of the real gitfri
editor (TuralJ/canvas-code), not drawings. The project in them ("moonbake", a made-up bakery) is
the small site in `demo-site/`. The editor runs in its local test mode, so nothing touches Supabase
or GitHub: `fakes.js` stands in for GitHub and the connector, and Fri's answers are scripted
(`seed.js`, `club.js`).

To take them again after the editor changes:

1. In a canvas-code checkout: `npm ci`, copy `mock-page.tsx` to `app/zmock/page.tsx` (don't commit
   it), and run `npx next dev -p 3005` with no `.env.local`.
2. Serve the demo site: `python3 tools/shots/serve.py tools/shots/demo-site` (port 8123).
3. Monaco loads from jsDelivr; if that's blocked, unpack `monaco-editor@0.55.1` and set `MONACO`
   to its `min/vs` folder.
4. `pip install playwright pillow numpy`, then
   `python3 tools/shots/capture.py split changes claude team friedit frichat design` and
   `python3 tools/shots/capture_fri_panel.py` (screenshots land in `/tmp/shots`; crop
   `fri-narrow.png` to the chat panel as `fri-crop.png`).
5. `python3 tools/shots/frame.py` adds the window corners and shadow and writes the `.webp`s to
   `/tmp/out`; copy them into `img/`.

`tools/mockups/` is the older hand-drawn version, kept for the decorative pieces.
