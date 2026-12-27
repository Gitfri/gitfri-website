---
title: designing in code in 2026: what designers actually need to know
description: "production-ready" is turning into a design deliverable. you don't need to learn to code, but you do need to design on it. tokens, components, real breakpoints and agents, explained for designers.
date: 2026-12-15
audience: designers, developers
keyword: designing in code
cover: /img/look/device.webp
---

the question used to be "should designers learn to code?". in 2026 it's quietly become a different one: the thing you design and the thing that ships are moving closer together, and agents are writing a lot of the code in between. so where does that leave a designer?

short version: you don't need to become a developer. you do need to design **in the material you ship**. here's what that means in practice.

## why "design in code" is suddenly everywhere

three things happened at once:

1. **agents write front-end code fast.** claude code, codex and friends turn a description into a working page in minutes. the bottleneck moved from "building it" to "deciding what good looks like".
2. **handoff got expensive.** when a page can be built in minutes, spending days on a pixel-perfect mockup that then gets rebuilt (slightly wrong) feels backwards.
3. **teams want one source of truth.** two versions of the product, one in a design file and one in the repo, always drift. the repo always wins, because it's the one customers use.

so more teams want designers working on the real thing. the good news: that doesn't mean a text editor.

## what designers need to know (and what they don't)

**you don't need:** to write react, set up a build, understand webpack or memorise css.

**you do need to understand these five ideas, because they're how the real product is built:**

### 1. tokens, not values

in code, colours, spacing, radii and type sizes are named once (`primary`, `space-md`, `radius-lg`, `text-h2`) and used everywhere. change the token, and the whole product follows. designing with tokens is the single habit that makes your work survive contact with code. if you pick `#146ef4` by eye, someone has to translate it. if you pick `primary`, nobody does.

### 2. components with props

a button in code isn't a drawing, it's a component with **properties**: size, variant, disabled, with an icon or without. designing a component means deciding those properties and how each one looks. if you've built variants in a design tool, you already think this way.

### 3. layout is rules, not positions

real pages are laid out with rules (rows, columns, gaps, padding, "fill" or "hug") so they adapt to content and screen size. auto layout in design tools is the same idea. designs built from rules translate to code cleanly. designs built from absolute positions get rebuilt from scratch.

### 4. breakpoints are real, and in between matters

a website isn't three artboards. it's every width from 320 to 2560 pixels. the useful question is "what happens between the tablet and the desktop version?", and you can only answer it by resizing the real page.

### 5. states and content

hover, focus, loading, empty, error, the very long name, the missing photo. code has to handle all of them. designers who think about them up front save everyone a week.

## what designing in code looks like day to day

there are a few ways to work like this. some designers do learn enough html and css to tweak things themselves, others pair with agents in a terminal. we built gitfri for a third way: a design canvas that **is** the code.

you connect a github repo and every page and screen shows up on the canvas, running for real. it feels like a design tool (layers, an inspector, auto layout, components, styles, comments, live cursors), but when you change the gap between two cards, gitfri changes the gap in the code. for bigger explorations, choose move freely and push things around, then put the changes back into the code when you're happy.

![the gitfri canvas showing the same page in device frames for phone, tablet and laptop](/img/look/device.webp "one page, every screen size, all of it the real code")

your design system lives there too: styles with light and dark values, components with variants, written into the repo as a `DESIGN.md` and a tokens file that every agent reads before it designs.

## where agents fit in

agents are very good at volume (ten variations, a phone version, the boring states) and not yet great at taste. so the designer's job shifts towards:

- **setting the rules**: tokens, components and a few paragraphs of "how we design"
- **directing**: selecting a thing and asking for a specific change, instead of drawing every option yourself
- **judging**: picking the best version, fixing the last 10%, saying no

that's a lot closer to art direction than to pixel pushing. many designers find it more fun.

## a gentle way to start

1. pick one real page of your product, not a new feature.
2. open it on a canvas that edits the code (gitfri is free to start).
3. bring in the styles your developers already use, so you're designing with their tokens.
4. make three small improvements: spacing, type, one colour. go live, or ask a developer to review.
5. next week, try directing an agent to make a phone version, and judge it.

you'll learn more about how your product is really built in that hour than in a month of handoff meetings.

## faq

### do i have to give up my design tool?

no. plenty of teams still sketch and explore in their usual tool, and design the shipping version on the code. the [figma to code page](/figma-to-code) covers bringing existing designs across.

### will developers let designers edit the code?

when every change is a small, readable commit on its own branch, reviewed before it goes live, most developers are delighted. it's one less ticket.

### what can gitfri open today?

html and css sites, next.js, vite and react, react native apps built with expo, and flutter apps.
