---
title: what is a design mcp server, and why your agent needs one
description: mcp lets claude, codex, gemini and cursor use real tools instead of guessing. a plain explainer of what a design mcp server does, what to look for, and how to connect one in a line.
date: 2026-12-15
audience: developers, designers, vibe coders
keyword: design mcp server
cover: /img/look/agents-at-work.webp
---

if you use claude code, codex, gemini cli or cursor, you've probably seen "mcp" everywhere lately. this is a plain explainer of what it is, what a **design** mcp server adds, and how to get one running in about a minute.

## mcp in one paragraph

mcp (model context protocol) is a standard way for an ai agent to use tools. an mcp server is a small service that says "here are the things i can do" (read this, change that, take a screenshot), and any agent that speaks mcp can call them. it's like giving your agent apps on its phone: without them it can only talk, with them it can actually do things.

## what a design mcp server does

a coding agent on its own works on files. it can't see your pages, doesn't know your design system, and can't tell which button you mean. a design mcp server gives it those missing senses. a good one lets the agent:

- **read the design**: pages, screens, layers, components and styles, as structured data
- **see the result**: take a screenshot of what it just changed, so it can check its own work
- **follow the design system**: get your colours, type, spacing and components, and the rules for using them
- **know what you mean**: read what you've selected right now, or open a link to an exact element
- **change things safely**: make edits as drafts that people can watch, undo and review
- **talk to the team**: read and reply to comments, add tasks, say when it's done

## the two kinds of design mcp

there are broadly two kinds, and it's worth knowing which you're getting.

**mcp servers for design files.** they connect your agent to a design document: it can read frames and variables, and sometimes draw. useful when the design file is your source of truth. but the design still has to become code later, by someone.

**mcp servers for the real product.** they connect your agent to a canvas that draws your actual code, so a change to the design *is* a change to the code. there's no second step, and nothing to keep in sync. that's the kind gitfri is.

## what the gitfri mcp lets your agent do

gitfri opens your github repo as a shared canvas: html pages, next.js routes, react native screens, plus free design layers for sketching. the gitfri mcp gives agents tools for all of it, including:

- `get_selection`: what you have selected in gitfri, right now ("make *this* warmer" just works)
- `open_link`: open a gitfri link someone pasted, down to one element and its line of code
- `get_design_system`: your styles, components and rules, before the agent designs anything
- `get_design` / `edit_design`: read and change design layers
- `get_page` / `edit_page` and `read_file` / `edit_file`: change website pages and any file in the repo
- `get_screenshot`: see a layer as it's drawn, to check the work
- `get_code`: turn a design screen into a first draft of next.js or react native code
- `get_comments`, `add_comment`, `add_tasks`: work with the team, not around it

![the gitfri canvas while claude and codex work on the same page at the same time, each shown with its own colour](/img/look/agents-at-work.webp "several agents on one canvas, each change visible to everyone")

every change an agent makes is a shared draft on gitfri's own branch. your team sees it happen live, each agent step can be undone with ⌘z, and the live site only changes when a person presses go live. agents never commit to `main` or publish anything themselves.

## connect it in one line

the server lives at `https://app.gitfri.com/api/mcp` and signs you in with your gitfri account the first time.

**claude code**

```
claude mcp add --transport http gitfri https://app.gitfri.com/api/mcp
```

**codex**

```
codex mcp add gitfri --url https://app.gitfri.com/api/mcp
codex mcp login gitfri
```

**gemini cli**

```
gemini mcp add --scope user --transport http gitfri https://app.gitfri.com/api/mcp
```

**claude (web and desktop):** add it as a custom connector, or use the one-click desktop extension. cursor, vs code and windsurf have one-click installs too. all of it is on the [gitfri mcp page](/mcp), and inside the app under the mcp row in the panel.

## what to look for in any design mcp

whichever one you pick, check these five things:

1. **does it work on your real product, or on a copy?** copies drift.
2. **can the agent see what it made?** screenshots or live previews make a huge quality difference.
3. **does it know your design system?** or will it invent colours?
4. **are changes safe?** drafts, undo, review, and no surprise deploys.
5. **can your team watch?** agents working in the open get trusted with bigger jobs.

## faq

### is the gitfri mcp free?

connecting is free, and gitfri itself is free to start. your agent's own plan (claude, chatgpt, gemini) is separate.

### do i need the mac app?

no. the mcp works from any agent. the mac app adds a built-in terminal where claude code and codex see your selection automatically.

### what frameworks does it work with?

html and css, next.js, vite and react, react native with expo, and flutter. more on our [visual editor page](/visual-editor).
