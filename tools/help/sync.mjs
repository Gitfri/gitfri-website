// Copies the app's Learn guides into guides.json, so the help center says what the app says.
// Run from the website repo:  node --experimental-strip-types tools/help/sync.mjs ../canvas-code/lib/learn/articles.ts
// Then rebuild the pages:     node tools/help/build.mjs
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const src = process.argv[2];
if (!src) { console.error("usage: node --experimental-strip-types tools/help/sync.mjs <path to canvas-code/lib/learn/articles.ts>"); process.exit(1); }
const { ARTICLES, LEARN_CATEGORIES } = await import(pathToFileURL(resolve(src)).href);
const out = { categories: LEARN_CATEGORIES, guides: ARTICLES.map(({ slug, title, blurb, category, minutes, steps }) => ({ slug, title, blurb, category, minutes, steps })) };
writeFileSync(new URL("./guides.json", import.meta.url), JSON.stringify(out, null, 2) + "\n");
console.log(`synced ${out.guides.length} guides`);
