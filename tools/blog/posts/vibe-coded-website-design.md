---
title: your vibe coded site looks like everyone else's. here's how to fix it
description: lovable, bolt, v0 and claude code all ship the same look by default. a practical guide to making a vibe coded website look like yours, with fixes you can make in an afternoon.
date: 2026-12-15
audience: vibe coders, founders
keyword: vibe coded website design
cover: /img/look/hero-claude-done.webp
---

you can spot it from across the room. centred hero, a gradient blob behind it, a pill that says "✨ now in beta", three feature cards with emoji icons, a footer with four columns nobody reads.

the vibe coded look. it happens because every ai builder learned from the same million landing pages, and with nothing else to go on, it gives you the average. the good news: you don't need to start over. a handful of deliberate changes makes a site look like a person made it on purpose.

## step 0: get your site into github

whatever you built it with, the fixes below are easiest when the code lives in a github repo you own:

- **v0** can push to github, and its projects are next.js, which gitfri edits today
- **bolt** has a github button in the project menu
- **lovable** syncs to github from its settings. lovable projects are vite + react, which is the next stack gitfri supports (we're on it right now)
- **claude code, codex, cursor**: you're already in a repo. commit and push

owning the repo also means you're not locked into the tool that made it. that's worth doing anyway.

## fix 1: pick one accent colour and take the rest away

the most common tell is colour soup: a purple button, a blue link, a green badge, a pink gradient. pick **one** accent and use it only for the thing you want people to click. everything else is black, white and a few greys.

if you want warmth, tint the greys slightly (a warm off-white like `#f6f5f1` instead of pure `#ffffff`). it's subtle, and it's the difference between "template" and "brand".

## fix 2: make the type do the work

default ai sites set everything in one font at one weight and lean on emoji for personality. try instead:

- a **real display font** for headings only (a serif, a grotesk with character, something with an opinion), and a plain sans for body text
- **bigger, shorter headlines.** eight words, not twenty. "a loaf every saturday, kept for you" beats "the ultimate subscription platform for artisanal bread lovers"
- a clear scale: display, h1, h2, body, small. five sizes, no more

## fix 3: give it room

vibe coded pages are crowded because the agent fills every gap. double the space between sections, add generous padding inside cards, and let one thing per screen be the hero. white space is free and it reads as confidence.

## fix 4: replace the stock moves

go through the page and remove anything you've seen a hundred times:

- the gradient blob behind the hero
- emoji as icons (use one icon set, same weight everywhere)
- "trusted by" logos you don't have yet
- the "✨ new" pill
- three cards with an icon, a title and two lines of filler

put back **real things**: a real photo of your product or your people, a real screenshot, a real quote from a real customer, a real number. specific beats shiny every time.

## fix 5: write like a person

ai copy has a voice: "unlock", "seamless", "elevate", "empower". read your page out loud and rewrite anything you wouldn't say to a friend. short sentences. say what it does and who it's for. a little humour, if that's you.

## how to make these changes without breaking anything

here's where vibe coders get stuck: you can prompt "make it less generic" and roll the dice again, or you can open the code and hope. neither is great.

gitfri gives you a third way. connect your repo and every page shows up on a canvas, running for real. click a heading and change its font, size or colour in a design panel, and gitfri rewrites that exact line of your code: a tailwind class, a css rule, a style object. double-click text to type straight into it. when it's a bigger change, select the section and ask claude, codex or gemini to do it right there, and watch it happen.

![a planner’s site on the gitfri canvas after claude made the hero warmer, with a phone version next to it and a notice saying what changed](/img/look/hero-claude-done.webp "a vibe coded hero, warmed up: one accent colour, one picture, a short headline")

everything you change is saved as a draft on gitfri's own branch. your live site stays exactly as it is until you press go live, so you can experiment as much as you like and throw away what doesn't work.

## a one-afternoon checklist

1. push the project to github and open it in gitfri.
2. set up your theme: one accent, warm greys, two fonts, five text sizes, a few spacing steps.
3. delete the stock moves (blob, emoji icons, fake logos, filler cards).
4. swap in one real photo and one real screenshot.
5. rewrite the hero headline and the first paragraph out loud.
6. add a phone version of the home page and check it reads well small.
7. go live.

the result won't be "designed by an agency". it'll be better: it'll look like yours.

## faq

### do i need to know how to code?

no. you change things visually or by asking your agent, and gitfri writes the code. developers on your team see normal, tidy commits.

### will this mess up my site?

nothing reaches your live site until you press go live. every change is a draft you can undo, and you can ask a teammate to review first.

### what does it cost?

gitfri is free to start. [see pricing](/#pricing) for the paid plans.
