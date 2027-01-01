// Builds the blog: blog/index.html, one blog/<slug>.html per post and blog/rss.xml.
// Run from the website repo:  node tools/blog/build.mjs   (then node tools/help/build.mjs for sitemap.xml + llms.txt)
// Posts: tools/blog/posts/<slug>.md, written in the website voice (sentence case, gitfri stays lowercase). See tools/blog/README.md.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { loadPosts } from "./posts.mjs";

const ROOT = new URL("../../", import.meta.url);
const OUT = new URL("blog/", ROOT);
const SITE = "https://www.gitfri.com";
const APP = "https://app.gitfri.com";
const SITE_HEAD = readFileSync(new URL("../site/header.html", import.meta.url), "utf8").trim().replace('<a href="/blog">', '<a href="/blog" aria-current="page">');
const SITE_FOOT = readFileSync(new URL("../site/footer.html", import.meta.url), "utf8").trim();

export const AUTHORS = {
  marketing: { name: "gitfri marketing", role: "The gitfri team", url: SITE },
  team: { name: "The gitfri team", role: "gitfri", url: SITE },
};
// audience filters on the index, in this order
export const AUDIENCES = ["vibe coders", "founders", "marketers", "designers", "developers"];

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
// "vibe coders" is the value in a post, "Vibe coders" is what people read
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const slugify = (s) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const niceDate = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

// ---------- image sizes (so pages don't jump while pictures load) ----------
function imageSize(src) {
  const f = new URL(src.replace(/^\//, "").split("?")[0], ROOT);
  if (!existsSync(f)) throw new Error(`image not found: ${src}`);
  const b = readFileSync(f);
  if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
    const kind = b.toString("ascii", 12, 16);
    if (kind === "VP8X") return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  }
  if (b.readUInt32BE(0) === 0x89504e47) return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    for (let i = 2; i < b.length;) {
      const marker = b[i + 1], len = b.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xc3) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + len;
    }
  }
  throw new Error(`can't read the size of ${src}`);
}

// ---------- a small markdown reader (the parts the posts use) ----------
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(esc(c)) - 1}\u0000`);
  s = esc(s)
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, href) => {
      const out = /^https?:/.test(href) && !href.startsWith(SITE) && !href.startsWith(APP);
      return `<a href="${href}"${out ? ' rel="noopener"' : ""}>${t}</a>`;
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, "$1<em>$2</em>")
    .replace(/'/g, "’");
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}

export function markdown(md, file = "post") {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [], toc = [];
  let i = 0;
  const para = [];
  const flush = () => { if (para.length) { out.push(`<p>${inline(para.join(" "))}</p>`); para.length = 0; } };
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { flush(); i++; continue; }
    if (l.startsWith("```")) {
      flush();
      const lang = l.slice(3).trim(); const code = []; i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      if (i >= lines.length) throw new Error(`${file}: a code block isn't closed`);
      i++;
      out.push(`<pre${lang ? ` data-lang="${esc(lang)}"` : ""}><code>${esc(code.join("\n"))}</code></pre>`);
      continue;
    }
    const h = l.match(/^(#{2,3}) (.+)$/);
    if (h) {
      flush();
      const level = h[1].length, text = inline(h[2]), id = slugify(h[2]);
      if (level === 2) toc.push({ id, text });
      out.push(`<h${level} id="${id}">${text}</h${level}>`);
      i++; continue;
    }
    if (l.startsWith("# ")) throw new Error(`${file}: use ## for headings, the title is the h1`);
    const img = l.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    if (img) {
      flush();
      const [, alt, src, cap] = img; const [w, hgt] = imageSize(src);
      if (!alt) throw new Error(`${file}: every picture needs alt text (${src})`);
      out.push(`<figure class="shot"><img src="${src}" alt="${esc(alt)}" width="${w}" height="${hgt}" loading="lazy" decoding="async">${cap ? `<figcaption>${inline(cap)}</figcaption>` : ""}</figure>`);
      i++; continue;
    }
    if (/^> /.test(l)) {
      flush(); const q = [];
      while (i < lines.length && /^> ?/.test(lines[i])) q.push(lines[i++].replace(/^> ?/, ""));
      out.push(`<blockquote><p>${inline(q.join(" "))}</p></blockquote>`);
      continue;
    }
    const ul = /^- /, ol = /^\d+\. /;
    if (ul.test(l) || ol.test(l)) {
      flush();
      const ordered = ol.test(l), re = ordered ? ol : ul, items = [];
      while (i < lines.length && (re.test(lines[i]) || (/^ {2,}\S/.test(lines[i]) && items.length))) {
        if (re.test(lines[i])) items.push(lines[i].replace(re, "")); else items[items.length - 1] += " " + lines[i].trim();
        i++;
      }
      out.push(`<${ordered ? "ol" : "ul"}>${items.map((t) => `<li>${inline(t)}</li>`).join("")}</${ordered ? "ol" : "ul"}>`);
      continue;
    }
    if (/^\|/.test(l)) {
      flush(); const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const [head, , ...body] = rows;
      out.push(`<div class="tbl-wrap"><table><thead><tr>${cells(head).map((c) => `<th>${inline(c)}</th>`).join("")}</tr></thead><tbody>${body.map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
      continue;
    }
    para.push(l.trim()); i++;
  }
  flush();
  return { html: out.join("\n"), toc };
}

// ---------- pages ----------
const head = ({ title, description, path, type = "article", image = "/brand/og-gitfri-0101.png", ld, extra = "" }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${SITE}${path}">
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<meta name="theme-color" content="#181818">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="gitfri">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${SITE}${image}">
${extra}<link rel="alternate" type="application/rss+xml" title="The gitfri blog" href="/blog/rss.xml">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/legal.css">
<link rel="stylesheet" href="/help.css">
<link rel="stylesheet" href="/blog.css">
<script src="/in.js"></script>
<link rel="stylesheet" href="/kit.css">
<link rel="stylesheet" href="/system.css">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
<!-- Vercel Web Analytics: cookieless page views, served from our own domain -->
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

const tags = (p) => p.audience.map((a) => `<span class="btag" data-aud-tag="${slugify(a)}">${esc(cap(a))}</span>`).join("");
const meta = (p) => `<span class="bmeta"><time datetime="${p.date}">${niceDate(p.date)}</time> · ${p.minutes} min read</span>`;
const card = (p) => `<a class="bcard" href="/blog/${p.slug}" data-post data-aud="${esc(p.audience.join("|"))}">
${p.cover ? `<img src="${p.cover}" alt="" width="${imageSize(p.cover)[0]}" height="${imageSize(p.cover)[1]}" loading="lazy" decoding="async">` : ""}<span class="bcard-in">${meta(p)}
<span class="bcard-t">${esc(p.title)}</span>
<span class="bcard-b">${esc(p.description)}</span>
<span class="btags">${tags(p)}</span></span>
</a>`;

const tryBox = `<aside class="btry">
<span class="btry-k">// try it on your own repo</span>
<h2>Open your site in gitfri</h2>
<p>Connect a GitHub repo and your pages show up on one canvas. Click anything to change it, bring Claude, Codex or Gemini along, and nothing goes live until you press Go live.</p>
<div class="btry-row"><a class="mail" href="https://github.com/Gitfri/gitfri-mac/releases/latest/download/gitfri.dmg">Download for Mac</a><a class="ghost" href="${APP}/login">Use in browser</a><a class="ghost" href="/#pricing">See pricing</a><a class="ghost" href="/mcp">Set up your agent</a></div>
</aside>`;

function postPage(p, posts) {
  const { html, toc } = markdown(p.body, p.slug);
  const url = `${SITE}/blog/${p.slug}`;
  const author = AUTHORS[p.author] ?? AUTHORS.team;
  const more = posts.filter((o) => o.slug !== p.slug)
    .map((o) => ({ o, score: o.audience.filter((a) => p.audience.includes(a)).length }))
    .sort((a, b) => b.score - a.score || b.o.date.localeCompare(a.o.date)).slice(0, 3).map((x) => x.o);
  const image = p.cover || "/brand/og-gitfri-0101.png";
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "BlogPosting", headline: p.title, description: p.description, url, mainEntityOfPage: url, inLanguage: "en",
      datePublished: p.date, dateModified: p.date, wordCount: p.words, keywords: p.keyword, image: `${SITE}${image}`,
      author: { "@type": "Organization", name: author.name, url: author.url },
      publisher: { "@type": "Organization", "@id": `${SITE}/#org`, name: "gitfri", logo: { "@type": "ImageObject", url: `${SITE}/apple-touch-icon.png` } },
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "The gitfri blog" } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "gitfri", item: `${SITE}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
      { "@type": "ListItem", position: 3, name: p.title, item: url } ] } ] };
  const extra = `<meta property="article:published_time" content="${p.date}">\n<meta name="author" content="${esc(author.name)}">\n`;
  return `${head({ title: `${esc(p.title)} · gitfri blog`, description: esc(p.description), path: `/blog/${p.slug}`, image, ld, extra })}<main class="blog-post">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/blog">Blog</a><span>/</span><span>${esc(cap(p.audience[0]))}</span></nav>
<h1>${esc(p.title)}</h1>
<p class="lead">${esc(p.description)}</p>
<div class="byline"><img src="/apple-touch-icon.png" alt="" width="36" height="36"><span><b>${esc(author.name)}</b><span>${esc(author.role)}</span></span>${meta(p)}</div>
${toc.length > 2 ? `<details class="btoc" open><summary>In this post</summary><ol>${toc.map((h) => `<li><a href="#${h.id}">${h.text}</a></li>`).join("")}</ol></details>` : ""}
<article class="bbody">
${html}
</article>
${tryBox}
${more.length ? `<section class="bmore"><h2>Keep reading</h2><div class="bgrid">\n${more.map(card).join("\n")}\n</div></section>` : ""}
</main>
${foot}`;
}

function indexPage(posts) {
  const [first, ...rest] = posts;
  const ld = { "@context": "https://schema.org", "@type": "Blog", "@id": `${SITE}/blog#blog`, name: "The gitfri blog", url: `${SITE}/blog`, inLanguage: "en",
    publisher: { "@id": `${SITE}/#org` },
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE}/blog/${p.slug}`, datePublished: p.date })) };
  return `${head({ title: "The gitfri blog: design, code and AI agents, on your real site", description: "How to design and edit real websites and apps (HTML, React, Next.js, Expo) with your team and your own AI agents. For vibe coders, founders, marketers, designers and developers.", path: "/blog", type: "website", ld })}<main class="blog-index">
<span class="chip">Blog</span>
<h1>Design on the real thing</h1>
<p class="lead">Notes on designing and editing real websites and apps, with your team and your own AI agents. No mockups were harmed in the making of this blog.</p>
<div class="cats" role="group" aria-label="Who it's for"><button type="button" class="on" data-aud-pick="">Everyone</button>${AUDIENCES.map((a) => `<button type="button" data-aud-pick="${esc(a)}" data-aud-tag="${slugify(a)}">${esc(cap(a))}</button>`).join("")}</div>
${first ? `<div class="bfeat">${card(first)}</div>` : ""}
<section class="bposts">
<div class="bgrid" data-posts>
${rest.map(card).join("\n")}
</div>
</section>
<p class="none" data-none hidden>Nothing for that crowd yet. It’s coming, we promise.</p>
<p class="brss">New post every week</p>
</main>
<script>
(() => {
  const picks = [...document.querySelectorAll("[data-aud-pick]")], posts = [...document.querySelectorAll("[data-post]")], none = document.querySelector("[data-none]");
  const run = (a) => { let n = 0; for (const p of posts) { const ok = !a || p.dataset.aud.split("|").includes(a); p.hidden = !ok; if (ok) n++; } none.hidden = n > 0; };
  for (const b of picks) b.addEventListener("click", () => { picks.forEach((o) => o.classList.toggle("on", o === b)); run(b.dataset.audPick); });
})();
</script>
${foot}`;
}

function rss(posts) {
  const x = (s) => esc(s).replace(/'/g, "&apos;");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>The gitfri blog</title>
<link>${SITE}/blog</link>
<atom:link href="${SITE}/blog/rss.xml" rel="self" type="application/rss+xml"/>
<description>Design, code and AI agents, on your real website or app.</description>
<language>en</language>
${posts.map((p) => `<item>
<title>${x(p.title)}</title>
<link>${SITE}/blog/${p.slug}</link>
<guid>${SITE}/blog/${p.slug}</guid>
<pubDate>${new Date(`${p.date}T09:00:00Z`).toUTCString()}</pubDate>
<description>${x(p.description)}</description>
</item>`).join("\n")}
</channel>
</rss>
`;
}

// run only when called directly (tests and the help build import the helpers above)
if (import.meta.url === `file://${process.argv[1]}`) {
  const posts = loadPosts();
  mkdirSync(OUT, { recursive: true });
  for (const f of readdirSync(OUT)) if (f.endsWith(".html")) unlinkSync(new URL(f, OUT));
  writeFileSync(new URL("index.html", OUT), indexPage(posts));
  for (const p of posts) writeFileSync(new URL(`${p.slug}.html`, OUT), postPage(p, posts));
  writeFileSync(new URL("rss.xml", OUT), rss(posts));
  console.log(`built blog/index.html, ${posts.length} posts and blog/rss.xml`);
}
