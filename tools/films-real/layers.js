// Design layers the "agent" builds, in the moonbake look.
const SERIF = "Instrument Serif", SANS = "Inter Tight";
const plan = (name, price, per, bullets, pop) => ({ type: "frame", name: name + " plan", layout: "column", gap: 12, padding: 28, width: "fill", height: "hug", fill: pop ? "#231f1a" : "#fbf8f3", radius: 6, stroke: pop ? null : "#ddd4c6", strokeWidth: 1, children: [
  { type: "text", text: name.toUpperCase(), fontSize: 12, fontWeight: 600, letterSpacing: 1.6, fontFamily: SANS, color: pop ? "#e9c58f" : "#a9542a" },
  { type: "text", text: price, fontSize: 64, fontFamily: SERIF, color: pop ? "#fbf6ee" : "#231f1a" },
  { type: "text", text: per, fontSize: 15, fontFamily: SANS, color: pop ? "#b9ad9b" : "#6f675c" },
  ...bullets.map(b => ({ type: "text", text: "—  " + b, fontSize: 16, fontFamily: SANS, color: pop ? "#efe6d8" : "#3b352d" })),
  { type: "frame", name: "Button", layout: "row", justify: "center", padding: [14, 24], width: "fill", height: "hug", radius: 99, fill: pop ? "#fbf6ee" : "#231f1a", children: [{ type: "text", text: "JOIN THE CLUB", fontSize: 13, fontWeight: 600, letterSpacing: 1.6, fontFamily: SANS, color: pop ? "#231f1a" : "#fbf6ee" }] },
]});
exports.clubFrame = (x = 0, y = 0) => ({ type: "frame", name: "Bread club", width: 1280, height: "hug", x, y, fill: "#f4efe7", layout: "column", gap: 40, padding: [80, 64], children: [] });
exports.heading = { type: "frame", name: "Heading", layout: "column", gap: 14, width: "fill", height: "hug", children: [
  { type: "text", text: "THE BREAD CLUB", fontSize: 12, fontWeight: 600, letterSpacing: 1.8, fontFamily: SANS, color: "#a9542a" },
  { type: "text", text: "A loaf every Saturday, kept for you.", fontSize: 84, fontFamily: SERIF, color: "#231f1a", letterSpacing: -1, width: "fill" },
  { type: "text", text: "Pick a plan, choose your loaf the night before, and skip the queue.", fontSize: 20, fontFamily: SANS, color: "#6f675c" } ] };
exports.grid = { type: "frame", name: "Plans", layout: "grid", columns: 3, gap: 20, width: "fill", height: "hug", children: [] };
exports.plans = [
  plan("Weekly loaf", "$9", "per week", ["One loaf of your choice", "Pick up any morning"]),
  plan("Family table", "$28", "per week", ["Three loaves + six buns", "Skip a week any time", "First pick of specials"], true),
  plan("Office drop", "$45", "per week", ["Delivered by 9am", "Pastries for twelve"]),
];
exports.plan = plan;
exports.phone = (x = 0, y = 0) => ({ type: "frame", ref: "phone", name: "Bread club — Phone", width: 402, height: 874, clip: true, device: "iphone-16-pro", deviceFinish: "desert", x, y, fill: "#f4efe7", layout: "column", gap: 18, padding: [70, 20, 40], children: [
  { type: "text", text: "THE BREAD CLUB", fontSize: 11, fontWeight: 600, letterSpacing: 1.6, fontFamily: "Inter Tight", color: "#a9542a" },
  { type: "text", text: "A loaf every Saturday, kept for you.", fontSize: 44, fontFamily: "Instrument Serif", color: "#231f1a", width: "fill" },
  { ref: "pgrid", type: "frame", name: "Plans", layout: "column", gap: 12, width: "fill", height: "hug", children: [
    exports.plan("Weekly loaf", "$9", "per week", ["One loaf of your choice"]),
    exports.plan("Family table", "$28", "per week", ["Three loaves + six buns"], true),
  ] } ] });
