# gitfri website

The gitfri.com landing page: one static page, responsive for desktop, tablet and phone, with motion and microinteractions. No build step.

- `index.html`: the home page, a design from the gitfri canvas. Edit it in gitfri (on the canvas, or with your own agent, such as Claude, Claude Code or Codex, through the gitfri connector) or here in code. gitfri picks up changes made here within seconds.
- `kit.css`: the look of every page except home (which carries its own): charcoal, grain, frosted glass cards. Loaded last.
- `globe.js`: the globe behind the title on `/pricing`, and only there. It stops off screen and holds still for people who prefer reduced motion.
- `img/`: the images it uses. `img/look/` holds the product pictures, taken in the real editor (`tools/shots-charcoal/README.md`).
- `video/`: the nine films (MP4 + poster JPG), recorded in the real gitfri editor working on the demo bakery site (`tools/shots/demo-site/`). How to record them again is in `tools/films-real/README.md`. The older hand-built reenactments are still in `tools/films/`. The videos play muted, only while on screen, with a pause button; people who prefer reduced motion get the poster and a play button.
- `tools/mockups/`: re-draws the product shots in `img/` when the gitfri UI changes.

- `features.html` and `demos.html`: served as /features and /demos, the nav's features and demos links. features is the long tour of every feature (canvas, design tools, agents, team, going live, design to code); demos plays all nine films from `video/`, each with its steps and a link to its help guide (they play muted while on screen, one at a time). the home page's sections link to them as teasers. keep them true when a feature changes.
- `compare/figma.html`: gitfri vs figma, served as /compare/figma, linked from the footer and the faq. the figma column was checked against figma's docs on dec 8, 2026; re-check it before big launches.

- `privacy.html`, `terms.html`, `support.html` (+ `legal.css`): served as /privacy, /terms, /support.
- `blog/` (+ `blog.css`): the blog at /blog, built from markdown posts in `tools/blog/posts/`. How to write and publish a post is in `tools/blog/README.md`.
- `help/` (+ `help.css`): the help center at /help, one page per guide, generated from the app's Learn guides. How to update it is in `tools/help/README.md`.
- `brand/`: the gitfri logos (Dec 12 logo: `gitfri-logo-*` = the "/>" mark + gitfri lockup, `gitfri-mark-*` = the "/>" alone, `gitfri-wordmark-*` = the letters alone; `-dark` = dark ink for light backgrounds, `-light` = white for dark ones; `gitfri-logomark.svg` = the blue app-icon squircle with the white mark), a 512px PNG and the social share image. `favicon.svg`, `favicon-32.png` and `apple-touch-icon.png` sit at the root.
- `fonts/`: Inter, self-hosted so no visitor data goes to Google.
- `consent.js`: the cookie banner and PostHog analytics, on every page (`<script defer src="/consent.js">` after the Vercel analytics script; the help and blog builders add it too). Nothing loads until someone says yes; the answer is the `gf_consent` cookie. The app has no analytics. Set `POSTHOG_KEY` at its top (PostHog project API key, phc_…, public) to switch it on; empty = no banner. Events go through `/ingest` (rewrites in `vercel.json` to PostHog's EU cloud). It also adds "./cookies" to the footer.
- `vercel.json`: clean URLs and security headers (CSP, HSTS, no framing, etc.). If you add a script, image or API from another domain, add it to the Content-Security-Policy there or the browser will block it.

## Sign-up
Since Dec 5 gitfri is open: every "get started" / "start free" button goes to https://app.gitfri.com/login, where people sign up with GitHub, Google or email. The app lets a daily number of new people in (set in app.gitfri.com/admin); anyone after that lands on the app's waitlist and gets a link the next morning. The waitlist form is gone from the page; `api/waitlist.js` stays, unused, in case the app goes back to invite-only.

## Deploy
Import this repo in Vercel (framework preset: Other, no build command, root directory left as the repo root), then add `gitfri.com` and `www.gitfri.com` under Settings → Domains. (Live on Vercel project `zunidesign/gitfri-website`; `main` deploys automatically.)
