---
title: Your vibe coded site looks like everyone else's. Here's how to fix it
description: Lovable, Bolt, v0 and Claude Code all ship the same look by default. A practical guide to making a vibe coded website look like yours, with fixes you can make in an afternoon.
date: 2026-12-15
audience: vibe coders, founders
keyword: vibe coded website design
cover: /img/look/hero-claude-done.webp
---

You can spot it from across the room. Centred hero, a gradient blob behind it, a pill that says "✨ now in beta", three feature cards with emoji icons, a footer with four columns nobody reads.

The vibe coded look. It happens because every AI builder learned from the same million landing pages, and with nothing else to go on, it gives you the average. The good news: you don't need to start over. A handful of deliberate changes makes a site look like a person made it on purpose.

## Step 0: get your site into GitHub

Whatever you built it with, the fixes below are easiest when the code lives in a GitHub repo you own:

- **v0** can push to GitHub, and its projects are Next.js, which gitfri edits today
- **Bolt** has a GitHub button in the project menu
- **Lovable** syncs to GitHub from its settings. Lovable projects are Vite + React, which is the next stack gitfri supports (we're on it right now)
- **Claude Code, Codex, Cursor**: you're already in a repo. Commit and push

Owning the repo also means you're not locked into the tool that made it. That's worth doing anyway.

## Fix 1: pick one accent colour and take the rest away

The most common tell is colour soup: a purple button, a blue link, a green badge, a pink gradient. Pick **one** accent and use it only for the thing you want people to click. Everything else is black, white and a few greys.

If you want warmth, tint the greys slightly (a warm off-white like `#f6f5f1` instead of pure `#ffffff`). It's subtle, and it's the difference between "template" and "brand".

## Fix 2: make the type do the work

Default AI sites set everything in one font at one weight and lean on emoji for personality. Try instead:

- A **real display font** for headings only (a serif, a grotesk with character, something with an opinion), and a plain sans for body text
- **Bigger, shorter headlines.** Eight words, not twenty. "A loaf every Saturday, kept for you" beats "the ultimate subscription platform for artisanal bread lovers"
- A clear scale: display, h1, h2, body, small. Five sizes, no more

## Fix 3: give it room

Vibe coded pages are crowded because the agent fills every gap. Double the space between sections, add generous padding inside cards, and let one thing per screen be the hero. White space is free and it reads as confidence.

## Fix 4: replace the stock moves

Go through the page and remove anything you've seen a hundred times:

- The gradient blob behind the hero
- Emoji as icons (use one icon set, same weight everywhere)
- "Trusted by" logos you don't have yet
- The "✨ new" pill
- Three cards with an icon, a title and two lines of filler

Put back **real things**: a real photo of your product or your people, a real screenshot, a real quote from a real customer, a real number. Specific beats shiny every time.

## Fix 5: write like a person

AI copy has a voice: "unlock", "seamless", "elevate", "empower". Read your page out loud and rewrite anything you wouldn't say to a friend. Short sentences. Say what it does and who it's for. A little humour, if that's you.

## How to make these changes without breaking anything

Here's where vibe coders get stuck: you can prompt "make it less generic" and roll the dice again, or you can open the code and hope. Neither is great.

gitfri gives you a third way. Connect your repo and every page shows up on a canvas, running for real. Click a heading and change its font, size or colour in a design panel, and gitfri rewrites that exact line of your code: a Tailwind class, a CSS rule, a style object. Double-click text to type straight into it. When it's a bigger change, select the section and ask Claude, Codex or Gemini to do it right there, and watch it happen.

![A planner’s site on the gitfri canvas after Claude made the hero warmer, with a phone version next to it and a notice saying what changed](/img/look/hero-claude-done.webp "A vibe coded hero, warmed up: one accent colour, one picture, a short headline")

Everything you change is saved as a draft on gitfri's own branch. Your live site stays exactly as it is until you press Go live, so you can experiment as much as you like and throw away what doesn't work.

## A one-afternoon checklist

1. Push the project to GitHub and open it in gitfri.
2. Set up your theme: one accent, warm greys, two fonts, five text sizes, a few spacing steps.
3. Delete the stock moves (blob, emoji icons, fake logos, filler cards).
4. Swap in one real photo and one real screenshot.
5. Rewrite the hero headline and the first paragraph out loud.
6. Add a phone version of the home page and check it reads well small.
7. Go live.

The result won't be "designed by an agency". It'll be better: it'll look like yours.

## FAQ

### Do I need to know how to code?

No. You change things visually or by asking your agent, and gitfri writes the code. Developers on your team see normal, tidy commits.

### Will this mess up my site?

Nothing reaches your live site until you press Go live. Every change is a draft you can undo, and you can ask a teammate to review first.

### What does it cost?

gitfri is free to start. [See pricing](/#pricing) for the paid plans.
