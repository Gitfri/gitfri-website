---
title: how to make claude code design like a designer (on your real site)
description: claude code writes great code and bland ui. here's why it happens, and a workflow that gets it designing on your real react, next.js or html site with taste, a design system and a human pointing at things.
date: 2026-12-15
audience: developers, vibe coders, designers
keyword: claude code ui design
cover: /img/look/agent-log.webp
---

you ask claude code for a pricing page. it comes back fast, it compiles, the buttons work. and it looks like every other pricing page on the internet: a purple gradient, three cards, one of them "most popular", inter at 16px everywhere.

that's not claude being bad at design. it's claude being blind. this post is about fixing that, on the site you actually ship, not in a throwaway demo.

## why claude code ui looks generic

an agent in a terminal designs with three handicaps:

1. **it can't see the page.** it reads your files and guesses how they'll look. no eyes, no feedback loop, so it plays safe.
2. **it doesn't know your taste.** unless your colours, type and spacing are written down somewhere it reads, it falls back to the average of the internet. the average of the internet is a purple gradient.
3. **you can't point.** "make the second card stand out more" is a sentence. in a design tool you'd just click the card. in a terminal you describe it, claude guesses which card, and you go back and forth.

every tip you'll read online, from "give it a style guide" to "ask for screenshots", is a workaround for one of those three. so let's fix them properly.

## step 1: write your design system down where agents read it

agents follow rules they can read. so give them some:

- your colours, with names (`primary`, `surface`, `ink`), not just hex codes
- your type scale (display, h1, body, small) with sizes and weights
- your spacing steps and corner radius
- a few sentences of taste: "lots of white space, no gradients, one accent colour, buttons are rectangles not pills"

put it in a `DESIGN.md` or your `CLAUDE.md` / `AGENTS.md`, and keep tokens in a real file (a tailwind `@theme`, css variables, a `tokens.json`). the important part is that the agent uses **names**, not one-off values. `bg-primary` survives a rebrand. `#7c3aed` doesn't.

in gitfri this happens by itself: bring your styles in (from your code, a tokens file or a design-system doc) and gitfri writes `design-system/DESIGN.md` and `tokens.json` into your repo, adds a short "design system" block to `CLAUDE.md` and `AGENTS.md`, and the gitfri mcp hands the same rules to any agent before it designs. when an agent reaches for a raw colour, it gets told which style to use instead.

## step 2: let it see what it made

the fastest way to better agent ui is a feedback loop: change, look, fix. a human designer does this a hundred times an hour.

you can rig this up with a headless browser and screenshots, and plenty of people do. or you put the agent on a canvas that draws your real pages. gitfri opens your github repo and shows every page and screen side by side, running for real: your next.js routes inside their layouts, your html pages, your expo screens as iphones. when claude changes a file through the gitfri mcp, the page redraws for everyone looking, and claude can take a screenshot of what it just did with `get_screenshot` and check its own work.

![the gitfri canvas with claude laying out the plans section of a bakery website, the agent log on the right listing what claude, codex and claude code did](/img/look/agent-log.webp "claude working on a real site in gitfri, with the log of what each agent did")

## step 3: point instead of describing

this one is the biggest quality jump, and the least talked about. agents are much better when they know exactly which thing you mean.

in gitfri you select the thing (a card, a heading, a whole screen) and ask. the request carries a link to that exact element, with its file and line, so "make this warmer" means *this*, not "some card on the pricing page". in the gitfri mac app, the built-in terminal goes one further: whatever you have selected on the canvas rides along with every message to claude code, so you can click, type "tighter, and drop the shadow", click the next thing, type again.

```
claude mcp add --transport http gitfri https://app.gitfri.com/api/mcp
```

that one line connects claude code to gitfri. the [mcp page](/mcp) has the same for codex, gemini cli, cursor and vs code.

## step 4: ask for small, specific changes

the "build me a landing page" prompt is where the purple gradients come from. design is a hundred small decisions, and agents make better ones when you hand them one or two at a time:

- "the hero headline is too long. try three versions under eight words, keep our display style."
- "the cards feel cramped. use the `lg` spacing step between them and inside them."
- "this section has three accent colours. bring it down to one, use `primary`."
- "make a phone version of this screen next to it."

notice each one names a thing, a goal and a constraint from the design system. that's the whole trick.

## step 5: review it like a pull request (because it is one)

agent changes should be easy to see and easy to undo. in gitfri, every change claude makes is a shared draft on gitfri's own branch: your team watches it happen, any step can be taken back with ⌘z, and the live site doesn't change until someone presses go live. you can also ask a teammate to review first, with before and after side by side.

that last part matters more than it sounds. people let agents do bigger things when they know nothing ships by accident.

## a 15-minute routine that works

1. connect your repo to gitfri and open the page you want to improve.
2. bring in your styles once (or press "use the starter theme" if you have none yet).
3. connect claude code with the line above.
4. select the section, ask for one change, look, ask for the next.
5. when it looks right, press go live, or send it for review.

you'll still want a designer's eye for the big moves. but claude stops being the intern who only knows one template, and starts being a fast pair of hands that knows your brand.

## faq

### can claude code design a whole site from scratch?

yes, and it's decent at structure. it's the polish (rhythm, contrast, restraint) where the loop above makes the difference.

### does this work with codex and gemini too?

yes. the same rules, canvas and mcp work for codex, gemini cli, cursor and others. a side-by-side test of all three is coming soon on this blog.

### do i need to change my code to use gitfri?

no. nothing to install in your project. gitfri reads the repo as it is and writes normal code back: html, css, tailwind classes or style objects, depending on what you already use.
