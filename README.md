# gitfri website

The gitfri.com landing page, plus the designs it was made from in gitfri.

- `site/`: the live site (`index.html` + `img/`). One static page, responsive for desktop, tablet and phone, with motion and microinteractions. No build step. In gitfri, open the page `site/index.html` and use page sizes to see desktop, tablet and phone.
- `designs/`: canvas exports published from gitfri.

## Before launch
- The waitlist form isn't connected yet. Find `data-waitlist` in `site/index.html` and replace the placeholder script at the bottom with the real signup call.
- The mockup images in `site/img/` are captures of the gitfri canvas. Re-export them when the canvas changes.

## Deploy
Import this repo in Vercel with **Root Directory** set to `site` (framework preset: Other, no build command), then add `gitfri.com` and `www.gitfri.com` under Settings → Domains.
