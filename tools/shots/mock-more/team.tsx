import { Suspense } from "react";
import { connection } from "next/server";
import { HomeClient, type HomeProject } from "@/app/HomeClient";
async function Inner() {
  await connection();
  const now = Date.now();
  const projects: HomeProject[] = ["merrowby site", "merrowby app", "launch room"].map((name, i) => ({ id: `t${i}`, slug: `t${i}`, name, repo: `merrowby/${name.split(" ").pop()}`, branch: "canvas/x", mine: true, members: 4, created: new Date(now - 9e8).toISOString(), edited: new Date(now - i * 4e7).toISOString(), team: "m" }));
  const p = (login: string) => ({ id: login, login, avatarUrl: null, owner: login === "tural" });
  return <HomeClient accounts={[]} plan="Team" user={{ login: "tural", avatarUrl: null, hasGitHub: true }} userId="tural" projects={projects} teams={[{ id: "m", name: "merrowby", owner: true, people: [p("tural"), p("maya"), p("andrea"), p("noor")], invites: [] }]} error={null} />;
}
export default function Page() { return <Suspense><Inner /></Suspense>; }
