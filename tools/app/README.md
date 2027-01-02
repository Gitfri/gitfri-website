# the site that works like the app

Home, how it works, connect, pricing and questions are one page that looks and works like gitfri: a sidebar, tabs, a canvas, Studio, the Board and Settings. It's generated, so edit here and build:

```bash
python3 tools/app/build.py && node tools/help/build.mjs
```

| To change | Edit |
|---|---|
| The sidebar, tabs, search, features | `app.js` (`F` is the list of features, `PG` the pages, `SITE` the other pages in the sidebar, `OLD` the old section links) |
| Words on how it works, pricing and questions; titles and link previews | `pages/*.html` |
| The plain links at the end of the page, for search engines and without JavaScript (people see the sidebar) | `footer.html` |
| Blank canvas, Studio, Board | the app itself: they show `app.gitfri.com/play` in a frame (`play.js`; "The play page" in the app's `docs/notes/floating-look.md`), so they follow the app by themselves |
| The small canvas for phones, and when the app can't be reached | `try.js`, `try.css` |
| Settings | `set.js`, `set.css` |
| Connect: github, then the agents behind tabs (`#with-claude` opens a tab) | `with.js` |
| The lessons, tabs of how it works (`#lessons`, `#lessons-new`, `#lessons-agent`) | `/home.js`; their films are `video/l-*.mp4` |
| Backdrops | `light.js` (the eight looks are used by the blank canvas too) |
| The phone version | `phone.js` and the end of `app.css` |
| The demos inside features | `tools/home/demos.ts` and `/home.js` (`tools/home/README.md`) |
| Icons | `icons.mjs`, run from here with gitfri/canvas-code at `/home/user/canvas-code` (change the path at the top if it's elsewhere) |

- The build writes `index.html`, `how-it-works.html`, `pricing.html`, `app/app.css`, `app/first.js` and `app/app.js`. `app/shaders.js` is the app's own shader code, bundled from `shaders.ts` the way `tools/home/build.mjs` does it. `app/th/` holds the card films and pictures (`m-*` are the phone ones), `app/sounds/` the app's finish sounds.
- Class names in `try.*` and `set.*` get a `y` in front when built, so they can't meet the ones in `home.css`. Greys become `--kNN` variables so Settings can switch the theme: write greys as `#NNNNNN`, and use `rgb()` for a grey that must never change.
- There is no footer. Security, help, blog and every other single page opens inside the pane (`#p/security`): `showPage` in `app.js` frames it, and `/in.js`, first thing in that page, takes its header and footer off, follows the theme and keeps its links inside. Their own addresses still work, with a header and one row of small print. A new page goes into `PAGE` in `app.js`. `vercel.json` therefore lets this site, and only this site, frame itself.
- The editor's frame (`play.js`) sits beside the page, laid over the pane, and is never taken out: it starts loading when the home page goes quiet or a hand comes near, so the canvas opens at once and keeps what was drawn. The moving "/>" is the app's own (`components/LogoLoader.tsx` there).
- Tabs live after the `#`. A feature's name there must not be an id on the page, or the browser scrolls to it.
- Working on your own computer, the frame looks for the app at `localhost:3100` (`GITFRI_TEST_PAGES=1 npx next dev -p 3100` in canvas-code). `vercel.json` lists the app under `frame-src`.
- Up to 700px wide it's the phone version, drawn in gitfri first. Home is one list (`mhome()`), the bar at the bottom has Home, Try it, Pricing and Menu (`bot()`), and the menu is the sidebar itself over the whole screen. Try it (`#merrowby`, `hero()` in `phone.js`) covers the screen: the page on top, and under it one place, always as tall, for asking, watching, then undo or go live. The canvas and Studio offer a link for the computer.
- Without JavaScript, and for search engines, the pages read as plain pages with the same words.
- Type follows the app: page titles 24px, the home title 28px, section titles 15px, text 13 to 15px (the "type" block at the end of `app.css`, and the last block of `kit.css` for the single pages). Don't bring big headlines back.
- There are two buttons everywhere: download for mac and use in browser (`two()` in `app.js`, `tools/site/header.html` and `footer.html`). Phones only get use in browser. The plan buttons on pricing keep their own words.
- How it works is one stage with five steps (`#follow` in `home.js`, `.hw*` in `app.css`), then ten films. All eleven are film cards: `.fcd` in `system.css`, run by `/films.js`, the same as on `demos.html`.

Pricing: the tab and `/pricing` are the same page, `pages/pricing.html`, styled by `pricing.css`, which sizes to the tab and not the window. `/globe.js` draws the globe behind its title. The plans and prices come from the app's `lib/billing/plans.ts`.

Download for mac is one button everywhere: the last block of `home.css` and of `kit.css` finds links to `gitfri.dmg` and gives them the solid apple, white on dark and black on light. Change it in both.

## The films on the cards

`node tools/app/films.cjs` records the short films from the site's own demos, one at a time (`FILMS=/tmp/films` for where they go). Copy the small ones (1280x720, for the cards) to `app/th/`; from `big/` (2560x1440) only `crew` and `draw` go to `app/th/big/` (how it works plays them), and `l-*`, `connect`, `draw`, `fit` (as `l-sizes`), `studio` and `takes` become `video/l-*.mp4`, the how it works films. The page's clock is slowed while it records, see `tools/films-real/README.md`. Make `app/th/<name>.webp` from a frame.

The films show the demo the way the player does: `?film` gives the stage the class `zfull`, which makes a demo fill it (`fit()` in `app.js` and the `.zfull` rules in `app.css`).

The player over the page is `player()` in `app.js`. A card on home opens as the live demo and nothing else: no title, no film, the close button in a row of its own at the top of the container (arrow keys go to the next one). Anything with `data-player` opens as a film. On a phone a card opens the page made for phones. The drawing of the connection (`#wire`) is on the Connect page (`wired` in `app.js`), not on a card. Nothing opens in a new tab.
