// Lists text on gitfri.com whose size isn't one of the sizes in DESIGN.md.
// python3 -m http.server 8000, then: node tools/check-type.cjs   (PORT=8600 for another port)
const { chromium } = require("playwright");
const OK = new Set(["24/30", "14/21", "26/32", "20/28", "15/22", "15/24", "14/20", "12/18", "13/20", "32/40", "18/25", "16/24"]);
const PAGES = "home how-it-works connect pricing questions p/features p/demos p/help p/help/agents p/blog p/blog/claude-code-ui-design p/mcp p/claude p/security p/privacy p/terms p/refunds p/support p/figma-to-code p/visual-editor".split(" ");
// pictures of the app and code keep their own sizes
const SKIP = ".zmst,.zmpg,.mwk,.fit,.app,.zstage,.zlive,.win,.mk,.stage,.hwst,.hww,.zwgh,.zwv,.ct,.vbar,.vt,.hfv,.zpage .pgc,figure,svg,pre,code,kbd,.cmd,.addr,.term,sup,nav,header.gnav,footer";
const ICON = /^[\d↓→·×+−\s]*$/;
(async () => {
  const b = await chromium.launch(), bad = [];
  for (const width of [1440, 390]) {
    const queue = [...PAGES];
    await Promise.all([0, 1, 2, 3].map(async () => {
      for (let h; (h = queue.shift()); ) {
        const p = await b.newPage({ viewport: { width, height: 900 } });
        await p.goto(`http://localhost:${process.env.PORT || 8000}/?${Math.random()}#${h}`);
        await p.waitForTimeout(h.startsWith("p/") ? 1700 : 900);
        const f = p.frames().slice(1).find((f) => f.url().includes(h.slice(2))) || p;
        const found = await f.evaluate((SKIP) => {
          const out = [];
          for (const e of (document.querySelector("#zpane,.zscroll") || document.querySelector("main")).querySelectorAll("*")) {
            if (e.closest(SKIP)) continue;
            const t = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data.trim()).join(" ").trim(), r = e.getBoundingClientRect();
            if (!t || r.width < 2 || r.height < 2) continue;
            const s = getComputedStyle(e);
            out.push([`${parseFloat(s.fontSize)}/${Math.round(parseFloat(s.lineHeight)) || "auto"}`, `${e.tagName.toLowerCase()}.${e.className}`, t.slice(0, 40)]);
          }
          return out;
        }, SKIP);
        for (const [size, el, t] of found) if (!OK.has(size) && !ICON.test(t)) bad.push(`${String(width).padEnd(5)}${h.padEnd(32)}${size.padEnd(9)}${el.slice(0, 34).padEnd(36)}${t}`);
        await p.close();
      }
    }));
  }
  await b.close();
  console.log(bad.length ? [...new Set(bad)].sort().join("\n") + `\n\n${bad.length} to fix` : "every size is in the table");
  process.exit(bad.length ? 1 : 0);
})();
