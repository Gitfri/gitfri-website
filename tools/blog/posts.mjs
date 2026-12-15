// Reads the blog posts in tools/blog/posts/*.md. Shared by tools/blog/build.mjs (the pages)
// and tools/help/build.mjs (sitemap.xml and llms.txt).
import { readFileSync, readdirSync } from "node:fs";

const DIR = new URL("./posts/", import.meta.url);
const FIELDS = ["title", "description", "date", "audience", "keyword", "cover", "author"];

// "---\nkey: value\n---\nbody" → { key: value, body }
export function parsePost(text, file = "post") {
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: needs a --- front matter --- block`);
  const meta = {};
  for (const line of m[1].split("\n")) {
    if (!line.trim()) continue;
    const kv = line.match(/^([a-z]+):\s*(.*)$/);
    if (!kv) throw new Error(`${file}: can't read "${line}"`);
    if (!FIELDS.includes(kv[1])) throw new Error(`${file}: unknown field ${kv[1]}`);
    meta[kv[1]] = kv[2].trim();
  }
  for (const f of ["title", "description", "date", "audience", "keyword"]) if (!meta[f]) throw new Error(`${file}: missing ${f}`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) throw new Error(`${file}: date must be YYYY-MM-DD`);
  const words = m[2].replace(/[#*`>\[\]()!-]/g, " ").split(/\s+/).filter(Boolean).length;
  return {
    ...meta,
    title: meta.title.replace(/'/g, "’"),
    description: meta.description.replace(/'/g, "’"),
    audience: meta.audience.split(",").map((a) => a.trim()).filter(Boolean),
    author: meta.author || "marketing",
    body: m[2],
    words,
    minutes: Math.max(1, Math.round(words / 220)),
  };
}

// every post, newest first; the file name (without .md) is the slug
export function loadPosts() {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ slug: f.slice(0, -3), ...parsePost(readFileSync(new URL(f, DIR), "utf8"), f) }))
    .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));
}
