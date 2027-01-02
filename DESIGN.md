# The design system of gitfri.com

One set of sizes, colours and gaps, used by every page. The numbers live in `system.css`, which loads last everywhere. Change a number there and it changes on every page. Don't write a font size, text colour or card style in a page.

## Type

Inter only, in two weights: 600 for titles, 400 for reading. 500 is for things you press.

| Name | Size / line | Weight | Use it for |
|---|---|---|---|
| `--t-title` | 24 / 30 (26 / 32 on a phone) | 600 | The title of the page. One per page |
| `--t-section` | 20 / 28 | 600 | A part of the page, a plan's name |
| `--t-film` | 22 / 31 | 600 | The title of a film card |
| `--t-step` | 16 / 24 | 500 | A step beside a film; its number is `--t-num`, 18px and light |
| `--t-card` | 14 / 20 (15 / 22 on a phone) | 600 | A card, a question, a row |
| `--t-body` | 14 / 21 (15 / 24 on a phone) | 400 | Anything you read, also the line under a title |
| `--t-ui` | 14 / 20 | 500 | Buttons |
| `--t-small` | 13 / 20 | 400 | Labels, dates, notes, tables, lists inside plan cards |
| `--t-tab` | 12 / 18 | 500 side by side; 400 in a list, 500 for the open one | Every tab and menu: the sidebar, the gitfri menu, the tabs at the top, settings, filters, switches. Also the line under a feature on the home page |
| `--t-file` | 12 / 18 | 400, JetBrains Mono | A file's name at the end of a row, in the list of what you can open |
| `--t-price` | 32 / 40 | 600 | The prices, nothing else |

- If something feels too quiet, give it space or a picture. Don't make it bigger.
- Titles sit on the left, in sentence case, with no full stop. No centred titles, no small label above a title.
- A title is followed by one line of `--t-body`: 14px under the title of the page (`--g-title`), 4px under a smaller title.
- Code is the one exception to Inter: `--code`, 13 or 14px.

## Colour

| Name | Value | Use it for |
|---|---|---|
| `--c-ink` | #f1f1f1 | Titles, names, what someone should act on |
| `--c-read` | #b9b9b9 | Body text |
| `--c-quiet` | #9a9a9a | Dates, notes, hints |
| `--z-main`, `--z-side` | #181818 | The page and the sidebar: one surface, with a line between them |
| `--z-strip` | #212121 | The bar of tabs at the top, and the canvas inside a demo |
| `--card` / `--card-line` | #2a2a2a / #383838 | A card and its 1px edge |

Everything else is grey. Colour comes from the product: the pictures, the films, and the agents' own marks.

## Space

- Every page starts 54px down and 24px in (20 and 16 on a phone), and is at most 1212px wide: `--p-top`, `--p-side`, `--p-max`.
- Inside that are twelve columns with 24px between them. On the home page the words take five, the demo takes twelve, and a feature takes four.
- 14px under the title of the page, 4px under a smaller one, 24px from a heading to its content, 16px between cards, 72px between sections (56 on a phone).

## Parts

- **Card:** flat `--card`, 1px `--card-line`, 10px corners, 20px inside. No grain, glow or shadow.
- **Main button:** white with dark text, one per group. **Other buttons:** grey. 36px high, 44 on a phone, 8px corners.
- **Questions:** a plain list with a line between questions and a plus on the right. No box, no line above the first.
- **Sidebar:** 228px wide, 10px inside. 30px rows with 4px between them, 16px between groups, each word with a capital. Search sits beside the gitfri name, both buttons and the links to us at the bottom. There is no bar over the page on a computer; Settings is in the gitfri menu.
- **The two ways in:** "Use in browser" dark with a line, "Download for Mac" white, 34px high, 10px corners, 12px text, a 17px icon 4px before it.
- **A feature on the home page:** 304px high, 4px inside, the picture on top, its name and one line under it.
- **Icons:** the line icons in `tools/app/icons.json`, 16 to 18px, the colour of quiet text.
- **Tabs:** 12px text, a 12px icon and 4px between them, in every set of tabs and every menu that opens. The one rule is in `system.css`; add a new one to its list. The home icon in the top bar stands alone, without text, and is 18px. Only the phone menu and the settings list on a phone are bigger (15px), because they are rows to tap. Switching never moves the page. Everything behind the tabs takes the height of the longest one.
- **Agent tabs on Connect** are the one bigger set: a round strip, 14px text with a 16px icon and 8px between them, because each is a choice with a logo. On a phone they are a grid of two by two.
- **Demos and films:** open in the player over the page, never in a new tab. Only the demo or film shows. The container is the same size for all of them, and the demo or film fills it: 8px on the sides and below, and a 48px row at the top that belongs to the close button alone, so nothing can ever sit under it.
- **Film cards (`.fcd` in `system.css`, run by `films.js`):** the picture, 16:9 and edge to edge, then a 32px row under it with the time on the left and Play on the right. Beside it a title, one line, and the steps, numbered 01, 02, with a line between them. Nothing sits on top of the picture. Where a step is a moment in the film it is a button that goes there, and it lights up when the film does (`data-t`, in seconds). How it works, demo films and the player all use it.
- **Close buttons:** one look everywhere: 32px, 8px corners, a 16px cross, no fill at rest and a soft grey fill under the pointer. The rule is the `.zpl .x` block in `tools/app/app.css`; add a new close button there.
- **Hover:** a button never changes size. An arrow may grow only in a link that stands on its own.

## Checking

`node tools/check-type.cjs` opens every page at two widths and lists any text whose size isn't in the table. Run it after a change to a page (serve the folder on port 8000 first). Product demos and pictures keep the app's own sizes and are left out.
