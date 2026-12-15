---
title: the non-technical founder's guide to changing your own website
description: your site was built by a developer, an agency or an ai, and now it lives in a github repo you're scared to touch. what that actually means, and how to change your own website safely.
date: 2026-12-15
audience: founders, vibe coders
keyword: non-technical founder edit website
cover: /img/next/app-board.webp
---

somewhere along the way your website stopped being a squarespace page you could edit at midnight. a developer rebuilt it, or an agency did, or you vibe coded it with claude over a weekend. it's faster and nicer now. it also lives in something called a "repo", and every time you want to change a sentence you either wait for someone or open a file and pray.

this guide is for you. no jargon you don't need, and a way to make changes yourself without breaking things.

## what "it's in github" actually means

three words, explained:

- **repo (repository):** a folder with all your website's files, plus a full history of every change ever made. that history is the superpower: nothing is ever really lost.
- **branch:** a copy of that folder where you can make changes without touching the real thing. the real thing is usually called `main`.
- **going live (deploying):** when changes are merged into `main`, your hosting (vercel, netlify and so on) rebuilds the site and the world sees it.

so "i'm scared i'll break the site" really means "i'm scared i'll put a mistake into `main`". the fix is a way of working where you never touch `main` directly.

## the safe way to make your own changes

this is how gitfri works, and it's a good model even if you use something else:

1. **you edit a copy, never the live site.** gitfri saves everything you do to its own working branch. you can click around, change things, try ideas. the live site doesn't move.
2. **you see the real thing while you edit.** your actual pages show up on a canvas, running, with your real fonts and photos. not a mockup that might look different later.
3. **you decide when it goes live.** a go live button lists what's waiting ("updated the pricing page · by you"). press it, and only then does `main` change.
4. **you can ask someone to check first.** one click opens a review for your developer, with before and after side by side.
5. **everything can be undone.** every change is in the history. ⌘z works, version history works, and your developer can always roll back.

## what you can change yourself

once your site is open in gitfri, most of the things founders ask developers for are yours:

- headlines, paragraphs, button labels: double-click and type
- colours, font sizes, spacing, corners: pick them in the design panel
- photos: swap them on the page
- links: point a button somewhere else
- a phone version: check every page at phone width and fix what looks cramped
- a whole new section or page: ask your ai agent (claude, codex or gemini) on the canvas, and watch it build

and the things you should probably still hand over: new features with logic in them (sign-ups, payments, dashboards), anything touching your database, and big structural changes. that's fine. the point isn't to replace your developer. it's to stop using them as a typing service.

## working with your developer (or agency)

the best setup we've seen is a simple split:

- **you:** words, pictures, layout tweaks, new landing pages from existing sections
- **them:** new components, features, performance, anything technical
- **together:** a shared board of what's asked, in progress, ready to review and live

gitfri has that board built in. you add "new photo for the team page" or "make the pricing headline punchier", assign it to a person or an agent, and it moves across as it gets done. your developer sees your changes as small, readable commits, not a mystery diff.

![the gitfri board with columns asked, in progress, ready to review and live, holding tasks for teammates, claude and claude code](/img/next/app-board.webp "one board for every change, from asked to live")

## if your site was built with ai

if you vibe coded your site with claude code, lovable, v0 or bolt, you have the same repo, just without a developer to ask. two tips:

- **keep using your agent, but point it.** "make the hero better" gets you a coin flip. selecting the hero on the canvas and asking "shorter headline, our green, more space below" gets you what you want.
- **write your style down once.** colours, fonts, spacing. gitfri keeps it as your design system and hands it to every agent, so new pages stop drifting off-brand.

we wrote a whole post on [making a vibe coded site look like yours](/blog/vibe-coded-website-design).

## start in ten minutes

1. sign in to gitfri with github, google or email.
2. connect your website's repo (if someone else owns it, ask them to add you).
3. open the home page and change one sentence.
4. press go live, or ask your developer to review.

that first sentence you change yourself feels absurdly good. trust us.

## faq

### do i need a github account?

to connect a repo, yes. it's free. you can also start with a sketch in gitfri and push it to a new repo later.

### what if i make a mess?

everything is a draft until you go live, and every change can be undone. your live site is never edited directly.

### what does it cost?

it's free to start. [see pricing](/#pricing).
