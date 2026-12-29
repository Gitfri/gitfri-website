# home, how it works, tutorials, what's new

These pages are plain html, edited by hand: `index.html`, `how-it-works.html`, `tutorials.html`, `whats-new.html`.

- `/home.css`: their whole look. They don't load `kit.css`; the header, footer and pricing rules in here are copies of the ones there, so a change to those goes in both.
- `/home.js`: the comparison, the film with its chapters, "follow one change", the lessons and the closing ask box. Edit it directly.
- `/home-demos.js`: generated, home page only. Edit `tools/home/demos.ts`, then run `node tools/home/build.mjs`. It bundles the app's own shader, motion and slide code, so gitfri/canvas-code has to be next to this repo (or `CANVAS=/path/to/canvas-code`).
- `/img/home/`: pictures of moonbake, the made-up bakery in the demos.
- `/moonbake/`: the bakery's own website, linked from the home page. Not in the sitemap, and search engines are asked to skip it.
- Header and footer: `python3 tools/site/restyle.py` updates these pages too, with "how it works" and "tutorials" added to the nav.
- After changing a question on the home page: `node tools/help/build.mjs`.

The demos are drawn in html so people can press them. They copy the real editor: when its floating bars, ask box or agent light change, change them here too.
Old links keep working: `/#news` goes to `/whats-new`, and the old section names go to the nearest new one (the small script at the top of `index.html`).
The films still show the older bakery.
