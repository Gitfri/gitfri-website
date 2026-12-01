# gitfri website

The gitfri.com landing page: one static page, responsive for desktop, tablet and phone, with motion and microinteractions. No build step.

- `index.html`: the whole site. This is the one file: edit it in gitfri (on the canvas, with Fri, or through Claude and the gitfri connector) or here in code. gitfri picks up changes made here within seconds.
- `img/`: the images it uses.
- `tools/mockups/`: re-draws the product shots in `img/` when the gitfri UI changes.

## Before launch
- The waitlist form isn't connected yet. Find `data-waitlist` in `index.html` and replace the placeholder script at the bottom with the real signup call.

## Deploy
Import this repo in Vercel (framework preset: Other, no build command, root directory left as the repo root), then add `gitfri.com` and `www.gitfri.com` under Settings → Domains.
