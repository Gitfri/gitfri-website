# site look

The dark gitfri.com look (Inter only, 8px corners) for every page.

- `/kit.css`: loaded last on every page, so older page styles pick up the new colours, type and corners. Holds the shared header and footer styles too.
- `header.html`, `footer.html`: the header and footer every page uses (the help center build reads them as well).
- `restyle.py`: puts them and `kit.css` on the static pages. Run `python3 tools/site/restyle.py` after changing the header or footer, then `node tools/help/build.mjs` for the help center.
- The home page (`index.html`, and the `/next` preview) is built from the gitfri canvas design. The old home is kept at `/classic` (noindex).
