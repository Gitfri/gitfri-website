# Link preview and sales pictures

`cards.html` holds every still that sells gitfri away from the site, in the site's charcoal look with real editor pictures:
the link preview (`og`), the Product Hunt gallery (`ph1` to `ph7`) and the LinkedIn covers (`li-company`, `li-profile`).

    NODE_PATH=$(npm root -g) node tools/og/cards.js /tmp/cards        # all, or add ids: … /tmp/cards og ph2

The connect dialog in `ph2` comes from `node tools/shots-charcoal/more.js mac-connect` (into `/tmp/stills`).

The current link preview is `brand/og-gitfri-1227.png`; the app has the same one as `public/og-1227.jpg`. When you change it,
save it under a new file name and replace the old name in the pages, `tools/help/build.mjs` and `tools/blog/build.mjs`, then
rebuild help and blog: Slack, X, LinkedIn and iMessage keep old pictures for the same address for days.

`og.html` is an older one, kept for reference.
