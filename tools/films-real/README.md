# the site's videos, recorded in the real editor

`video/*.mp4` are screen recordings of the real gitfri editor (Gitfri/canvas-code) in its local
test mode, working on merrowby, the made-up team planner in `tools/shots/merrowby-site/`. Nothing touches Supabase or GitHub: `tools/shots/fakes.js` stands in for GitHub and the
connector. "Claude" edits are played through the editor's own test hooks (`__ccOps` lays out layers
the way the connector's edit_design does, `__ccAgent` shows the agent pill), and the terminal is the
Mac app's real terminal panel (`desktop/terminal.html`) with `term-fake.js` standing in for Electron.

To record again:

1. Set up the editor as in `tools/shots/README.md` (it applies `hook.patch` from this folder: `__ccOps`
   lays out layers and returns their ids, `__ccLog` fills the agent log, `__ccOpened` says an agent opened
   the copied link, `__ccMeta` sets shared settings). Never commit it to the app.
2. Serve the demo site (`python3 tools/shots/serve.py tools/shots/merrowby-site`).
3. Unpack `monaco-editor@0.55.1` to `/tmp/monaco` and `@xterm/xterm@6.0.0`, `@xterm/addon-fit@0.11.0`,
   `@xterm/addon-web-links@0.12.0` into `/tmp/term/node_modules/@xterm/…`, and copy
   `desktop/terminal.html` + `terminal-ui.js` into `/tmp/term`.
4. `cd tools/films-real && node hero.js` (and `agents.js`, `terminal.js`, `effects.js`,
   `design.js`, `prototype.js`, `design-system.js`, `studio.js`). Each writes `/tmp/out/<name>.mp4` + a poster `.jpg`; copy them into `video/`.
   `SHOT=1` takes stills instead of recording.

The help center's tutorial films for the Frames and Shapes guides are `learn-frames.js` and `learn-shapes.js` (`THEME=dark`, like the other films): a title card, then the guide's steps as captions (`learn.js`) over the real editor. They write `/tmp/out/learn-*.mp4`; copy them into `video/`. Make `/tmp/out` first.

`THEME=dark` records in the dark theme, and `GREY=charcoal` with it gives the Charcoal look the films have now. The films use the floating look; `FLOATING=0` records the docked layout. `EDITOR=http://localhost:3005/test/mock` points at the editor's mock page if it isn't at `/zmock`. The pictures on the pages come from `../shots-charcoal/`; the older stills below are kept for `next.html` and `classic.html`. `node stills.js split changes` and `node rich.js claude device` (the fuller bread club page in `../shots/club-rich.js`, with the layers panel, agent log and device panel open) take the product stills (`/tmp/darkshots`, 2880×1800), converted to `img/app-*.webp`.

`node moonbake.js hero agents` (`THEME=dark`) takes the home page's bread club stills to `/tmp/rich`: a project with no
repo yet, laid out from `../shots/club-canvas.js`. They become `img/next/hero-*.webp` (1389×868) and `img/next/app-agents.webp`
(2200×1375). It prints where the hero, plans and text sit: those numbers are the `box` values in the `STORIES` of `index.html` and `next.html`.

`prototype.js` plays merrowby's real pages (`../shots/merrowby-site/`), because the app's Preview plays code, not drawings.

Recording is the Chrome DevTools screencast at 1440×810, two pixels to each (2880×1620), so it is sharp on a Retina screen. Drawing that is
slow without a graphics card, so the page's clock runs 2.5 times slower while it is filmed and the film is sped up again (`SLOW=1` turns that off,
`DSF=1.3333` records the old 1920×1080, `CRF=21` is the quality used). A film takes about four minutes. The
pointer is drawn into the page, since a headless browser has none.

`design-system.js` is the design system film: the mockup files in `design-system/` (merrowby tokens, dark tokens and a DESIGN.md) are shown in a Finder-like window drawn over the editor, dragged onto the Theme tab's Design system card (a real drop with those files), brought in, then "Claude" links the plan cards to the styles and the Code tab opens the `design-system/DESIGN.md` gitfri wrote. The poster is the frame at 3.6 s, with the files showing (`ffmpeg -ss 3.6 -i design-system.mp4 -frames:v 1 -q:v 3 design-system.jpg`).

`studio.js` is the Studio film: the page its layout comes from is made up (`studio/reference.html`), and merrowby's logo is `studio/merrowby.svg` (letters as outlines). What the agent says and makes is set on the build itself, the way the connector's `studio_build` does it. `SHOT=1` also takes the picture on /features. The poster is the frame with the finished page, before the next build is added.

The "Connect your agent" film on how it works (`video/l-connect.mp4`) is the drawing on the Connect page: serve the folder and run `node tools/films/connect.cjs` after changing that drawing, then copy the film and its `.jpg` from `/tmp/connect-film` into `video/`. It takes about a minute.
