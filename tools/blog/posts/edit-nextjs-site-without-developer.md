---
title: How to edit a Next.js website without a developer (and without a CMS)
description: Your company site is built in Next.js and every headline change is a ticket. Here are your real options as a marketer, from headless CMS to visual editing on the code, and how to pick.
date: 2026-12-15
audience: marketers, founders
keyword: edit next.js site without developer
cover: /img/look/split.webp
---

Your site is fast, it looks great, and it's built in Next.js. Which is lovely for your developers and less lovely for you: changing a headline, swapping a photo or adding a landing page for next week's campaign means a ticket, a wait and a "can you just…" on Slack.

If that's your week, you have three real options. Here they are, honestly.

## Option 1: add a headless CMS

The classic answer. A developer connects a CMS (Sanity, Contentful, Storyblok, Prismic, Builder.io and friends) and moves the text and images out of the code and into fields you can edit in a dashboard. Many of them now have visual editing, so you click on the page and edit in place.

**Good for:** blogs, news, product catalogues, anything with lots of repeated content.

**The catch:** someone has to build it. Every field, every section type, every page template is modelled by a developer first, and you can only change what they modelled. Want to move a section, change a layout or tweak a colour? That's a ticket again. It's also another tool to pay for and another place where content lives.

## Option 2: move the marketing site to a no-code builder

Some teams move the marketing site to Webflow or Framer and keep the app in Next.js.

**Good for:** teams with no developers at all.

**The catch:** now you have two sites, two designs and two sets of components that drift apart. Your developers can't reuse what they built, and anything clever (logins, pricing from your database, a shared header with the app) gets hard.

## Option 3: edit the Next.js code visually

The newer option: a visual editor that works directly on the code in your GitHub repo. You see the real pages, click what you want to change, and the tool rewrites the right line of code. No CMS to model, no second site.

This is what gitfri does. Connect the repo and every route of your Next.js site shows up on one canvas, inside its real layouts, with your real fonts and Tailwind theme. Then:

- **Change text** by double-clicking it and typing
- **Change styles** (colour, size, spacing, corners) in a design panel. On Tailwind sites, gitfri writes Tailwind classes, so your developers get the code they'd have written
- **Change a shared header once**, and it changes on every page, because it's one component in one file
- **See every page side by side** at desktop, tablet and phone widths, and drag a page's edge to check what happens in between

![gitfri's split view: a Next.js page on the canvas with a heading selected, the matching line highlighted in the code next to it](/img/look/split.webp "Click on the page, and the code changes in the same place")

**Good for:** teams whose site is already in a repo, who want to change more than text.

**The catch:** it edits what's in the code. If your copy lives in a CMS or a database, change it there. And for brand-new page types, you'll still often want a developer (or their AI agent) to set them up.

## "But I'll break production"

This is the real reason marketers don't touch the code, and it's a fair one. So it's worth being clear about how gitfri handles it:

1. **Every change is a draft.** It's saved to gitfri's own branch, never straight to the live site.
2. **Nothing goes live until someone presses Go live.** You see the list of what's waiting and who changed it.
3. **You can ask a developer to review first.** gitfri opens a pull request with a before and after of each page, and they approve it in gitfri or on GitHub.
4. **Developers see normal commits.** A headline change is a one-line diff with a plain message, so nobody has to untangle anything.

![The Go live menu in gitfri listing three changes waiting to go live, with a Go live button and an option to ask a teammate to review first](/img/look/panel-golive.webp "Changes wait here until someone presses Go live")

In practice teams settle on a simple rule: text and small style changes, go live yourself. New sections and layouts, ask for a review.

## What about landing pages?

Campaign landing pages are where waiting on engineering hurts most. With the code-first approach, a developer builds a landing page template once (or you start from an existing page), and then each new campaign page is: duplicate, change the copy and photos, check it on a phone, go live.

If your team uses Claude, Codex or Gemini, you can also ask your agent to do the heavy lifting right on the canvas: "make a landing page for the winter sale using the same sections as the spring one". You watch it build, tweak what you don't like, and nothing ships until you say so.

## So which should you pick?

| Your situation | Best fit |
| --- | --- |
| Hundreds of articles or products, edited daily | A headless CMS |
| No developers at all, a simple brochure site | A no-code builder |
| A Next.js site in GitHub, and you want to change more than text | Visual editing on the code |
| All of the above | A CMS for content, visual editing for everything else |

## FAQ

### Does gitfri work with the App Router and the Pages Router?

Yes, both. It also works with plain HTML sites and React Native apps built with Expo.

### Do we need to install anything in our project?

No. There's no gitfri package or format. It reads your repo as it is and writes normal code back.

### What does it cost?

It's free to start. [See pricing](/#pricing) for team plans.
