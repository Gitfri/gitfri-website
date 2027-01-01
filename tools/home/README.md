# demos on the home page

The pages themselves are built by `tools/app` (read its README first). This folder holds the demos inside the features.

- `/home.css`: their whole look. They don't load `kit.css`; the header, footer and pricing rules in here are copies of the ones there, so a change to those goes in both.
- `/home.js`: the comparison, the film with its chapters, "follow one change", the lessons and the closing ask box. Edit it directly.
- `/home-demos.js`: generated, home page only. Edit `tools/home/demos.ts`, then run `node tools/home/build.mjs`. It bundles the app's own shader, motion and slide code, so gitfri/canvas-code has to be next to this repo (or `CANVAS=/path/to/canvas-code`).
- `/img/home/`: pictures of merrowby, the made-up team planner in the demos.
- `/merrowby/`: the planner's own website, linked from the home page. Not in the sitemap, and search engines are asked to skip it. Its look follows the big plain software sites (white, black pill buttons, one app window on a painted panel); its name, logo, words and pictures are our own. `merrowby.cjs` writes the page and takes every `mw-*` and `show-*` picture; `paint.py` paints the panels. The window itself is `week()` in `/home.js` and the `.mwk` rules in `/home.css`: after changing those, run `merrowby.cjs`, then record the films again.

The demos are drawn in html so people can press them. They copy the real editor: when its floating bars, ask box or agent light change, change them here too.
Old links such as `/#news` and `/#faq` are in `OLD` in `tools/app/app.js`.
The films in `/video/` still show the older bakery.
