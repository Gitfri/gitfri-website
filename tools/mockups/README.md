# editor mockups

The product shots in `site/img/` (`win-*.webp`, `panel-*.webp`) are drawn in HTML from the
current gitfri editor UI (dark chrome, Canvas/Split/Code, Go live, Fri panel, version history)
and rendered at 2x. The demo project inside them ("moonbake") is made up.

When the editor UI changes, edit `build.py` / `ui.css` and run:

    pip install playwright pillow && playwright install chromium
    python3 tools/mockups/build.py
