---
title: What is a design MCP server, and why your agent needs one
description: MCP lets Claude, Codex, Gemini and Cursor use real tools instead of guessing. A plain explainer of what a design MCP server does, what to look for, and how to connect one in a line.
date: 2026-12-15
audience: developers, designers, vibe coders
keyword: design mcp server
cover: /img/look/agents-at-work.webp
---

If you use Claude Code, Codex, Gemini CLI or Cursor, you've probably seen "MCP" everywhere lately. This is a plain explainer of what it is, what a **design** MCP server adds, and how to get one running in about a minute.

## MCP in one paragraph

MCP (model context protocol) is a standard way for an AI agent to use tools. An MCP server is a small service that says "here are the things I can do" (read this, change that, take a screenshot), and any agent that speaks MCP can call them. It's like giving your agent apps on its phone: without them it can only talk, with them it can actually do things.

## What a design MCP server does

A coding agent on its own works on files. It can't see your pages, doesn't know your design system, and can't tell which button you mean. A design MCP server gives it those missing senses. A good one lets the agent:

- **Read the design**: pages, screens, layers, components and styles, as structured data
- **See the result**: take a screenshot of what it just changed, so it can check its own work
- **Follow the design system**: get your colours, type, spacing and components, and the rules for using them
- **Know what you mean**: read what you've selected right now, or open a link to an exact element
- **Change things safely**: make edits as drafts that people can watch, undo and review
- **Talk to the team**: read and reply to comments, add tasks, say when it's done

## The two kinds of design MCP

There are broadly two kinds, and it's worth knowing which you're getting.

**MCP servers for design files.** They connect your agent to a design document: it can read frames and variables, and sometimes draw. Useful when the design file is your source of truth. But the design still has to become code later, by someone.

**MCP servers for the real product.** They connect your agent to a canvas that draws your actual code, so a change to the design *is* a change to the code. There's no second step, and nothing to keep in sync. That's the kind gitfri is.

## What the gitfri MCP lets your agent do

gitfri opens your GitHub repo as a shared canvas: HTML pages, Next.js routes, React Native screens, plus free design layers for sketching. The gitfri MCP gives agents tools for all of it, including:

- `get_selection`: what you have selected in gitfri, right now ("make *this* warmer" just works)
- `open_link`: open a gitfri link someone pasted, down to one element and its line of code
- `get_design_system`: your styles, components and rules, before the agent designs anything
- `get_design` / `edit_design`: read and change design layers
- `get_page` / `edit_page` and `read_file` / `edit_file`: change website pages and any file in the repo
- `get_screenshot`: see a layer as it's drawn, to check the work
- `get_code`: turn a design screen into a first draft of Next.js or React Native code
- `get_comments`, `add_comment`, `add_tasks`: work with the team, not around it

![The gitfri canvas while Claude and Codex work on the same page at the same time, each shown with its own colour](/img/look/agents-at-work.webp "Several agents on one canvas, each change visible to everyone")

Every change an agent makes is a shared draft on gitfri's own branch. Your team sees it happen live, each agent step can be undone with ⌘Z, and the live site only changes when a person presses Go live. Agents never commit to `main` or publish anything themselves.

## Connect it in one line

The server lives at `https://app.gitfri.com/api/mcp` and signs you in with your gitfri account the first time.

**Claude Code**

```
claude mcp add --transport http gitfri https://app.gitfri.com/api/mcp
```

**Codex**

```
codex mcp add gitfri --url https://app.gitfri.com/api/mcp
codex mcp login gitfri
```

**Gemini CLI**

```
gemini mcp add --scope user --transport http gitfri https://app.gitfri.com/api/mcp
```

**Claude (web and desktop):** add it as a custom connector, or use the one-click desktop extension. Cursor, VS Code and Windsurf have one-click installs too. All of it is on the [gitfri MCP page](/mcp), and inside the app under the MCP row in the panel.

## What to look for in any design MCP

Whichever one you pick, check these five things:

1. **Does it work on your real product, or on a copy?** Copies drift.
2. **Can the agent see what it made?** Screenshots or live previews make a huge quality difference.
3. **Does it know your design system?** Or will it invent colours?
4. **Are changes safe?** Drafts, undo, review, and no surprise deploys.
5. **Can your team watch?** Agents working in the open get trusted with bigger jobs.

## FAQ

### Is the gitfri MCP free?

Connecting is free, and gitfri itself is free to start. Your agent's own plan (Claude, ChatGPT, Gemini) is separate.

### Do I need the Mac app?

No. The MCP works from any agent. The Mac app adds a built-in terminal where Claude Code and Codex see your selection automatically.

### What frameworks does it work with?

HTML and CSS, Next.js, Vite and React, React Native with Expo, and Flutter. More on our [visual editor page](/visual-editor).
