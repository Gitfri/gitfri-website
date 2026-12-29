# the site's product pictures, in charcoal

Every picture in `img/look/` is a screenshot of the real gitfri editor in Settings → Appearance → Charcoal, taken in its
local test mode. Nothing touches Supabase or GitHub.

1. Set up the editor and the demo site as in `tools/shots/README.md`, but copy `mock-page.tsx` to
   `app/test/mock/page.tsx` (its import becomes `../../p/[slug]/editor/Editor`) and start with `GITFRI_TEST_PAGES=1 npx next dev -p 3005`. Don't commit either change to the app.
2. `node tools/shots-charcoal/stills.js` takes every scene (or name some: `stills.js hero takes board`) into `/tmp/stills`.
3. `python3 tools/shots-charcoal/webp.py` crops and converts them into `img/look/`.

The scenes show the floating look (Settings → Appearance → Floating look): bars over the canvas, tools down the left, the
ask box at the bottom, panels on demand. `open(b, { floating: false })` gives the docked layout. Split, Code and the Board
look the same in both. `hero` prints where the page's parts sit; those numbers are the boxes in the hero story in `index.html`.

`node tools/shots-charcoal/repo.js`, then `webp.py`, takes the three steps in "already have a site?" on the home page
(`repo-*.webp`): the New menu, the window that opens a GitHub repo, and its pages on the canvas.

`python3 tools/shots-charcoal/textures.py` makes the charcoal panels behind pictures (`img/look/tex-*.webp`) and the keycaps on
the home page (`img/look/keys/`) from the older coloured ones in `img/next/`.

`node tools/shots-charcoal/more.js` (same set-up) takes the pictures used away from the site: `mac-*` for the App Store
(2880×1800, with the Mac app's own tab bar from `desktop/tabs.html`), `settings` and `toolbar` for the news email, and
`extension` for the Chrome extension's screenshots. `python3 tools/shots-charcoal/email.py <folder>` crops the email's pictures.
The Product Hunt and LinkedIn pictures are made from these in `tools/og/`.
