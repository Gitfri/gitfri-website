# editor mockups

The product shots in `img/` (`win-*.webp`, `panel-*.webp`) are drawn in HTML from the
current gitfri editor UI (dark chrome, Canvas/Split/Code, Go live, version history)
and rendered at 2x. The demo project inside them ("moonbake") is made up.

When the editor UI changes, edit `build.py` / `ui.css` and run:

    pip install playwright pillow && playwright install chromium
    python3 tools/mockups/build.py

`build.py` still holds a few retired shots of gitfri's old built-in assistant (`win-fri-chat`,
`win-fri-editor`, `panel-fri`). gitfri no longer has one and the site doesn't use them.
