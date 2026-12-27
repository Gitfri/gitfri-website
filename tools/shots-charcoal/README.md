# the site's product pictures, in charcoal

Every picture in `img/look/` is a screenshot of the real gitfri editor in Settings → Appearance → Charcoal, taken in its
local test mode. Nothing touches Supabase or GitHub.

1. Set up the editor and the demo site as in `tools/shots/README.md`, but copy `mock-page.tsx` to
   `app/test/mock/page.tsx` and start with `GITFRI_TEST_PAGES=1 npx next dev -p 3005`. Don't commit either change to the app.
2. `node tools/shots-charcoal/stills.js` takes every scene (or name some: `stills.js hero takes board`) into `/tmp/stills`.
3. `python3 tools/shots-charcoal/webp.py` crops and converts them into `img/look/`.

The home page's hero, `agents-at-work` and the takes and ask box scenes use the floating look and the agent look, which people
turn on in Settings → Appearance. `hero` prints where the page's parts sit; those numbers are the boxes in the hero story in `index.html`.

`img/look/globe.svg` is the still globe behind pictures. The moving one is drawn by `look.js`.
