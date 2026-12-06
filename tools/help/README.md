# help center

`/help` and `/help/<guide>` on gitfri.com. The pages in `help/` are generated: edit the sources here, then rebuild.

- `guides.json`: the guides, copied from the app's Learn guides (`canvas-code/lib/learn/articles.ts`), so the website and the app say the same thing. Don't edit by hand; re-sync instead:
  `node --experimental-strip-types tools/help/sync.mjs ../canvas-code/lib/learn/articles.ts`
- `extras.json`: website-only additions, written lowercase in the website voice: each guide's "good to know" tips (`more`), a video (`video`), extra links (`links`), and a line under each category.
- `build.mjs`: writes `help/index.html` and one page per guide. Run `node tools/help/build.mjs` after any change above, and commit the result.
- Styles: `/help.css`, on top of `/legal.css`.

The app links to `https://www.gitfri.com/help/<slug>` using the same slugs, so keep a guide's slug when you rename it.

## Videos
Add `"video": { "src": "/video/x.mp4", "poster": "/video/x.jpg", "label": "what happens in it", "voice": true }` to a guide in `extras.json`. Self-hosted files under `/video` work as they are. Videos from YouTube, Vimeo or another site need that domain added to the Content-Security-Policy in `vercel.json` (`frame-src` for an embed, `media-src` for a file) or the browser will block them.

## Search engines
`build.mjs` also writes `/sitemap.xml` (the site's own pages from `SITE_PAGES` plus every help page). Add a new top-level page to `SITE_PAGES`. `/robots.txt` points Google at it.
