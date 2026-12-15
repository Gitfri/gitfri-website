# Share preview picture

`og.html` is the source of `brand/og-gitfri.png`, the picture shown when someone shares a gitfri.com link.
Open it in Chrome at 1200×630 and take a screenshot (or use Playwright: viewport 1200×630, `page.screenshot`).
When you change the picture, save it under a new file name and update `og:image` in `index.html`:
Slack, X, LinkedIn and iMessage keep old pictures for the same address for days.

`og-app.html` makes the current one, `brand/og-gitfri-1212.png` (Dec 12: the new logo), from the editor still `img/app-claude.webp` (retake that first, see `tools/films-real/README.md`).
