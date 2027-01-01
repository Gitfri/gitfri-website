# the site's product pictures, in charcoal

Every picture in `img/look/` is a screenshot of the real gitfri editor in Settings → Appearance → Charcoal, taken in its
local test mode. Nothing touches Supabase or GitHub. The project in them is merrowby, a made-up team planner.

1. Set up the editor and the demo site as in `tools/shots/README.md`, with `GITFRI_TEST_PAGES=1 npx next dev -p 3005`, and also
   copy `tools/shots/mock-more/share.tsx` and `team.tsx` to `app/zmock/share/page.tsx` and `app/zmock/team/page.tsx`. Don't commit any of it to the app.
2. `node tools/shots-charcoal/stills.js` takes every scene (or name some: `stills.js hero takes board`) into `/tmp/stills`.
3. `python3 tools/shots-charcoal/webp.py` crops and converts them into `img/look/`.

The scenes show the floating look (Settings → Appearance → Floating look): bars over the canvas, tools down the left, the
ask box at the bottom, panels on demand. `open(b, { floating: false })` gives the docked layout. Split, Code and the Board
look the same in both. 

The short clips on `/features` and under the steps of the help guides (`video/f/<name>.mp4`, with a `.webp` poster) come from `clips.js`, one scene a clip: `node clips.js undo taste` records only those two, `CLIPS=/tmp/clips` writes them somewhere else first, `AT_ONCE=2` records two side by side. It needs the same local editor as the stills, with `tools/films-real/hook.patch` applied. To add one, write a scene, then name it in a `data-clip` button in `features.html`, or as `f/<name>` in `tools/help/extras.json`.

The two smaller stills left in `img/look/f/` (html and expo) come from `features.js`, one scene a picture, then `features.py`,
which holds the crops. `features.js ask log` takes only those two. Some scenes open the small Next.js, Expo and Flutter apps in `tools/shots/merrowby-*`;
`esm.js` answers esm.sh for them from npm packages in `/tmp/esm` (its first lines say which to install). `team` uses stills from `html`, `expo`
and `takes`, so take those first.

`node tools/shots-charcoal/repo.js`, then `webp.py`, takes the window that opens a GitHub repo (`repo-pick.webp`, home page).

`python3 tools/shots-charcoal/textures.py` makes the charcoal panels behind pictures (`img/look/tex-*.webp`) and the keycaps on
the home page (`img/look/keys/`) from the older coloured ones in `img/next/`.

`node tools/shots-charcoal/more.js` (not moved to merrowby yet: it still looks for the older bakery's layers) takes the pictures used away from the site: `mac-*` for the App Store
(2880×1800, with the Mac app's own tab bar from `desktop/tabs.html`), `settings` and `toolbar` for the news email, and
`extension` for the Chrome extension's screenshots. `python3 tools/shots-charcoal/email.py <folder>` crops the email's pictures.
The Product Hunt and LinkedIn pictures are made from these in `tools/og/`.
