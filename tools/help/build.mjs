// Builds the help center: help/index.html and one help/<slug>.html per guide.
// Run from the website repo:  node tools/help/build.mjs
// Content: guides.json (synced from the app's Learn guides, see sync.mjs) + extras.json (website-only tips and videos).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { loadPosts } from "../blog/posts.mjs";
// the site's header and footer, shared with the other pages (tools/site/restyle.py)
const SITE_HEAD = readFileSync(new URL("../site/header.html", import.meta.url), "utf8").trim().replace('<a href="/help">', '<a href="/help" aria-current="page">');
const SITE_FOOT = readFileSync(new URL("../site/footer.html", import.meta.url), "utf8").trim();

const read = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), "utf8"));
const { categories, guides } = read("./guides.json");
const extras = read("./extras.json");
const OUT = new URL("../../help/", import.meta.url);
const APP = "https://app.gitfri.com";

// Sentence case, like the app (gitfri itself stays lowercase). App text is escaped; extras are our own html.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lc = (s) => String(s).toLowerCase();
const t = (s) => esc(s).replace(/'/g, "’");
const catSlug = (c) => lc(c).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const extra = (slug) => extras.guides[slug] ?? {};

for (const g of guides) if (!categories.includes(g.category)) throw new Error(`${g.slug}: unknown category ${g.category}`);
for (const slug of Object.keys(extras.guides)) if (!guides.some((g) => g.slug === slug)) throw new Error(`extras.json: no guide called ${slug}`);

const head = ({ title, description, path, type = "article", ld = null }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="https://www.gitfri.com${path}">
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<meta name="theme-color" content="#181818">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="gitfri">
<meta property="og:url" content="https://www.gitfri.com${path}">
<meta property="og:image" content="https://www.gitfri.com/brand/og-gitfri-0101.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="https://www.gitfri.com/brand/og-gitfri-0101.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<link rel="stylesheet" href="/help.css">
<script src="/in.js"></script>
<link rel="stylesheet" href="/kit.css">
<link rel="stylesheet" href="/system.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n` : ""}<!-- Vercel Web Analytics: cookieless page views, served from our own domain -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
${SITE_HEAD}
`;

const foot = `${SITE_FOOT}
</body>
</html>
`;

const stuck = `<section class="stuck">
<h2>Still stuck?</h2>
<p>Email <a href="mailto:hello@gitfri.com?subject=help">hello@gitfri.com</a>. A real person answers, usually within two working days. Or poke around <a href="/support">support</a> for the usual questions.</p>
<p>Or <a href="https://discord.gg/KmukUEWfgh" rel="noopener">come hang out on Discord</a>. Ask the community, show off what you made, heckle the founders (nicely).</p>
</section>`;

// a clip or a picture: "f/name" is a feature clip (video/f), anything else is a path. a clip gets its poster, and its alt from the features page
const FEATURES = readFileSync(new URL("../../features.html", import.meta.url), "utf8");
const altOf = (n) => FEATURES.match(new RegExp(`data-clip="${n}" data-alt="([^"]*)"`))?.[1] ?? "";
const poster = (p) => (p.startsWith("f/") ? `/video/${p}.webp` : p);
const media = (p, title) => {
  const clip = p.startsWith("f/"), src = clip ? `/video/${p}.mp4` : p;
  if (!src.endsWith(".mp4")) return `<figure class="hshow"><img src="${src}" alt="${t(title)}" loading="lazy" decoding="async"></figure>`;
  const still = clip ? `/video/${p}.webp` : src.replace(/\.mp4$/, src.startsWith("/app/") ? ".webp" : ".jpg");
  return `<figure class="hshow"><video data-loop muted loop playsinline preload="none" poster="${still}" src="${src}" aria-label="${(clip && altOf(p.slice(2))) || t(title)}"></video></figure>`;
};
const card = (g) => `<a class="hcard" href="/help/${g.slug}" data-guide data-cat="${catSlug(g.category)}" data-search="${lc(t([g.title, g.blurb, g.category, ...g.steps.flatMap((s) => [s.title, s.body])].join(" ")))}">
<img src="${poster(extra(g.slug).pic)}" alt="" loading="lazy" decoding="async">
<span class="hcard-t">${t(g.title)}</span>
<span class="hcard-b">${t(g.blurb)}</span>
</a>`;

const keys = (ks) => (ks?.length ? ` <span class="keys">${ks.map((k) => `<kbd>${esc(k)}</kbd>`).join("")}</span>` : "");

const film = (v) => `<figure class="film">
<video controls playsinline preload="none" poster="${v.poster}" width="1440" height="810" aria-label="Video: ${esc(v.label)}"><source src="${v.src}" type="video/mp4"></video>
</figure>`;

function articlePage(g, i) {
  const x = extra(g.slug);
  const prev = guides[(i - 1 + guides.length) % guides.length];
  const next = guides[(i + 1) % guides.length];
  const others = guides.filter((o) => o.category === g.category && o.slug !== g.slug);
  const description = esc(g.blurb);
  const url = `https://www.gitfri.com/help/${g.slug}`;
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "TechArticle", headline: g.title, description: g.blurb, url, inLanguage: "en", about: "gitfri", timeRequired: `PT${g.minutes}M`,
      publisher: { "@id": "https://www.gitfri.com/#org" }, isPartOf: { "@type": "WebSite", "@id": "https://www.gitfri.com/#site" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "gitfri", item: "https://www.gitfri.com/" },
      { "@type": "ListItem", position: 2, name: "Help", item: "https://www.gitfri.com/help" },
      { "@type": "ListItem", position: 3, name: g.title, item: url } ] } ] };
  return `${head({ title: `${t(g.title)} · gitfri help`, description, path: `/help/${g.slug}`, ld })}<main class="help-article">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/help">Help</a><span>/</span><a href="/help#${catSlug(g.category)}">${t(g.category)}</a></nav>
<h1>${t(g.title)}</h1>
<p class="lead">${t(g.blurb)}</p>
<div class="hbody"><div class="hmain">
${x.video ? film(x.video) : ""}
<ol class="steps">
${g.steps.map((s, n) => `<li id="step-${n + 1}"><span class="n">${n + 1}</span><div><h2>${t(s.title)}${keys(s.keys)}</h2><p>${t(s.body)}</p>${x.show?.[n] ? media(x.show[n], s.title) : ""}</div></li>`).join("\n")}
</ol>
${x.more?.length ? `<h2>Good to know</h2>\n<ul class="tips">\n${x.more.map((m) => `<li>${m}</li>`).join("\n")}\n</ul>` : ""}
${x.links?.length ? `<p class="hlinks">${x.links.map(([label, href]) => `<a href="${href}">${esc(label)}</a>`).join("")}</p>` : ""}
</div>
<aside class="htoc"><nav aria-label="In this guide"><b>In this guide</b>${g.steps.map((s, n) => `<a href="#step-${n + 1}">${t(s.title)}</a>`).join("")}</nav>
${others.length ? `<nav aria-label="More guides like this"><b>More in ${t(g.category)}</b>${others.map((o) => `<a href="/help/${o.slug}">${t(o.title)}</a>`).join("")}</nav>` : ""}</aside></div>
<nav class="pager" aria-label="More guides"><a href="/help/${prev.slug}"><span>← Previous</span>${t(prev.title)}</a><a href="/help/${next.slug}" class="nx"><span>Next →</span>${t(next.title)}</a></nav>
${stuck}
</main>
${LOOPS}
${foot}`;
}

// clips under the steps play while they're on screen; a press stops one
const LOOPS = `<script>
(() => {
  const V = [...document.querySelectorAll("[data-loop]")], still = matchMedia("(prefers-reduced-motion: reduce)").matches, held = new WeakSet();
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !still && !held.has(v)) v.play().catch(() => {}); else if (!on) v.pause(); }), { threshold: 0.5 });
  for (const v of V) { io.observe(v); v.addEventListener("click", () => { if (v.paused) { held.delete(v); v.play(); } else { held.add(v); v.pause(); } }); }
})();
</script>`;

function indexPage() {
  return `${head({ title: "Help center · gitfri", description: "Short guides for every corner of gitfri: projects, Claude, designing, code, teams and apps.", path: "/help", type: "website" })}<main class="help-index">
<h1>Help center</h1>
<p class="lead">Short guides with pictures. Most take two minutes.</p>
<div class="hsearch">
<label class="search"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg><input type="search" placeholder="Auto layout, go live, invite…" aria-label="Search the guides" data-help-search autocomplete="off"></label>
<div class="cats" role="group" aria-label="Categories"><button type="button" class="on" data-help-cat="">All</button>${categories.map((c) => `<button type="button" data-help-cat="${catSlug(c)}">${t(c)}</button>`).join("")}</div>
</div>
${categories.map((c) => {
    const list = guides.filter((g) => g.category === c);
    return `<section class="cat" id="${catSlug(c)}" data-help-section="${catSlug(c)}">
<h2>${t(c)}</h2>
${extras.categories[c] ? `<p>${extras.categories[c]}</p>` : ""}
<div class="hgrid">
${list.map(card).join("\n")}
</div>
</section>`;
  }).join("\n")}
<p class="none" data-help-none hidden>No guides match that. Try fewer words, or <a href="mailto:hello@gitfri.com?subject=help">ask us</a>.</p>
${stuck}
</main>
<script>
(() => {
  const q = document.querySelector("[data-help-search]"), cats = [...document.querySelectorAll("[data-help-cat]")];
  const cards = [...document.querySelectorAll("[data-guide]")], sections = [...document.querySelectorAll("[data-help-section]")];
  const none = document.querySelector("[data-help-none]");
  let cat = "";
  const run = () => {
    const words = q.value.toLowerCase().split(/\\s+/).filter(Boolean);
    const seen = new Set();
    for (const c of cards) {
      if (c.closest(".cat") === null) continue;
      const ok = (!cat || c.dataset.cat === cat) && words.every((w) => c.dataset.search.includes(w));
      c.hidden = !ok; if (ok) seen.add(c.dataset.cat);
    }
    for (const s of sections) s.hidden = !seen.has(s.dataset.helpSection);
    none.hidden = seen.size > 0;
  };
  q.addEventListener("input", run);
  for (const b of cats) b.addEventListener("click", () => { cat = b.dataset.helpCat; cats.forEach((o) => o.classList.toggle("on", o === b)); run(); });
  const h = location.hash.slice(1); const pre = cats.find((b) => b.dataset.helpCat && b.dataset.helpCat === h); if (pre) pre.click();
  addEventListener("keydown", (e) => { if (e.key === "/" && document.activeElement !== q) { e.preventDefault(); q.focus(); } });
})();
</script>
${foot}`;
}

mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) if (f.endsWith(".html")) unlinkSync(new URL(f, OUT));
writeFileSync(new URL("index.html", OUT), indexPage());
guides.forEach((g, i) => writeFileSync(new URL(`${g.slug}.html`, OUT), articlePage(g, i)));
console.log(`built help/index.html and ${guides.length} guides`);

// sitemap.xml for search engines: the site's own pages plus every help page, each with the date its file last changed.
// Add a new top-level page to SITE_PAGES when you make one.
const ROOT = new URL("../../", import.meta.url);
const SITE_PAGES = ["/", "/how-it-works", "/figma-to-code", "/visual-editor", "/mcp", "/claude", "/compare/figma", "/pricing", "/support", "/privacy", "/security", "/terms", "/refunds"];
const fileOf = (u) => (u === "/" ? "index.html" : u === "/help" ? "help/index.html" : `${u.slice(1)}.html`);
for (const u of SITE_PAGES) if (!existsSync(new URL(fileOf(u), ROOT))) throw new Error(`SITE_PAGES: no file for ${u}`);
const today = new Date().toISOString().slice(0, 10);
// Help pages are rebuilt every time, so their date comes from the sources they're made of.
const changed = (...files) => {
  try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], { cwd: ROOT, encoding: "utf8" }).trim() || today; }
  catch { return today; }
};
const helpDate = changed("tools/help/guides.json", "tools/help/extras.json", "tools/help/build.mjs");
// blog posts (tools/blog): each with its own date; the index with the newest one
const posts = loadPosts();
const blogDates = Object.fromEntries(posts.map((p) => [`/blog/${p.slug}`, changed(`tools/blog/posts/${p.slug}.md`) > p.date ? changed(`tools/blog/posts/${p.slug}.md`) : p.date]));
if (posts.length) blogDates["/blog"] = Object.values(blogDates).sort().at(-1);
const urls = [...SITE_PAGES, "/help", ...guides.map((g) => `/help/${g.slug}`), ...Object.keys(blogDates).sort((a, b) => a.length - b.length)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>https://www.gitfri.com${u}</loc><lastmod>${u.startsWith("/help") ? helpDate : blogDates[u] ?? changed(fileOf(u))}</lastmod></url>`).join("\n")}
</urlset>
`;
writeFileSync(new URL("sitemap.xml", ROOT), sitemap);
console.log(`wrote sitemap.xml with ${urls.length} pages`);

// FAQ structured data: every site page with a "questions, answered" list gets a matching FAQPage block,
// so Google and AI answers can quote it. Rewritten from the page's own <details> each build.
const strip = (h) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
for (const u of SITE_PAGES) {
  const f = new URL(fileOf(u), ROOT);
  let html = readFileSync(f, "utf8");
  // how it works and pricing carry the home page's questions too (tools/app): only home gets the data
  const faq = !html.includes(' data-start="') && (html.match(/<section class="c-faq"[\s\S]*?<footer/) || html.match(/<section class="faq"[\s\S]*?<\/section>/));
  const qa = faq ? [...faq[0].matchAll(/<article>\s*<h3>([\s\S]*?)<\/h3>\s*<p>([\s\S]*?)<\/p>/g), ...faq[0].matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)] : [];
  html = html.replace(/<script type="application\/ld\+json" id="faq-ld">[\s\S]*?<\/script>\n?/, "");
  if (qa.length) {
    const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qa.map(([, q, a]) => ({ "@type": "Question", name: strip(q), acceptedAnswer: { "@type": "Answer", text: strip(a) } })) };
    html = html.replace("</head>", `<script type="application/ld+json" id="faq-ld">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n</head>`);
  }
  writeFileSync(f, html);
  if (qa.length) console.log(`faq structured data: ${u} (${qa.length} questions)`);
}

// llms.txt: a plain map of the site for ai assistants and agents (https://llmstxt.org).
const llms = `# gitfri

> gitfri is a shared design canvas for websites and apps that lives on your GitHub repo. Your real pages and app screens (HTML + CSS, Next.js or Vite + React, React Native / Expo, Flutter) show up on the canvas, and every change edits the real code on gitfri's own branch. Your team designs together with live cursors, comments and a board, and your own AI agents (Claude, Claude Code, Codex, Gemini, Cursor, VS Code) work on the canvas through the gitfri MCP server. Nothing goes live until someone presses Go live or merges a pull request. Free to start at https://app.gitfri.com.

## Product
- [Home](https://www.gitfri.com/): What gitfri is, features, planned pricing and FAQ
- [How it works](https://www.gitfri.com/how-it-works): Short lessons with films and steps too. Follow one change from the canvas to a safe copy to your live site, what gitfri can open, and the words you'll run into
- [gitfri for Mac](https://github.com/Gitfri/gitfri-mac/releases/latest/download/gitfri.dmg): The Mac app, always the newest version
- [Figma to code, without the handoff](https://www.gitfri.com/figma-to-code): Design on the real code, or have an agent rebuild Figma frames in your repo
- [Features](https://www.gitfri.com/features): Every gitfri feature on one page: the canvas, design tools, your agents, your team, going live and design to code
- [Demos](https://www.gitfri.com/demos): Ten short films recorded in the real product, each with the steps to try it
- [Visual editor for your code](https://www.gitfri.com/visual-editor): Edit HTML, React, Next.js, React Native and Flutter visually; gitfri rewrites the exact line
- [gitfri vs Figma](https://www.gitfri.com/compare/figma): An honest side-by-side comparison
- [Pricing](https://www.gitfri.com/pricing): Free, Pro ($12), Team ($24) and Enterprise ($75) per editor a month billed yearly; viewers, commenters and agents are free; comments and @mentions on every plan

## Agents and MCP
- [The gitfri MCP](https://www.gitfri.com/mcp): MCP server address https://app.gitfri.com/api/mcp, setup for Claude, Claude Code, Codex, Gemini CLI, Cursor, VS Code and Windsurf, and every tool an agent can use
- [Connect Claude](https://www.gitfri.com/claude): Connect Claude Desktop, web and Claude Code to gitfri

## Blog
- [The gitfri blog](https://www.gitfri.com/blog): Guides on designing and editing real websites and apps with your team and your AI agents
${posts.map((p) => `- [${p.title}](https://www.gitfri.com/blog/${p.slug}): ${p.description}`).join("\n")}

## Help center
${guides.map((g) => `- [${g.title}](https://www.gitfri.com/help/${g.slug}): ${g.blurb}`).join("\n")}

## Optional
- [Support](https://www.gitfri.com/support)
- [Privacy](https://www.gitfri.com/privacy)
- [Security](https://www.gitfri.com/security)
- [Terms](https://www.gitfri.com/terms)
- [Refund policy](https://www.gitfri.com/refunds)

## Elsewhere
- [X](https://x.com/gitfri)
- [Instagram](https://www.instagram.com/gitfri_/)
- [YouTube](https://www.youtube.com/@gitfri)
- [Discord](https://discord.gg/KmukUEWfgh)
`;
writeFileSync(new URL("llms.txt", ROOT), llms);
console.log("wrote llms.txt");
