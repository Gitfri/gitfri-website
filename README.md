# gitfri website

The gitfri.com landing page: one static page, responsive for desktop, tablet and phone, with motion and microinteractions. No build step.

- `index.html`: the whole site. This is the one file: edit it in gitfri (on the canvas, with Fri, or through Claude and the gitfri connector) or here in code. gitfri picks up changes made here within seconds.
- `img/`: the images it uses.
- `video/`: the hero film and the four "see it move" demos (MP4 + poster JPG). They're recorded, not filmed: `tools/films/film.html` plays each one as a scripted reenactment of the gitfri UI, and `node tools/films/record.js hero effects terminal agents design` (static server on :8765, Playwright and ffmpeg installed) records it slowed down and frame by frame, so the video is smooth. Change the script or the copy in film.html and re-record; the site picks up the new files. The videos play muted, only while on screen, with a pause button; people who prefer reduced motion get the poster and a play button.
- `tools/mockups/`: re-draws the product shots in `img/` when the gitfri UI changes.

- `privacy.html`, `terms.html`, `support.html` (+ `legal.css`): served as /privacy, /terms, /support.
- `brand/`: the gitfri logos (logomark, logo and wordmark, dark and light), a 512px PNG and the social share image. `favicon.svg`, `favicon-32.png` and `apple-touch-icon.png` sit at the root.
- `fonts/`: Inter, self-hosted so no visitor data goes to Google.
- `vercel.json`: clean URLs and security headers (CSP, HSTS, no framing, etc.). If you add a script, image or API from another domain, add it to the Content-Security-Policy there or the browser will block it.

## Waitlist
The form posts to the `waitlist` table in the gitfri Supabase project (canvas-code). Visitors can only insert an email; they can't read, change or delete anything (RLS + column grants). The publishable key in `index.html` is meant to be public.
See signups in Supabase → Table Editor → `waitlist`, or export with `select email, created_at from waitlist order by created_at;`.

## Deploy
Import this repo in Vercel (framework preset: Other, no build command, root directory left as the repo root), then add `gitfri.com` and `www.gitfri.com` under Settings → Domains. (Live on Vercel project `zunidesign/gitfri-website`; `main` deploys automatically.)
