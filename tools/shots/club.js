var plan = (ref, name, price, per, bullets, pop) => ({ ref, type: "frame", name: name + " plan", layout: "column", gap: 14, padding: 28, width: "fill", height: "hug", fill: pop ? "#1d1c1a" : "#ffffff", radius: 20, stroke: pop ? null : "#ebe5dc", strokeWidth: 1, shadow: pop ? "0 24px 48px -16px rgba(60,30,10,0.35)" : null, children: [
  { type: "text", text: name, fontSize: 22, fontWeight: 600, fontFamily: "Inter", color: pop ? "#fff" : "#1d1c1a" },
  { type: "text", text: price, fontSize: 56, fontWeight: 400, fontFamily: "DM Serif Display", color: pop ? "#f3bd72" : "#c0612f" },
  { type: "text", text: per, fontSize: 15, fontFamily: "Inter", color: pop ? "#bdb6ab" : "#6b665d" },
  ...bullets.map(b => ({ type: "text", text: "✓  " + b, fontSize: 16, fontFamily: "Inter", color: pop ? "#eee" : "#3d3a35" })),
  { type: "frame", name: "Button", layout: "row", justify: "center", padding: [14, 24], width: "fill", height: "hug", radius: 99, fill: pop ? "#f3bd72" : "#1d1c1a", children: [{ type: "text", text: "Join the club", fontSize: 17, fontWeight: 600, fontFamily: "Inter", color: pop ? "#1d1c1a" : "#fff" }] },
]});
window.__clubOps = [{ op: "create", parent: "canvas", node: { ref: "club", type: "frame", name: "Bread club", width: 1280, height: "hug", x: 0, y: 1100, fill: "#faf8f5", layout: "column", gap: 40, padding: [72, 80], children: [
  { type: "frame", name: "Heading", layout: "column", gap: 12, width: "fill", height: "hug", children: [
    { type: "text", text: "The bread club", fontSize: 72, fontFamily: "DM Serif Display", color: "#1d1c1a", letterSpacing: -1 },
    { type: "text", text: "Fresh loaves every week, saved for you before the doors open.", fontSize: 22, fontFamily: "Inter", color: "#5d5951" } ] },
  { ref: "grid", type: "frame", name: "Plans", layout: "grid", columns: 3, gap: 20, width: "fill", height: "hug", children: [
    plan("p1", "Weekly loaf", "$8", "per week", ["One loaf of your choice", "Pick up any morning"]),
    plan("p2", "Family table", "$19", "per week", ["Three loaves + six buns", "Skip a week any time", "First pick of specials"], true),
    plan("p3", "Office drop", "$45", "per week", ["Delivered by 9am", "Pastries for twelve"]),
  ] } ] } }];
window.__phoneOps = [{ op: "create", parent: "canvas", node: { type: "frame", name: "Bread club — Phone", width: 402, height: 874, clip: true, device: "iphone-16-pro", deviceFinish: "desert", x: 1400, y: 1100, fill: "#faf8f5", layout: "column", gap: 24, padding: [72, 20, 40], children: [
  { type: "text", text: "The bread club", fontSize: 44, fontFamily: "DM Serif Display", color: "#1d1c1a", width: "fill" },
  { type: "text", text: "Fresh loaves every week, saved for you before the doors open.", fontSize: 17, fontFamily: "Inter", color: "#5d5951", width: "fill" },
  { type: "frame", name: "Plans", layout: "column", gap: 14, width: "fill", height: "hug", children: [
    plan("q2", "Family table", "$19", "per week", ["Three loaves + six buns", "Skip a week any time"], true),
    plan("q1", "Weekly loaf", "$8", "per week", ["One loaf of your choice"]),
    plan("q3", "Office drop", "$45", "per week", ["Delivered by 9am"]),
  ] } ] } }];
// Preview video: four phone screens, wired with interactions after they exist (window.__protoWire).
var pTxt = (text, size, extra) => Object.assign({ type: "text", text, fontSize: size, fontFamily: "Inter", color: "#1d1c1a" }, extra || {});
var pBtn = (name, label, dark) => ({ ref: name, type: "frame", name, layout: "row", justify: "center", padding: [16, 24], width: "fill", height: "hug", radius: 99, fill: dark ? "#1d1c1a" : "#f3bd72", children: [pTxt(label, 17, { fontWeight: 600, color: dark ? "#fff" : "#1d1c1a" })] });
var pScreen = (ref, name, x, children, extra) => ({ op: "create", parent: "canvas", node: Object.assign({ ref, type: "frame", name, width: 402, height: 874, clip: true, device: "iphone-16-pro", deviceFinish: "desert", x, y: 0, fill: "#faf8f5", layout: "column", gap: 20, padding: [72, 22, 40], children }, extra || {}) });
var pCard = (ref, name, price, line, dark) => ({ ref, type: "frame", name: name + " card", layout: "column", gap: 6, padding: 22, width: "fill", height: "hug", radius: 22, fill: dark ? "#1d1c1a" : "#fff", stroke: dark ? null : "#ebe5dc", strokeWidth: 1, children: [
  pTxt(name, 19, { fontWeight: 600, color: dark ? "#fff" : "#1d1c1a" }), pTxt(price, 40, { fontFamily: "DM Serif Display", color: dark ? "#f3bd72" : "#c0612f" }), pTxt(line, 15, { color: dark ? "#bdb6ab" : "#6b665d" }) ] });
window.__protoOps = [
  pScreen("s1", "Plans", 0, [ pTxt("The bread club", 40, { fontFamily: "DM Serif Display" }), pTxt("Pick a plan. Fresh loaves, saved for you every week.", 17, { color: "#5d5951", width: "fill" }),
    pCard("c1", "Weekly loaf", "$8", "One loaf, any morning"), pCard("c2", "Family table", "$19", "Three loaves + six buns", true), pCard("c3", "Office drop", "$45", "Pastries for twelve by 9am") ], { startScreen: true }),
  pScreen("s2", "Family table", 520, [ pTxt("‹ Plans", 17, { ref: "back", color: "#c0612f", fontWeight: 600 }),
    { type: "frame", name: "Photo", width: "fill", height: 260, radius: 22, fill: "linear-gradient(160deg, #f3bd72, #c0612f)" },
    pTxt("Family table", 34, { fontFamily: "DM Serif Display" }), pTxt("$19 a week", 22, { color: "#c0612f", fontWeight: 600 }),
    pTxt("✓  Three loaves + six buns\n✓  Skip a week any time\n✓  First pick of specials", 17, { color: "#3d3a35", lineHeight: 1.7, width: "fill" }),
    pBtn("join", "Join the club", true) ]),
  pScreen("s3", "Pickup", 1040, [ pTxt("‹ Family table", 17, { ref: "back2", color: "#c0612f", fontWeight: 600 }),
    pTxt("When do you pick up?", 34, { fontFamily: "DM Serif Display" }), pTxt("Your loaves wait on the warm shelf from 7am.", 17, { color: "#5d5951", width: "fill" }),
    { type: "frame", name: "Days", layout: "row", gap: 10, width: "fill", height: "hug", children: ["Sat", "Sun", "Mon"].map((d, i) => ({ type: "frame", name: d, layout: "row", justify: "center", padding: [14, 0], width: "fill", height: "hug", radius: 14, fill: i === 0 ? "#1d1c1a" : "#f4efe8", children: [pTxt(d, 16, { fontWeight: 600, color: i === 0 ? "#fff" : "#1d1c1a" })] })) },
    { type: "frame", name: "Spacer", width: "fill", height: 300 },
    pBtn("pay", "Pay $19 a week") ]),
  pScreen("s4", "Welcome", 1560, [ { type: "frame", name: "Spacer", width: "fill", height: 120 }, pTxt("🥖", 72), pTxt("You’re in!", 44, { fontFamily: "DM Serif Display" }),
    pTxt("Your first family table is saved for Saturday morning.", 18, { color: "#5d5951", width: "fill" }), pBtn("done", "Back to plans", true) ], { layout: "column", justify: "start" }),
];
window.__protoWire = (c) => [
  { op: "update", id: c.c2, props: { interactions: [{ trigger: "click", action: "navigate", to: c.s2, transition: "push-left", duration: 450 }] } },
  { op: "update", id: c.back, props: { interactions: [{ trigger: "click", action: "back", transition: "push-right" }] } },
  { op: "update", id: c.join, props: { interactions: [{ trigger: "click", action: "navigate", to: c.s3, transition: "slide-up", duration: 450 }] } },
  { op: "update", id: c.back2, props: { interactions: [{ trigger: "click", action: "back", transition: "push-right" }] } },
  { op: "update", id: c.pay, props: { interactions: [{ trigger: "click", action: "navigate", to: c.s4, transition: "dissolve", duration: 400 }] } },
  { op: "update", id: c.done, props: { interactions: [{ trigger: "click", action: "navigate", to: c.s1, transition: "push-right", duration: 450 }] } },
];
