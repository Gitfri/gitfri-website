# gitfri website

The gitfri.com site: static pages, responsive for desktop, tablet and phone. No build step on deploy.

- `index.html`, `how-it-works.html`, `pricing.html`: the home page, which looks and works like the app, and the two pages that open it on another tab. Generated from `tools/app/` (its README says how); `app/` holds the built styles, scripts, films and sounds, and `home.css`, `home.js` and `home-demos.js` the demos. `films.js` runs the film cards on how it works and `demos.html`.
- `merrowby/`: the made-up team planner's website, linked from the home page demo. Hidden from search.
- `system.css`: the design system, loaded last on every page: type sizes, text colours, cards, gaps. The rules are in `DESIGN.md`, and `tools/check-type.cjs` checks them.
- `kit.css`: the look of every page except home and the pages that share `home.css`: charcoal, header, menus.
- `globe.js`: the globe behind the title on `/pricing`, and only there. It stops off screen and holds still for people who prefer reduced motion.
- `img/`: the images it uses. `img/look/` holds the product pictures, taken in the real editor (`tools/shots-charcoal/README.md`).
- `video/`: the ten films (MP4 + poster JPG), recorded in the real gitfri editor working on the demo bakery site (`tools/shots/demo-site/`). How to record them again is in `tools/films-real/README.md`. The older hand-built reenactments are still in `tools/films/`. The videos play muted, only while on screen, with a pause button; people who prefer reduced motion get the poster and a play button.
- `tools/mockups/`: re-draws the product shots in `img/` when the gitfri UI changes.

- `features.html` and `demos.html`: served as /features and /demos, the nav's features and demos links. features is the long tour of every feature (canvas, design tools, agents, team, going live, design to code); demos plays all ten films from `video/`, each with its steps and a link to its help guide (they play muted while on screen, one at a time). keep them true when a feature changes.
- `compare/figma.html`: gitfri vs figma, served as /compare/figma, linked from the footer and the faq. the figma column was checked against figma's docs on dec 8, 2026; re-check it before big launches.

- `privacy.html`, `terms.html`, `support.html` (+ `legal.css`): served as /privacy, /terms, /support.
- `blog/` (+ `blog.css`): the blog at /blog, built from markdown posts in `tools/blog/posts/`. How to write and publish a post is in `tools/blog/README.md`.
- `help/` (+ `help.css`): the help center at /help, one page per guide, generated from the app's Learn guides. How to update it is in `tools/help/README.md`.
- `brand/`: the gitfri logos (Dec 12 logo: `gitfri-logo-*` = the "/>" mark + gitfri lockup, `gitfri-mark-*` = the "/>" alone, `gitfri-wordmark-*` = the letters alone; `-dark` = dark ink for light backgrounds, `-light` = white for dark ones; `gitfri-logomark.svg` = the blue app-icon squircle with the white mark), a 512px PNG and the social share image. `favicon.svg`, `favicon-32.png` and `apple-touch-icon.png` sit at the root.
- `fonts/`: Inter, self-hosted so no visitor data goes to Google.
- `vercel.json`: clean URLs and security headers (CSP, HSTS, no framing, etc.). If you add a script, image or API from another domain, add it to the Content-Security-Policy there or the browser will block it.

## Sign-up
Since Dec 5 gitfri is open: every "get started" / "start free" button goes to https://app.gitfri.com/login, where people sign up with GitHub, Google or email. The app lets a daily number of new people in (set in app.gitfri.com/admin); anyone after that lands on the app's waitlist and gets a link the next morning. The waitlist form is gone from the page; `api/waitlist.js` stays, unused, in case the app goes back to invite-only.

## Deploy
Import this repo in Vercel (framework preset: Other, no build command, root directory left as the repo root), then add `gitfri.com` and `www.gitfri.com` under Settings → Domains. (Live on Vercel project `zunidesign/gitfri-website`; `main` deploys automatically.)
