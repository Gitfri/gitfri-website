// Builds the help center: help/index.html and one help/<slug>.html per guide.
// Run from the website repo:  node tools/help/build.mjs
// Content: guides.json (synced from the app's Learn guides, see sync.mjs) + extras.json (website-only tips and videos).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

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
<link rel="preload" href="/fonts/jetbrains-mono-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<meta name="theme-color" content="#0e0e0d">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="gitfri">
<meta property="og:url" content="https://www.gitfri.com${path}">
<meta property="og:image" content="https://www.gitfri.com/brand/og-gitfri-1212.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="https://www.gitfri.com/brand/og-gitfri-1212.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<link rel="stylesheet" href="/help.css">
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n` : ""}<!-- Vercel Web Analytics: cookieless page views, served from our own domain -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<header class="nav"><a class="brand" href="/" aria-label="gitfri home"><img src="/brand/gitfri-logo-light.svg" alt="gitfri" width="71" height="28"></a><span class="nav-r"><a class="nav-link" href="/help">./help</a><a class="cta" href="${APP}/login">get --started</a></span></header>
`;

const foot = `<footer><a href="/">home</a><a href="/help">help</a><a href="/mcp">mcp</a><a href="/claude">claude</a><a href="/figma-to-code">figma to code</a><a href="/compare/figma">vs figma</a><a href="/privacy">privacy</a><a href="/security">security</a><a href="/terms">terms</a><a href="/support">support</a><a href="https://discord.gg/KmukUEWfgh" rel="noopener">discord</a><div class="socials"><a href="https://x.com/gitfri" target="_blank" rel="noopener" aria-label="gitfri on x" title="x"><svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a><a href="https://www.instagram.com/gitfri_/" target="_blank" rel="noopener" aria-label="gitfri on instagram" title="instagram"><svg viewBox="0 0 256 256" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"/></svg></a><a href="https://discord.gg/KmukUEWfgh" target="_blank" rel="noopener" aria-label="gitfri on discord" title="discord"><svg viewBox="0 0 256 256" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M104,140a12,12,0,1,1-12-12A12,12,0,0,1,104,140Zm60-12a12,12,0,1,0,12,12A12,12,0,0,0,164,128Zm74.45,64.9-67,29.71a16.17,16.17,0,0,1-21.71-9.1l-8.11-22q-6.72.45-13.63.46t-13.63-.46l-8.11,22a16.18,16.18,0,0,1-21.71,9.1l-67-29.71a15.93,15.93,0,0,1-9.06-18.51L38,58A16.07,16.07,0,0,1,51,46.14l36.06-5.93a16.22,16.22,0,0,1,18.26,11.88l3.26,12.84Q118.11,64,128,64t19.4.93l3.26-12.84a16.21,16.21,0,0,1,18.26-11.88L205,46.14A16.07,16.07,0,0,1,218,58l29.53,116.38A15.93,15.93,0,0,1,238.45,192.9ZM232,178.28,202.47,62s0,0-.08,0L166.33,56a.17.17,0,0,0-.17,0l-2.83,11.14c5,.94,10,2.06,14.83,3.42A8,8,0,0,1,176,86.31a8.09,8.09,0,0,1-2.16-.3A172.25,172.25,0,0,0,128,80a172.25,172.25,0,0,0-45.84,6,8,8,0,1,1-4.32-15.4c4.82-1.36,9.78-2.48,14.82-3.42L89.83,56s0,0-.12,0h0L53.61,61.93a.17.17,0,0,0-.09,0L24,178.33,91,208a.23.23,0,0,0,.22,0L98,189.72a173.2,173.2,0,0,1-20.14-4.32A8,8,0,0,1,82.16,170,171.85,171.85,0,0,0,128,176a171.85,171.85,0,0,0,45.84-6,8,8,0,0,1,4.32,15.41A173.2,173.2,0,0,1,158,189.72L164.75,208a.22.22,0,0,0,.21,0Z"/></svg></a></div></footer>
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
<label class="search"><span aria-hidden="true">$ find</span><input type="search" placeholder="auto layout, go live, invite…" aria-label="search the guides" data-help-search autocomplete="off"></label>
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
const SITE_PAGES = ["/", "/figma-to-code", "/visual-editor", "/mcp", "/claude", "/compare/figma", "/support", "/privacy", "/security", "/terms"];
const fileOf = (u) => (u === "/" ? "index.html" : u === "/help" ? "help/index.html" : `${u.slice(1)}.html`);
for (const u of SITE_PAGES) if (!existsSync(new URL(fileOf(u), ROOT))) throw new Error(`SITE_PAGES: no file for ${u}`);
const today = new Date().toISOString().slice(0, 10);
// Help pages are rebuilt every time, so their date comes from the sources they're made of.
const changed = (...files) => {
  try { return execFileSync("git", ["log", "-1", "--format=%cs", "--", ...files], { cwd: ROOT, encoding: "utf8" }).trim() || today; }
  catch { return today; }
};
const helpDate = changed("tools/help/guides.json", "tools/help/extras.json", "tools/help/build.mjs");
const urls = [...SITE_PAGES, "/help", ...guides.map((g) => `/help/${g.slug}`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>https://www.gitfri.com${u}</loc><lastmod>${u.startsWith("/help") ? helpDate : changed(fileOf(u))}</lastmod></url>`).join("\n")}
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
  const faq = html.match(/<section class="faq"[\s\S]*?<\/section>/);
  const qa = faq ? [...faq[0].matchAll(/<details[^>]*>\s*<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>\s*<\/details>/g)] : [];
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

> gitfri is a shared design canvas for websites and apps that lives on your github repo. your real pages and app screens (html + css, next.js + react, react native / expo) show up on the canvas, and every change edits the real code on gitfri's own branch. your team designs together with live cursors, comments and a board, and your own ai agents (claude, claude code, codex, gemini, cursor, vs code) work on the canvas through the gitfri mcp server. nothing goes live until someone presses go live or merges a pull request. free to start at https://app.gitfri.com.

## product
- [home](https://www.gitfri.com/): what gitfri is, features, planned pricing and faq
- [figma to code, without the handoff](https://www.gitfri.com/figma-to-code): design on the real code, or have an agent rebuild figma frames in your repo
- [visual editor for your code](https://www.gitfri.com/visual-editor): edit html, react, next.js and react native visually; gitfri rewrites the exact line
- [gitfri vs figma](https://www.gitfri.com/compare/figma): an honest side-by-side comparison

## agents and mcp
- [the gitfri mcp](https://www.gitfri.com/mcp): mcp server address https://app.gitfri.com/api/mcp, setup for claude, claude code, codex, gemini cli, cursor, vs code and windsurf, and every tool an agent can use
- [connect claude](https://www.gitfri.com/claude): connect claude desktop, web and claude code to gitfri

## help center
${guides.map((g) => `- [${lc(g.title)}](https://www.gitfri.com/help/${g.slug}): ${lc(g.blurb)}`).join("\n")}

## optional
- [support](https://www.gitfri.com/support)
- [privacy](https://www.gitfri.com/privacy)
- [security](https://www.gitfri.com/security)
- [terms](https://www.gitfri.com/terms)

## elsewhere
- [x](https://x.com/gitfri)
- [instagram](https://www.instagram.com/gitfri_/)
- [discord](https://discord.gg/KmukUEWfgh)
`;
writeFileSync(new URL("llms.txt", ROOT), llms);
console.log("wrote llms.txt");
