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
