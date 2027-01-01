---
title: The non-technical founder's guide to changing your own website
description: Your site was built by a developer, an agency or an AI, and now it lives in a GitHub repo you're scared to touch. What that actually means, and how to change your own website safely.
date: 2026-12-15
audience: founders, vibe coders
keyword: non-technical founder edit website
cover: /img/look/board.webp
---

Somewhere along the way your website stopped being a Squarespace page you could edit at midnight. A developer rebuilt it, or an agency did, or you vibe coded it with Claude over a weekend. It's faster and nicer now. It also lives in something called a "repo", and every time you want to change a sentence you either wait for someone or open a file and pray.

This guide is for you. No jargon you don't need, and a way to make changes yourself without breaking things.

## What "it's in GitHub" actually means

Three words, explained:

- **Repo (repository):** a folder with all your website's files, plus a full history of every change ever made. That history is the superpower: nothing is ever really lost.
- **Branch:** a copy of that folder where you can make changes without touching the real thing. The real thing is usually called `main`.
- **Going live (deploying):** when changes are merged into `main`, your hosting (Vercel, Netlify and so on) rebuilds the site and the world sees it.

So "I'm scared I'll break the site" really means "I'm scared I'll put a mistake into `main`". The fix is a way of working where you never touch `main` directly.

## The safe way to make your own changes

This is how gitfri works, and it's a good model even if you use something else:

1. **You edit a copy, never the live site.** gitfri saves everything you do to its own working branch. You can click around, change things, try ideas. The live site doesn't move.
2. **You see the real thing while you edit.** Your actual pages show up on a canvas, running, with your real fonts and photos. Not a mockup that might look different later.
3. **You decide when it goes live.** A Go live button lists what's waiting ("updated the pricing page · by you"). Press it, and only then does `main` change.
4. **You can ask someone to check first.** One click opens a review for your developer, with before and after side by side.
5. **Everything can be undone.** Every change is in the history. ⌘Z works, version history works, and your developer can always roll back.

## What you can change yourself

Once your site is open in gitfri, most of the things founders ask developers for are yours:

- Headlines, paragraphs, button labels: double-click and type
- Colours, font sizes, spacing, corners: pick them in the design panel
- Photos: swap them on the page
- Links: point a button somewhere else
- A phone version: check every page at phone width and fix what looks cramped
- A whole new section or page: ask your AI agent (Claude, Codex or Gemini) on the canvas, and watch it build

And the things you should probably still hand over: new features with logic in them (sign-ups, payments, dashboards), anything touching your database, and big structural changes. That's fine. The point isn't to replace your developer. It's to stop using them as a typing service.

## Working with your developer (or agency)

The best setup we've seen is a simple split:

- **You:** words, pictures, layout tweaks, new landing pages from existing sections
- **Them:** new components, features, performance, anything technical
- **Together:** a shared board of what's asked, in progress, ready to review and live

gitfri has that board built in. You add "new photo for the team page" or "make the pricing headline punchier", assign it to a person or an agent, and it moves across as it gets done. Your developer sees your changes as small, readable commits, not a mystery diff.

![The gitfri board with columns asked, in progress, ready to review and live, holding tasks for teammates, Claude and Claude Code](/img/look/board.webp "One board for every change, from asked to live")

## If your site was built with AI

If you vibe coded your site with Claude Code, Lovable, v0 or Bolt, you have the same repo, just without a developer to ask. Two tips:

- **Keep using your agent, but point it.** "Make the hero better" gets you a coin flip. Selecting the hero on the canvas and asking "shorter headline, our green, more space below" gets you what you want.
- **Write your style down once.** Colours, fonts, spacing. gitfri keeps it as your design system and hands it to every agent, so new pages stop drifting off-brand.

We wrote a whole post on [making a vibe coded site look like yours](/blog/vibe-coded-website-design).

## Start in ten minutes

1. Sign in to gitfri with GitHub, Google or email.
2. Connect your website's repo (if someone else owns it, ask them to add you).
3. Open the home page and change one sentence.
4. Press Go live, or ask your developer to review.

That first sentence you change yourself feels absurdly good. Trust us.

## FAQ

### Do I need a GitHub account?

To connect a repo, yes. It's free. You can also start with a sketch in gitfri and push it to a new repo later.

### What if I make a mess?

Everything is a draft until you go live, and every change can be undone. Your live site is never edited directly.

### What does it cost?

It's free to start. [See pricing](/#pricing).
