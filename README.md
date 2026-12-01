# gitfri website

The gitfri.com landing page, plus the designs it was made from in gitfri.

- `index.html` + `img/`: the live site. One static page, responsive for desktop, tablet and phone. No build step.
- `designs/`: canvas exports published from gitfri.

## Before launch
- The waitlist form isn't connected yet. Find `data-waitlist` in `index.html` and replace the placeholder script at the bottom with the real signup call.
- The mockup images in `img/` are captures of the gitfri canvas. Re-export them when the canvas changes.

## Deploy
Import this repo in Vercel (framework preset: Other, no build command), then add `gitfri.com` and `www.gitfri.com` under Settings → Domains.
