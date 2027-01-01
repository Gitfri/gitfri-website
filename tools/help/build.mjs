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

// The website speaks lowercase. App text is escaped, then lowercased; extras are our own html, only lowercased.
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lc = (s) => String(s).toLowerCase();
const t = (s) => lc(esc(s)).replace(/'/g, "’");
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
<meta property="og:image" content="https://www.gitfri.com/brand/og-gitfri-1227.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="https://www.gitfri.com/brand/og-gitfri-1227.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<link rel="stylesheet" href="/help.css">
<script src="/in.js"></script>
<link rel="stylesheet" href="/kit.css">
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
<h2>still stuck?</h2>
<p>email <a href="mailto:hello@gitfri.com?subject=help">hello@gitfri.com</a>. a real person answers, usually within two working days. or poke around <a href="/support">support</a> for the usual questions.</p>
<p>or <a href="https://discord.gg/KmukUEWfgh" rel="noopener">come hang out on discord</a>. ask the community, show off what you made, heckle the founders (nicely).</p>
</section>`;

const card = (g) => `<a class="hcard" href="/help/${g.slug}" data-guide data-cat="${catSlug(g.category)}" data-search="${t([g.title, g.blurb, g.category, ...g.steps.flatMap((s) => [s.title, s.body])].join(" "))}">
<span class="hcard-t">${t(g.title)}</span>
<span class="hcard-b">${t(g.blurb)}</span>
<span class="hcard-m">${g.minutes} min${extra(g.slug).video ? ' · <span class="has-film">▶ film</span>' : ""}</span>
</a>`;

const keys = (ks) => (ks?.length ? ` <span class="keys">${ks.map((k) => `<kbd>${esc(k)}</kbd>`).join("")}</span>` : "");

const film = (v) => `<figure class="film">
<video controls playsinline preload="none" poster="${v.poster}" width="1440" height="810" aria-label="video: ${esc(v.label)}"><source src="${v.src}" type="video/mp4"></video>
<figcaption>${v.voice ? "watch it, with sound" : "no sound on this one yet. a proper walkthrough with a voice is on its way."}</figcaption>
</figure>`;

function articlePage(g, i) {
  const x = extra(g.slug);
  const prev = guides[(i - 1 + guides.length) % guides.length];
  const next = guides[(i + 1) % guides.length];
  const related = guides.filter((o) => o.category === g.category && o.slug !== g.slug).slice(0, 3);
  const description = esc(lc(g.blurb));
  const url = `https://www.gitfri.com/help/${g.slug}`;
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "TechArticle", headline: lc(g.title), description: lc(g.blurb), url, inLanguage: "en", about: "gitfri", timeRequired: `PT${g.minutes}M`,
      publisher: { "@id": "https://www.gitfri.com/#org" }, isPartOf: { "@type": "WebSite", "@id": "https://www.gitfri.com/#site" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "gitfri", item: "https://www.gitfri.com/" },
      { "@type": "ListItem", position: 2, name: "help", item: "https://www.gitfri.com/help" },
      { "@type": "ListItem", position: 3, name: lc(g.title), item: url } ] } ] };
  return `${head({ title: `${t(g.title)} · gitfri help`, description, path: `/help/${g.slug}`, ld })}<main class="help-article">
<nav class="crumbs" aria-label="breadcrumb"><a href="/help">help</a><span>/</span><a href="/help#${catSlug(g.category)}">${t(g.category)}</a></nav>
<span class="chip">${t(g.category)} · ${g.minutes} min read</span>
<h1>${t(g.title)}</h1>
<p class="lead">${t(g.blurb)}</p>
${x.video ? film(x.video) : ""}
<h2>step by step</h2>
<ol class="steps">
${g.steps.map((s, n) => `<li><span class="n">${String(n + 1).padStart(2, "0")}</span><div><h3>${t(s.title)}${keys(s.keys)}</h3><p>${t(s.body)}</p></div></li>`).join("\n")}
</ol>
${x.more?.length ? `<h2>good to know</h2>\n<ul class="tips">\n${x.more.map((m) => `<li>${lc(m)}</li>`).join("\n")}\n</ul>` : ""}
<div class="try"><a class="mail" href="${APP}/login">try it free in gitfri</a>${(x.links ?? []).map(([label, href]) => `<a class="ghost" href="${href}">${lc(esc(label))}</a>`).join("")}</div>
${related.length ? `<h2>more in ${t(g.category)}</h2>\n<div class="hgrid">\n${related.map(card).join("\n")}\n</div>` : ""}
<nav class="pager" aria-label="more guides"><a href="/help/${prev.slug}"><span>← previous</span>${t(prev.title)}</a><a href="/help/${next.slug}" class="nx"><span>next →</span>${t(next.title)}</a></nav>
${stuck}
</main>
${foot}`;
}

function indexPage() {
  const start = guides[0];
  const films = guides.filter((g) => extra(g.slug).video);
  return `${head({ title: "help center · gitfri", description: "short guides for every corner of gitfri: projects, claude, designing, code, teams and apps.", path: "/help", type: "website" })}<main class="help-index">
<span class="chip">help center</span>
<h1>how do i…?</h1>
<p class="lead">short guides for every corner of gitfri. most take two minutes, so you’ll be done before your coffee’s cold.</p>
<div class="hsearch">
<label class="search"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 256 256" fill="currentColor"><path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"/></svg><input type="search" placeholder="auto layout, go live, invite…" aria-label="search the guides" data-help-search autocomplete="off"></label>
<div class="cats" role="group" aria-label="categories"><button type="button" class="on" data-help-cat="">all</button>${categories.map((c) => `<button type="button" data-help-cat="${catSlug(c)}">${t(c)}</button>`).join("")}</div>
</div>
<a class="hero-card" href="/help/${start.slug}"><span class="chip">new here? start with this</span><span class="hero-t">${t(start.title)}</span><span class="hero-b">${t(start.blurb)}</span><span class="hero-go">read it · ${start.minutes} min →</span></a>
${films.length ? `<section class="films" data-help-films>
<h2>watch it move</h2>
<p>short films of the real app doing real things. proper video tutorials, with a voice, are on their way.</p>
<div class="fgrid">
${films.map((g) => `<a class="fcard" href="/help/${g.slug}"><img src="${extra(g.slug).video.poster}" alt="" width="1440" height="810" loading="lazy"><span>${t(g.title)}</span></a>`).join("\n")}
</div>
</section>` : ""}
${categories.map((c) => {
    const list = guides.filter((g) => g.category === c);
    return `<section class="cat" id="${catSlug(c)}" data-help-section="${catSlug(c)}">
<h2>${t(c)}</h2>
${extras.categories[c] ? `<p>${lc(extras.categories[c])}</p>` : ""}
<div class="hgrid">
${list.map(card).join("\n")}
</div>
</section>`;
  }).join("\n")}
<p class="none" data-help-none hidden>no guides match that. try fewer words, or <a href="mailto:hello@gitfri.com?subject=help">ask us</a>.</p>
${stuck}
</main>
<script>
(() => {
  const q = document.querySelector("[data-help-search]"), cats = [...document.querySelectorAll("[data-help-cat]")];
  const cards = [...document.querySelectorAll("[data-guide]")], sections = [...document.querySelectorAll("[data-help-section]")];
  const none = document.querySelector("[data-help-none]"), films = document.querySelector("[data-help-films]"), hero = document.querySelector(".hero-card");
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
    const filtering = words.length > 0 || cat !== "";
    if (films) films.hidden = filtering; hero.hidden = filtering;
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

> gitfri is a shared design canvas for websites and apps that lives on your github repo. your real pages and app screens (html + css, next.js or vite + react, react native / expo, flutter) show up on the canvas, and every change edits the real code on gitfri's own branch. your team designs together with live cursors, comments and a board, and your own ai agents (claude, claude code, codex, gemini, cursor, vs code) work on the canvas through the gitfri mcp server. nothing goes live until someone presses go live or merges a pull request. free to start at https://app.gitfri.com.

## product
- [home](https://www.gitfri.com/): what gitfri is, features, planned pricing and faq
- [how it works](https://www.gitfri.com/how-it-works): short lessons with films and steps too. follow one change from the canvas to a safe copy to your live site, what gitfri can open, and the words you'll run into
- [gitfri for mac](https://github.com/Gitfri/gitfri-mac/releases/latest/download/gitfri.dmg): the mac app, always the newest version
- [figma to code, without the handoff](https://www.gitfri.com/figma-to-code): design on the real code, or have an agent rebuild figma frames in your repo
- [features](https://www.gitfri.com/features): every gitfri feature on one page: the canvas, design tools, your agents, your team, going live and design to code
- [demos](https://www.gitfri.com/demos): ten short films recorded in the real product, each with the steps to try it
- [visual editor for your code](https://www.gitfri.com/visual-editor): edit html, react, next.js, react native and flutter visually; gitfri rewrites the exact line
- [gitfri vs figma](https://www.gitfri.com/compare/figma): an honest side-by-side comparison
- [pricing](https://www.gitfri.com/pricing): free, pro ($12), team ($24) and enterprise ($75) per editor a month billed yearly; viewers, commenters and agents are free; comments and @mentions on every plan

## agents and mcp
- [the gitfri mcp](https://www.gitfri.com/mcp): mcp server address https://app.gitfri.com/api/mcp, setup for claude, claude code, codex, gemini cli, cursor, vs code and windsurf, and every tool an agent can use
- [connect claude](https://www.gitfri.com/claude): connect claude desktop, web and claude code to gitfri

## blog
- [the gitfri blog](https://www.gitfri.com/blog): guides on designing and editing real websites and apps with your team and your ai agents
${posts.map((p) => `- [${p.title}](https://www.gitfri.com/blog/${p.slug}): ${p.description}`).join("\n")}

## help center
${guides.map((g) => `- [${lc(g.title)}](https://www.gitfri.com/help/${g.slug}): ${lc(g.blurb)}`).join("\n")}

## optional
- [support](https://www.gitfri.com/support)
- [privacy](https://www.gitfri.com/privacy)
- [security](https://www.gitfri.com/security)
- [terms](https://www.gitfri.com/terms)
- [refund policy](https://www.gitfri.com/refunds)

## elsewhere
- [x](https://x.com/gitfri)
- [instagram](https://www.instagram.com/gitfri_/)
- [youtube](https://www.youtube.com/@gitfri)
- [discord](https://discord.gg/KmukUEWfgh)
`;
writeFileSync(new URL("llms.txt", ROOT), llms);
console.log("wrote llms.txt");
