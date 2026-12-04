# gitfri website

The gitfri.com landing page: one static page, responsive for desktop, tablet and phone, with motion and microinteractions. No build step.

- `index.html`: the whole site. This is the one file: edit it in gitfri (on the canvas, with Fri, or through Claude and the gitfri connector) or here in code. gitfri picks up changes made here within seconds.
- `img/`: the images it uses.
- **see it move** (`#demos`): four animated demos (effects, terminal + claude, agents at work, design) drawn in HTML/CSS and played by a small timeline script at the end of `index.html`. They play only while on screen, loop through the tabs, and show each demo's finished state for people who prefer reduced motion. The shader fill is a tiny WebGL canvas.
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
