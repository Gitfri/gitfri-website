// Design layers the "agent" builds, in the merrowby look.
const SANS = "Inter Tight", INK = "#111111", SOFT = "#6b6b66", AMBER = "#f2c063";
const plan = (name, price, per, bullets, pop, tag = "#2b6fd6") => ({ type: "frame", name: name + " plan", layout: "column", gap: 12, padding: 28, width: "fill", height: "hug", fill: pop ? INK : "#ffffff", radius: 12, stroke: pop ? null : "#e4e4e1", strokeWidth: 1, children: [
  { type: "text", text: name, fontSize: 18, fontWeight: 600, letterSpacing: -.3, fontFamily: SANS, color: pop ? AMBER : tag },
  { type: "text", text: price, fontSize: 64, fontWeight: 600, letterSpacing: -2.6, lineHeight: 1.1, fontFamily: SANS, color: pop ? "#ffffff" : INK },
  { type: "text", text: per, fontSize: 15, fontFamily: SANS, color: pop ? "#b9b9b4" : SOFT },
  ...bullets.map(b => ({ type: "text", text: "✓  " + b, fontSize: 16, fontFamily: SANS, color: pop ? "#ededea" : "#3b3b38" })),
  { type: "frame", name: "Button", layout: "row", justify: "center", padding: [14, 24], width: "fill", height: "hug", radius: 99, fill: pop ? "#ffffff" : INK, children: [{ type: "text", text: "Plan this week", fontSize: 16, fontWeight: 600, fontFamily: SANS, color: pop ? INK : "#ffffff" }] },
]});
exports.plansFrame = (x = 0, y = 0) => ({ type: "frame", name: "Plans", width: 1280, height: "hug", x, y, fill: "#ffffff", layout: "column", gap: 44, padding: [80, 64], children: [] });
exports.heading = { type: "frame", name: "Heading", layout: "column", gap: 16, width: "fill", height: "hug", children: [
  { type: "text", text: "One price a person. Quiet Fridays included.", fontSize: 76, fontWeight: 600, fontFamily: SANS, color: INK, letterSpacing: -3.6, lineHeight: 1.02, width: "fill" },
  { type: "text", text: "Start on your own, bring the team when the week gets busy.", fontSize: 20, fontFamily: SANS, color: SOFT } ] };
exports.grid = { type: "frame", name: "Plans", layout: "grid", columns: 3, gap: 20, width: "fill", height: "hug", children: [] };
exports.plans = [
  plan("Just me", "€0", "for as long as you like", ["One week, one page", "Your own notes"], false, "#2b6fd6"),
  plan("Small team", "€9", "a person, each month", ["A week everyone can see", "See who has room", "Helpers that do the chasing"], true),
  plan("Everyone", "€14", "a person, each month", ["Single sign-on", "Every team, one Monday"], false, "#4b8a55"),
];
exports.plan = plan;
exports.phone = (x = 0, y = 0) => ({ type: "frame", ref: "phone", name: "Plans — Phone", width: 402, height: 874, clip: true, device: "iphone-16-pro", deviceFinish: "natural", x, y, fill: "#ffffff", layout: "column", gap: 18, padding: [70, 20, 40], children: [
  { type: "text", text: "One price a person.", fontSize: 44, fontWeight: 600, letterSpacing: -2, lineHeight: 1, fontFamily: SANS, color: INK, width: "fill" },
  { type: "text", text: "Quiet Fridays included.", fontSize: 17, fontFamily: SANS, color: SOFT },
  { ref: "pgrid", type: "frame", name: "Plans", layout: "column", gap: 12, width: "fill", height: "hug", children: [
    plan("Just me", "€0", "for as long as you like", ["One week, one page"]),
    plan("Small team", "€9", "a person, each month", ["A week everyone can see"], true),
  ] } ] });
