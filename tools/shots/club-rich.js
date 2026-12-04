// A fuller bread club page for the website's product stills (laid out through the editor's test hook).
(() => {
const IMG = n => `http://127.0.0.1:8123/img/${n}.jpg`;
const INK = "#1d1c1a", SOFT = "#6b665d", RUST = "#c0612f", CREAM = "#faf8f5", LINE = "#ebe5dc", GOLD = "#f3bd72";
const T = (text, o = {}) => ({ type: "text", text, fontFamily: "Inter", fontSize: 16, color: INK, ...o });
const btn = (label, dark, o = {}) => ({ type: "frame", name: "Button", layout: "row", justify: "center", align: "center", padding: [15, 26], width: "hug", height: "hug", radius: 99, fill: dark ? INK : "#ffffff", stroke: dark ? null : "#ddd6cb", strokeWidth: 1, ...o, children: [T(label, { fontSize: 16, fontWeight: 600, color: dark ? "#fff" : INK })] });
const check = (text, pop) => ({ type: "frame", name: "Perk", layout: "row", gap: 10, align: "center", width: "fill", height: "hug", children: [
  { type: "frame", name: "Tick", layout: "row", justify: "center", align: "center", width: 20, height: 20, radius: 99, fill: pop ? "rgba(243,189,114,0.18)" : "#f4ece2", children: [T("✓", { fontSize: 11, fontWeight: 700, color: pop ? GOLD : RUST })] },
  T(text, { fontSize: 15, color: pop ? "#e9e5de" : "#3d3a35" }) ] });
const plan = (ref, img, tag, name, price, bullets, pop) => ({ ref, type: "frame", name: name + " plan", layout: "column", gap: 0, width: "fill", height: "hug", clip: true, fill: pop ? "#1d1c1a" : "#ffffff", radius: 22, stroke: pop ? null : LINE, strokeWidth: 1, shadow: pop ? "0 30px 60px -24px rgba(60,30,10,0.45)" : "0 1px 2px rgba(60,40,20,0.06)", children: [
  { type: "image", name: name + " photo", src: IMG(img), width: "fill", height: 176, fit: "cover" },
  { type: "frame", name: "Details", layout: "column", gap: 14, padding: [24, 26, 28], width: "fill", height: "hug", children: [
    { type: "frame", name: "Top", layout: "row", justify: "space-between", align: "center", width: "fill", height: "hug", children: [
      T(tag, { fontSize: 12, fontWeight: 600, letterSpacing: 1.4, color: pop ? GOLD : RUST }),
      ...(pop ? [{ type: "frame", name: "Badge", layout: "row", padding: [5, 10], radius: 99, fill: GOLD, width: "hug", height: "hug", children: [T("Most loved", { fontSize: 12, fontWeight: 600, color: INK })] }] : []) ] },
    T(name, { fontSize: 24, fontWeight: 600, color: pop ? "#fff" : INK }),
    { type: "frame", name: "Price", layout: "row", gap: 8, align: "end", width: "fill", height: "hug", children: [
      T(price, { fontSize: 52, fontFamily: "DM Serif Display", color: pop ? GOLD : RUST, lineHeight: 1 }),
      T("per week", { fontSize: 15, color: pop ? "#bdb6ab" : SOFT }) ] },
    { type: "frame", name: "Perks", layout: "column", gap: 10, padding: [6, 0, 8], width: "fill", height: "hug", children: bullets.map(b => check(b, pop)) },
    btn("Join the club", !pop, { width: "fill", fill: pop ? GOLD : INK, stroke: null, children: [T("Join the club", { fontSize: 16, fontWeight: 600, color: pop ? INK : "#fff" })] }) ] } ] });
const nav = { type: "frame", name: "Nav", layout: "row", justify: "space-between", align: "center", width: "fill", height: "hug", children: [
  { type: "frame", name: "Logo", layout: "row", gap: 10, align: "center", width: "hug", height: "hug", children: [
    { type: "shape", shape: "ellipse", name: "Mark", width: 28, height: 28, fill: "linear-gradient(135deg, #f3bd72 0%, #c0612f 100%)" },
    T("moonbake", { fontSize: 24, fontFamily: "DM Serif Display" }) ] },
  { type: "frame", name: "Links", layout: "row", gap: 34, width: "hug", height: "hug", children: ["Menu", "Bread club", "Visit us", "Our story"].map((l, i) => T(l, { fontSize: 15, fontWeight: i === 1 ? 600 : 500, color: i === 1 ? INK : SOFT })) },
  btn("Order ahead", true, { padding: [11, 20], children: [T("Order ahead", { fontSize: 14, fontWeight: 600, color: "#fff" })] }) ] };
const hero = { type: "frame", name: "Hero", layout: "row", gap: 56, align: "center", width: "fill", height: "hug", children: [
  { type: "frame", name: "Intro", layout: "column", gap: 22, width: "fill", height: "hug", children: [
    T("THE BREAD CLUB", { fontSize: 13, fontWeight: 600, letterSpacing: 1.6, color: RUST }),
    T("A loaf every Saturday, kept for you.", { fontSize: 68, fontFamily: "DM Serif Display", lineHeight: 1.02, letterSpacing: -1.2, width: "fill" }),
    T("Pick a plan, choose your loaf the night before, and skip the queue. Baked at 4am in Alfama, ready by 7.", { fontSize: 19, lineHeight: 1.5, color: "#5d5951", width: "fill" }),
    { type: "frame", name: "Actions", layout: "row", gap: 12, padding: [8, 0, 0], width: "hug", height: "hug", children: [btn("Join the club", true), btn("See this week's menu", false)] },
    { type: "frame", name: "Proof", layout: "row", gap: 12, align: "center", padding: [10, 0, 0], width: "hug", height: "hug", children: [
      { type: "frame", name: "Faces", layout: "row", gap: -10, width: "hug", height: "hug", children: ["bun", "croissant", "rye"].map(n => ({ type: "image", name: "Member", src: IMG(n), width: 34, height: 34, radius: 99, fit: "cover", stroke: CREAM, strokeWidth: 2, strokeAlign: "outside" })) },
      T("★ 4.9  ·  1,200 members in Lisbon", { fontSize: 14, fontWeight: 500, color: "#3d3a35" }) ] } ] },
  { type: "frame", name: "Hero photo", layout: "none", width: 520, height: 470, children: [
    { type: "image", name: "Fresh loaves", src: IMG("hero"), x: 0, y: 0, width: 520, height: 470, radius: 28, fit: "cover" },
    { type: "frame", name: "Fresh card", layout: "row", gap: 12, align: "center", padding: [12, 16, 12, 12], x: -36, y: 360, width: "hug", height: "hug", radius: 18, fill: "#ffffff", shadow: "0 18px 40px -12px rgba(40,25,10,0.28)", children: [
      { type: "image", name: "Thumb", src: IMG("loaf"), width: 48, height: 48, radius: 12, fit: "cover" },
      { type: "frame", name: "Text", layout: "column", gap: 2, width: "hug", height: "hug", children: [T("Out of the oven at 7:00", { fontSize: 14, fontWeight: 600 }), T("Sourdough · rye · focaccia", { fontSize: 13, color: SOFT })] } ] } ] } ] };
const plans = { ref: "grid", type: "frame", name: "Plans", layout: "grid", columns: 3, gap: 22, width: "fill", height: "hug", children: [
  plan("p1", "bun", "WEEKLY LOAF", "Just for me", "$9", ["One loaf of your choice", "Pick up any morning", "Swap or skip online"]),
  plan("p2", "focaccia", "FAMILY TABLE", "For the house", "$28", ["Three loaves + six buns", "First pick of specials", "Skip a week any time"], true),
  plan("p3", "hands", "OFFICE DROP", "For the team", "$45", ["Delivered by 9am", "Pastries for twelve", "Invoice monthly"]) ] };
window.__richParts = { nav, hero, plans, plan, T, btn, IMG };
window.__richOps = [{ op: "create", parent: "canvas", node: { ref: "club", type: "frame", name: "Bread club", width: 1280, height: "hug", x: 0, y: 1100, fill: CREAM, layout: "column", gap: 64, padding: [32, 72, 80], children: [nav, hero,
  { type: "frame", name: "Plans section", layout: "column", gap: 28, width: "fill", height: "hug", children: [
    { type: "frame", name: "Plans heading", layout: "row", justify: "space-between", align: "end", width: "fill", height: "hug", children: [
      T("Three ways to join", { fontSize: 40, fontFamily: "DM Serif Display", letterSpacing: -0.5 }),
      T("Cancel or pause whenever you like.", { fontSize: 15, color: SOFT }) ] }, plans ] } ] } }];
window.__richPhoneOps = [{ op: "create", parent: "canvas", node: { type: "frame", name: "Bread club — Phone", width: 402, height: 874, clip: true, device: "iphone-16-pro", deviceFinish: "desert", x: 1440, y: 1100, fill: CREAM, layout: "column", gap: 22, padding: [64, 20, 40], children: [
  { type: "frame", name: "Nav", layout: "row", justify: "space-between", align: "center", width: "fill", height: "hug", children: [
    { type: "frame", name: "Logo", layout: "row", gap: 8, align: "center", width: "hug", height: "hug", children: [{ type: "shape", shape: "ellipse", name: "Mark", width: 22, height: 22, fill: "linear-gradient(135deg, #f3bd72 0%, #c0612f 100%)" }, T("moonbake", { fontSize: 20, fontFamily: "DM Serif Display" })] },
    btn("Order", true, { padding: [8, 14], children: [T("Order", { fontSize: 13, fontWeight: 600, color: "#fff" })] }) ] },
  { type: "image", name: "Fresh loaves", src: IMG("hero"), width: "fill", height: 210, radius: 20, fit: "cover" },
  T("THE BREAD CLUB", { fontSize: 11, fontWeight: 600, letterSpacing: 1.4, color: RUST }),
  T("A loaf every Saturday, kept for you.", { fontSize: 38, fontFamily: "DM Serif Display", lineHeight: 1.04, letterSpacing: -0.6, width: "fill" }),
  T("Choose your loaf the night before and skip the queue.", { fontSize: 16, lineHeight: 1.45, color: "#5d5951", width: "fill" }),
  btn("Join the club", true, { width: "fill" }),
  plan("q2", "focaccia", "FAMILY TABLE", "For the house", "$28", ["Three loaves + six buns", "First pick of specials"], true) ] } }];
})();
