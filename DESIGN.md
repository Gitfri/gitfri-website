# The design system of gitfri.com

One set of sizes, colours and gaps, used by every page. The numbers live in `system.css`, which loads last everywhere. Change a number there and it changes on every page. Don't write a font size, text colour or card style in a page.

## Type

Inter only, in two weights: 600 for titles, 400 for reading. 500 is for things you press.

| Name | Size / line | Weight | Use it for |
|---|---|---|---|
| `--t-title` | 28 / 34 (26 / 32 on a phone) | 600 | The title of the page. One per page |
| `--t-section` | 20 / 28 | 600 | A part of the page, a film, a plan's name |
| `--t-card` | 15 / 22 | 600 | A card, a question, a step, a row |
| `--t-body` | 15 / 24 | 400 | Anything you read, also the line under a title |
| `--t-ui` | 14 / 20 | 500 | Buttons |
| `--t-small` | 13 / 20 | 400 | Labels, dates, notes, tables, lists inside plan cards |
| `--t-tab` | 12 / 18 | 500 side by side; 400 in a list, 500 for the open one | Every tab and menu: the sidebar, the gitfri menu, the tabs at the top, settings, filters, switches |
| `--t-price` | 32 / 40 | 600 | The prices, nothing else |

- If something feels too quiet, give it space or a picture. Don't make it bigger.
- Titles sit on the left, in sentence case, with no full stop. No centred titles, no small label above a title.
- A title is followed by one line of `--t-body`, 4px under it.
- Code is the one exception to Inter: `--code`, 13 or 14px.

## Colour

| Name | Value | Use it for |
|---|---|---|
| `--c-ink` | #f1f1f1 | Titles, names, what someone should act on |
| `--c-read` | #b9b9b9 | Body text |
| `--c-quiet` | #9a9a9a | Dates, notes, hints |
| `--z-main` / `--z-side` | #212121 / #181818 | The page, and the darker sidebar beside it |
| `--card` / `--card-line` | #2a2a2a / #383838 | A card and its 1px edge |

Everything else is grey. Colour comes from the product: the pictures, the films, and the agents' own marks.

## Space

- Every page starts 32px down and 40px in (20 and 16 on a phone), and is at most 1200px wide.
- 4px under a title, 24px from a heading to its content, 16px between cards, 72px between sections (56 on a phone).

## Parts

- **Card:** flat `--card`, 1px `--card-line`, 10px corners, 20px inside. No grain, glow or shadow.
- **Main button:** white with dark text, one per group. **Other buttons:** grey. 36px high, 44 on a phone, 8px corners.
- **Questions:** a plain list with a line between questions and a plus on the right. No box, no line above the first.
- **Sidebar:** 30px rows with 4px between them, 16px between groups, each word with a capital.
- **Icons:** the line icons in `tools/app/icons.json`, 16 to 18px, the colour of quiet text.
- **Tabs:** 12px text, a 12px icon and 4px between them, in every set of tabs and every menu that opens. The one rule is in `system.css`; add a new one to its list. Only the phone menu and the settings list on a phone are bigger (15px), because they are rows to tap. Switching never moves the page. Everything behind the tabs takes the height of the longest one.
- **Films:** open in the player over the page, never in a new tab.

## Checking

`node tools/check-type.cjs` opens every page at two widths and lists any text whose size isn't in the table. Run it after a change to a page (serve the folder on port 8000 first). Product demos and pictures keep the app's own sizes and are left out.
