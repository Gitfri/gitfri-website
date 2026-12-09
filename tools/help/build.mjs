// Builds the help center: help/index.html and one help/<slug>.html per guide.
// Run from the website repo:  node tools/help/build.mjs
// Content: guides.json (synced from the app's Learn guides, see sync.mjs) + extras.json (website-only tips and videos).
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from "node:fs";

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

const head = ({ title, description, path, type = "article" }) => `<!doctype html>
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
<meta property="og:image" content="https://www.gitfri.com/brand/og-gitfri-1206.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="https://www.gitfri.com/brand/og-gitfri-1206.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<link rel="stylesheet" href="/help.css">
<!-- Vercel Web Analytics: cookieless page views, served from our own domain -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</head>
<body>
<header class="nav"><a class="brand" href="/" aria-label="gitfri home"><span class="brand-glyph" aria-hidden="true">/&gt;</span><span aria-hidden="true">gitfri</span></a><span class="nav-r"><a class="nav-link" href="/help">./help</a><a class="cta" href="${APP}/login">get --started</a></span></header>
`;

const foot = `<footer><a href="/">home</a><a href="/help">help</a><a href="/claude">claude</a><a href="/privacy">privacy</a><a href="/terms">terms</a><a href="/support">support</a><a href="https://discord.gg/KmukUEWfgh" rel="noopener">discord</a></footer>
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
  return `${head({ title: `${t(g.title)} · gitfri help`, description, path: `/help/${g.slug}` })}<main class="help-article">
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

// sitemap.xml for search engines: the site's own pages plus every help page.
// Add a new top-level page to SITE_PAGES when you make one.
const SITE_PAGES = ["/", "/claude", "/mcp", "/compare/figma", "/support", "/privacy", "/terms"];
const urls = [...SITE_PAGES, "/help", ...guides.map((g) => `/help/${g.slug}`)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>https://www.gitfri.com${u}</loc></url>`).join("\n")}
</urlset>
`;
writeFileSync(new URL("../../sitemap.xml", import.meta.url), sitemap);
console.log(`wrote sitemap.xml with ${urls.length} pages`);
