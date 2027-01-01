# blog

`/blog` and `/blog/<slug>` on gitfri.com. The pages in `blog/` are generated: write posts here, then rebuild.

- `posts/<slug>.md`: one post. The file name is the address (`/blog/<slug>`), so keep it once published. Front matter:
  ```
  ---
  title: how to … (sentence case, like the rest of the site)
  description: one or two sentences, shown on cards, in search results and link previews
  date: 2026-12-15
  audience: marketers, founders   (any of: vibe coders, founders, marketers, designers, developers; the first one shows in the breadcrumb)
  keyword: the search phrase the post is written for
  cover: /img/app-twoviews.webp   (optional; card picture and link preview)
  author: tural                   (optional; marketing or team, default marketing = "gitfri marketing")
  ---
  ```
  Body: `##` / `###` headings (the title is the h1), paragraphs, `-` and `1.` lists, `**bold**`, `*italic*`, `` `code` ``, links, ``` code blocks, `>` quotes, `|` tables, and pictures on their own line: `![alt text](/img/x.webp "caption")` (alt text required; the size is read from the file).
- `build.mjs`: writes `blog/index.html`, one page per post and `blog/rss.xml`. Every post page gets BlogPosting + breadcrumb structured data, a contents list, the "open your site in gitfri" box (app, pricing, mcp) and three related posts.
- `posts.mjs`: reads the posts; `tools/help/build.mjs` uses it to put the blog in `/sitemap.xml` and `/llms.txt`.
- Styles: `/blog.css`, on top of `/legal.css` and `/help.css`.

After adding or changing a post:
```
node tools/blog/build.mjs && node tools/help/build.mjs
```
and commit the result. Voice: sentence case (gitfri itself stays lowercase), warm, a little cheeky, the point first. Link the app and pricing, at least two other posts and a help guide where it fits. Go easy on naming other design tools.
