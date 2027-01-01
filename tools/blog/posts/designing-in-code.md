---
title: Designing in code in 2026: what designers actually need to know
description: "Production-ready" is turning into a design deliverable. You don't need to learn to code, but you do need to design on it. Tokens, components, real breakpoints and agents, explained for designers.
date: 2026-12-15
audience: designers, developers
keyword: designing in code
cover: /img/look/device.webp
---

The question used to be "should designers learn to code?". In 2026 it's quietly become a different one: the thing you design and the thing that ships are moving closer together, and agents are writing a lot of the code in between. So where does that leave a designer?

Short version: you don't need to become a developer. You do need to design **in the material you ship**. Here's what that means in practice.

## Why "design in code" is suddenly everywhere

Three things happened at once:

1. **Agents write front-end code fast.** Claude Code, Codex and friends turn a description into a working page in minutes. The bottleneck moved from "building it" to "deciding what good looks like".
2. **Handoff got expensive.** When a page can be built in minutes, spending days on a pixel-perfect mockup that then gets rebuilt (slightly wrong) feels backwards.
3. **Teams want one source of truth.** Two versions of the product, one in a design file and one in the repo, always drift. The repo always wins, because it's the one customers use.

So more teams want designers working on the real thing. The good news: that doesn't mean a text editor.

## What designers need to know (and what they don't)

**You don't need:** to write React, set up a build, understand webpack or memorise CSS.

**You do need to understand these five ideas, because they're how the real product is built:**

### 1. Tokens, not values

In code, colours, spacing, radii and type sizes are named once (`primary`, `space-md`, `radius-lg`, `text-h2`) and used everywhere. Change the token, and the whole product follows. Designing with tokens is the single habit that makes your work survive contact with code. If you pick `#146ef4` by eye, someone has to translate it. If you pick `primary`, nobody does.

### 2. Components with props

A button in code isn't a drawing, it's a component with **properties**: size, variant, disabled, with an icon or without. Designing a component means deciding those properties and how each one looks. If you've built variants in a design tool, you already think this way.

### 3. Layout is rules, not positions

Real pages are laid out with rules (rows, columns, gaps, padding, "fill" or "hug") so they adapt to content and screen size. Auto layout in design tools is the same idea. Designs built from rules translate to code cleanly. Designs built from absolute positions get rebuilt from scratch.

### 4. Breakpoints are real, and in between matters

A website isn't three artboards. It's every width from 320 to 2560 pixels. The useful question is "what happens between the tablet and the desktop version?", and you can only answer it by resizing the real page.

### 5. States and content

Hover, focus, loading, empty, error, the very long name, the missing photo. Code has to handle all of them. Designers who think about them up front save everyone a week.

## What designing in code looks like day to day

There are a few ways to work like this. Some designers do learn enough HTML and CSS to tweak things themselves, others pair with agents in a terminal. We built gitfri for a third way: a design canvas that **is** the code.

You connect a GitHub repo and every page and screen shows up on the canvas, running for real. It feels like a design tool (layers, an inspector, auto layout, components, styles, comments, live cursors), but when you change the gap between two cards, gitfri changes the gap in the code. For bigger explorations, choose Move freely and push things around, then put the changes back into the code when you're happy.

![The gitfri canvas showing the same page in device frames for phone, tablet and laptop](/img/look/device.webp "One page, every screen size, all of it the real code")

Your design system lives there too: styles with light and dark values, components with variants, written into the repo as a `DESIGN.md` and a tokens file that every agent reads before it designs.

## Where agents fit in

Agents are very good at volume (ten variations, a phone version, the boring states) and not yet great at taste. So the designer's job shifts towards:

- **Setting the rules**: tokens, components and a few paragraphs of "how we design"
- **Directing**: selecting a thing and asking for a specific change, instead of drawing every option yourself
- **Judging**: picking the best version, fixing the last 10%, saying no

That's a lot closer to art direction than to pixel pushing. Many designers find it more fun.

## A gentle way to start

1. Pick one real page of your product, not a new feature.
2. Open it on a canvas that edits the code (gitfri is free to start).
3. Bring in the styles your developers already use, so you're designing with their tokens.
4. Make three small improvements: spacing, type, one colour. Go live, or ask a developer to review.
5. Next week, try directing an agent to make a phone version, and judge it.

You'll learn more about how your product is really built in that hour than in a month of handoff meetings.

## FAQ

### Do I have to give up my design tool?

No. Plenty of teams still sketch and explore in their usual tool, and design the shipping version on the code. The [Figma to code page](/figma-to-code) covers bringing existing designs across.

### Will developers let designers edit the code?

When every change is a small, readable commit on its own branch, reviewed before it goes live, most developers are delighted. It's one less ticket.

### What can gitfri open today?

HTML and CSS sites, Next.js, Vite and React, React Native apps built with Expo, and Flutter apps.
