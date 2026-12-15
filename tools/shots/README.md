# product shots from the real editor

The product shots in `img/` (`win-*.webp`, `panel-*.webp`) are screenshots of the real gitfri
editor (Gitfri/canvas-code, moved from TuralJ on Dec 5), not drawings. The project in them ("moonbake", a made-up bakery) is
the small site in `demo-site/`. The editor runs in its local test mode, so nothing touches Supabase
or GitHub: `fakes.js` stands in for GitHub and the connector, and the bread club
layers (`club.js`) are laid out through a small test hook, the way Claude's edit_design would.

To take them again after the editor changes:

1. In a canvas-code checkout: `npm ci`, copy `mock-page.tsx` to `app/zmock/page.tsx`, apply
   `git apply screenshot-hook.patch` (adds `window.__ccOps` in local mode; don't commit either), and run `npx next dev -p 3005` with no `.env.local`.
2. Serve the demo site: `python3 tools/shots/serve.py tools/shots/demo-site` (port 8123).
3. Monaco loads from jsDelivr; if that's blocked, unpack `monaco-editor@0.55.1` and set `MONACO`
   to its `min/vs` folder.
4. `pip install playwright pillow numpy`, then
   `python3 tools/shots/capture.py split changes claude team ask asklight design` (screenshots land
   in `/tmp/shots`).
5. `python3 tools/shots/frame.py` adds the window corners and shadow and writes the `.webp`s to
   `/tmp/out`; copy them into `img/`.

The dark shots on the home page's "a closer look" chapters (`img/feat-*.webp`) come from
`capture-dark.py` (same setup, `MONACO` set, scenes `split changes claude design device team`,
written to `/tmp/shots2`), resized to 1760 wide with no frame; the page draws the corners.

`tools/mockups/` is the older hand-drawn version, kept for the decorative pieces.
