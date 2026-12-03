window.__turns = window.__turns || [];
window.__ccFriModel = async (m) => {
  await new Promise(r => setTimeout(r, window.__turnDelay ?? 600));
  const t = window.__turns.shift();
  if (!t) return { ok: true, content: [{ type: "text", text: "Done." }], stop: "end_turn" };
  return { ok: true, content: t, stop: t.some(b => b.type === "tool_use") ? "tool_use" : "end_turn" };
};
let __n = 0;
window.__edit = (summary, operations) => ({ type: "tool_use", id: "tu_" + (++__n), name: "edit", input: { summary, operations } });
window.__say = (text) => ({ type: "text", text });
