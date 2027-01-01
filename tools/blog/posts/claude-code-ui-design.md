---
title: How to make Claude Code design like a designer (on your real site)
description: Claude Code writes great code and bland UI. Here's why it happens, and a workflow that gets it designing on your real React, Next.js or HTML site with taste, a design system and a human pointing at things.
date: 2026-12-15
audience: developers, vibe coders, designers
keyword: claude code ui design
cover: /img/look/agent-log.webp
---

You ask Claude Code for a pricing page. It comes back fast, it compiles, the buttons work. And it looks like every other pricing page on the internet: a purple gradient, three cards, one of them "most popular", Inter at 16px everywhere.

That's not Claude being bad at design. It's Claude being blind. This post is about fixing that, on the site you actually ship, not in a throwaway demo.

## Why Claude Code UI looks generic

An agent in a terminal designs with three handicaps:

1. **It can't see the page.** It reads your files and guesses how they'll look. No eyes, no feedback loop, so it plays safe.
2. **It doesn't know your taste.** Unless your colours, type and spacing are written down somewhere it reads, it falls back to the average of the internet. The average of the internet is a purple gradient.
3. **You can't point.** "Make the second card stand out more" is a sentence. In a design tool you'd just click the card. In a terminal you describe it, Claude guesses which card, and you go back and forth.

Every tip you'll read online, from "give it a style guide" to "ask for screenshots", is a workaround for one of those three. So let's fix them properly.

## Step 1: write your design system down where agents read it

Agents follow rules they can read. So give them some:

- Your colours, with names (`primary`, `surface`, `ink`), not just hex codes
- Your type scale (display, h1, body, small) with sizes and weights
- Your spacing steps and corner radius
- A few sentences of taste: "lots of white space, no gradients, one accent colour, buttons are rectangles not pills"

Put it in a `DESIGN.md` or your `CLAUDE.md` / `AGENTS.md`, and keep tokens in a real file (a Tailwind `@theme`, CSS variables, a `tokens.json`). The important part is that the agent uses **names**, not one-off values. `bg-primary` survives a rebrand. `#7c3aed` doesn't.

In gitfri this happens by itself: bring your styles in (from your code, a tokens file or a design-system doc) and gitfri writes `design-system/DESIGN.md` and `tokens.json` into your repo, adds a short "design system" block to `CLAUDE.md` and `AGENTS.md`, and the gitfri MCP hands the same rules to any agent before it designs. When an agent reaches for a raw colour, it gets told which style to use instead.

## Step 2: let it see what it made

The fastest way to better agent UI is a feedback loop: change, look, fix. A human designer does this a hundred times an hour.

You can rig this up with a headless browser and screenshots, and plenty of people do. Or you put the agent on a canvas that draws your real pages. gitfri opens your GitHub repo and shows every page and screen side by side, running for real: your Next.js routes inside their layouts, your HTML pages, your Expo screens as iPhones. When Claude changes a file through the gitfri MCP, the page redraws for everyone looking, and Claude can take a screenshot of what it just did with `get_screenshot` and check its own work.

![The gitfri canvas with Claude fitting the phone version of a website, the agent log on the right listing what Claude, Codex and Gemini did](/img/look/agent-log.webp "Claude working on a real site in gitfri, with the log of what each agent did")

## Step 3: point instead of describing

This one is the biggest quality jump, and the least talked about. Agents are much better when they know exactly which thing you mean.

In gitfri you select the thing (a card, a heading, a whole screen) and ask. The request carries a link to that exact element, with its file and line, so "make this warmer" means *this*, not "some card on the pricing page". In the gitfri Mac app, the built-in terminal goes one further: whatever you have selected on the canvas rides along with every message to Claude Code, so you can click, type "tighter, and drop the shadow", click the next thing, type again.

```
claude mcp add --transport http gitfri https://app.gitfri.com/api/mcp
```

That one line connects Claude Code to gitfri. The [MCP page](/mcp) has the same for Codex, Gemini CLI, Cursor and VS Code.

## Step 4: ask for small, specific changes

The "build me a landing page" prompt is where the purple gradients come from. Design is a hundred small decisions, and agents make better ones when you hand them one or two at a time:

- "The hero headline is too long. Try three versions under eight words, keep our display style."
- "The cards feel cramped. Use the `lg` spacing step between them and inside them."
- "This section has three accent colours. Bring it down to one, use `primary`."
- "Make a phone version of this screen next to it."

Notice each one names a thing, a goal and a constraint from the design system. That's the whole trick.

## Step 5: review it like a pull request (because it is one)

Agent changes should be easy to see and easy to undo. In gitfri, every change Claude makes is a shared draft on gitfri's own branch: your team watches it happen, any step can be taken back with ⌘Z, and the live site doesn't change until someone presses Go live. You can also ask a teammate to review first, with before and after side by side.

That last part matters more than it sounds. People let agents do bigger things when they know nothing ships by accident.

## A 15-minute routine that works

1. Connect your repo to gitfri and open the page you want to improve.
2. Bring in your styles once (or press "use the starter theme" if you have none yet).
3. Connect Claude Code with the line above.
4. Select the section, ask for one change, look, ask for the next.
5. When it looks right, press Go live, or send it for review.

You'll still want a designer's eye for the big moves. But Claude stops being the intern who only knows one template, and starts being a fast pair of hands that knows your brand.

## FAQ

### Can Claude Code design a whole site from scratch?

Yes, and it's decent at structure. It's the polish (rhythm, contrast, restraint) where the loop above makes the difference.

### Does this work with Codex and Gemini too?

Yes. The same rules, canvas and MCP work for Codex, Gemini CLI, Cursor and others. A side-by-side test of all three is coming soon on this blog.

### Do I need to change my code to use gitfri?

No. Nothing to install in your project. gitfri reads the repo as it is and writes normal code back: HTML, CSS, Tailwind classes or style objects, depending on what you already use.
