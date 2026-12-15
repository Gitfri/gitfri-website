---
title: how to edit a next.js website without a developer (and without a cms)
description: your company site is built in next.js and every headline change is a ticket. here are your real options as a marketer, from headless cms to visual editing on the code, and how to pick.
date: 2026-12-15
audience: marketers, founders
keyword: edit next.js site without developer
cover: /img/app-twoviews.webp
---

your site is fast, it looks great, and it's built in next.js. which is lovely for your developers and less lovely for you: changing a headline, swapping a photo or adding a landing page for next week's campaign means a ticket, a wait and a "can you just…" on slack.

if that's your week, you have three real options. here they are, honestly.

## option 1: add a headless cms

the classic answer. a developer connects a cms (sanity, contentful, storyblok, prismic, builder.io and friends) and moves the text and images out of the code and into fields you can edit in a dashboard. many of them now have visual editing, so you click on the page and edit in place.

**good for:** blogs, news, product catalogues, anything with lots of repeated content.

**the catch:** someone has to build it. every field, every section type, every page template is modelled by a developer first, and you can only change what they modelled. want to move a section, change a layout or tweak a colour? that's a ticket again. it's also another tool to pay for and another place where content lives.

## option 2: move the marketing site to a no-code builder

some teams move the marketing site to webflow or framer and keep the app in next.js.

**good for:** teams with no developers at all.

**the catch:** now you have two sites, two designs and two sets of components that drift apart. your developers can't reuse what they built, and anything clever (logins, pricing from your database, a shared header with the app) gets hard.

## option 3: edit the next.js code visually

the newer option: a visual editor that works directly on the code in your github repo. you see the real pages, click what you want to change, and the tool rewrites the right line of code. no cms to model, no second site.

this is what gitfri does. connect the repo and every route of your next.js site shows up on one canvas, inside its real layouts, with your real fonts and tailwind theme. then:

- **change text** by double-clicking it and typing
- **change styles** (colour, size, spacing, corners) in a design panel. on tailwind sites, gitfri writes tailwind classes, so your developers get the code they'd have written
- **change a shared header once**, and it changes on every page, because it's one component in one file
- **see every page side by side** at desktop, tablet and phone widths, and drag a page's edge to check what happens in between

![gitfri's split view: a next.js page on the canvas with a heading selected, the matching line highlighted in the code next to it](/img/app-twoviews.webp "click on the page, and the code changes in the same place")

**good for:** teams whose site is already in a repo, who want to change more than text.

**the catch:** it edits what's in the code. if your copy lives in a cms or a database, change it there. and for brand-new page types, you'll still often want a developer (or their ai agent) to set them up.

## "but i'll break production"

this is the real reason marketers don't touch the code, and it's a fair one. so it's worth being clear about how gitfri handles it:

1. **every change is a draft.** it's saved to gitfri's own branch, never straight to the live site.
2. **nothing goes live until someone presses go live.** you see the list of what's waiting and who changed it.
3. **you can ask a developer to review first.** gitfri opens a pull request with a before and after of each page, and they approve it in gitfri or on github.
4. **developers see normal commits.** a headline change is a one-line diff with a plain message, so nobody has to untangle anything.

![the go live menu in gitfri listing three changes waiting to go live, with a go live button and an option to ask a teammate to review first](/img/next/panel-golive.webp "changes wait here until someone presses go live")

in practice teams settle on a simple rule: text and small style changes, go live yourself. new sections and layouts, ask for a review.

## what about landing pages?

campaign landing pages are where waiting on engineering hurts most. with the code-first approach, a developer builds a landing page template once (or you start from an existing page), and then each new campaign page is: duplicate, change the copy and photos, check it on a phone, go live.

if your team uses claude, codex or gemini, you can also ask your agent to do the heavy lifting right on the canvas: "make a landing page for the winter sale using the same sections as the spring one". you watch it build, tweak what you don't like, and nothing ships until you say so.

## so which should you pick?

| your situation | best fit |
| --- | --- |
| hundreds of articles or products, edited daily | a headless cms |
| no developers at all, a simple brochure site | a no-code builder |
| a next.js site in github, and you want to change more than text | visual editing on the code |
| all of the above | a cms for content, visual editing for everything else |

## faq

### does gitfri work with the app router and the pages router?

yes, both. it also works with plain html sites and react native apps built with expo.

### do we need to install anything in our project?

no. there's no gitfri package or format. it reads your repo as it is and writes normal code back.

### what does it cost?

it's free to start. [see pricing](/#pricing) for team plans.
