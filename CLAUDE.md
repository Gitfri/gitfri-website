# gitfri-website

gitfri.com: static HTML pages served by Vercel, no framework and no build step on deploy. `main` deploys by itself, so work on a branch and open a pull request; merge only when a founder says so.

`README.md` lists every page and folder. The app is in gitfri/canvas-code.

## What is written by hand and what is generated

| Change | Edit | Then run |
|---|---|---|
| Home, how it works, pricing | `tools/app/` (`tools/app/README.md`) | `python3 tools/app/build.py`, then `node tools/help/build.mjs` |
| Features, demos, compare and other single pages | the `.html` file | `node tools/help/build.mjs` if you added a page or changed an FAQ (sitemap, `llms.txt`, FAQ data) |
| Header, or the row of small print under single pages (the home page has no footer: its links are in the sidebar, `tools/app/app.js`) | `tools/site/header.html`, `footer.html` | `python3 tools/site/restyle.py`, `node tools/help/build.mjs`, then `node tools/blog/build.mjs` |
| Help center (`help/`) | the app's `lib/learn/articles.ts`, or `tools/help/extras.json` for website-only tips | `node --experimental-strip-types tools/help/sync.mjs ../canvas-code/lib/learn/articles.ts`, `node tools/help/build.mjs` |
| Blog (`blog/`) | `tools/blog/posts/<slug>.md` | `node tools/blog/build.mjs && node tools/help/build.mjs` |

Never edit `index.html`, `how-it-works.html`, `pricing.html`, `app/` or files in `help/`, `blog/`, `sitemap.xml`, `llms.txt` or `tools/help/guides.json` by hand: the next build overwrites them. Commit the generated files. Each folder in `tools/` has its own README (films, shots, mockups, social picture).

## Gotchas

- **Read `DESIGN.md` before changing anything people see.** Type sizes, text colours, cards and gaps come from `system.css`, loaded last on every page; never write a size in a page. After a change run `node tools/check-type.cjs` (serve the folder on port 8000): it lists text that isn't one of the sizes.
- The look lives in `kit.css` (charcoal #181818, a little grain on the page, Inter only, 8px corners), loaded last on every page except home, how it works and pricing, which use `home.css` and `tools/app/*.css`: a colour or texture change goes in both. The older `<style>` blocks inside pages still hold earlier colours, monospace labels and pills that `kit.css` overrides: change `kit.css`, and don't copy values from those blocks.
- The home page's demos run from `home-demos.js`, which is generated: edit `tools/home/demos.ts`, then `node tools/home/build.mjs` (`tools/home/README.md`). Check desktop, tablet and phone widths after any change.
- Pictures and films sit straight on the page, with no texture or panel behind them. `img/look/tex-*.webp` are only for the social pictures in `tools/og/`. The globe (`globe.js`) is for the pricing page only.
- Product pictures are real screenshots in `img/look/` (`tools/shots-charcoal/README.md`). Don't draw UI by hand, except the demos people can press on the home page, which copy the real editor.
- `vercel.json` has a strict Content-Security-Policy. A script, picture, font, video or API from another domain is blocked until it is added there. Prefer hosting files here.
- Every single page also opens inside the home page's pane (`/#p/security`), so `/in.js` stays first in its head.
- `classic.html` (the old home) and `next*.html` (previews) are not the live home page.
- `designs/` holds pages designed in gitfri that aren't part of the site yet. `.vercelignore` keeps them off gitfri.com, also after a Go live. Don't delete them on `main`: that clashes with the working copies on `canvas/…`. To publish one, move it to its real address.
- `api/waitlist.js` is unused and kept on purpose.
- Keep a page's address and a guide's slug once published: the app links to `/help/<slug>`.

## Content

- Sentence case, warm and a little cheeky; asides never hide the point. gitfri itself is always lowercase, also at the start of a sentence; other names keep their own capitals (GitHub, Claude Code, Next.js). Short sentences.
- Say only what the app does today. Check a claim against `gitfri-overview.md` or `docs/notes/` in canvas-code; plans and prices come from its `lib/billing/plans.ts`. The Figma comparison was last checked on December 8, 2026.
- gitfri has no AI of its own: people bring their own agents.
- Pictures and films show the real gitfri UI. How to record them again is in `tools/films-real/README.md` and `tools/shots/README.md`.

## Before calling it done

Serve the folder (`python3 -m http.server 8000`), open the changed pages at desktop, tablet and phone widths, and check that nothing overflows and the console is clean. That server doesn't do clean URLs, so open `/pricing.html`, not `/pricing`.
