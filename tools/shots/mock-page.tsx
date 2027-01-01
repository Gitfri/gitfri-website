// Scratch route for rendering website mockups. Never committed.
import { SKETCH_MARK } from "@/lib/collab/snapshot-format";
import { Editor } from "../p/[slug]/editor/Editor";

/** Small merrowby apps in other kinds of code (tools/shots/merrowby-next, -expo, -flutter). */
const APPS: Record<string, string[]> = {"next": ["app/globals.css", "app/layout.tsx", "app/page.tsx", "app/teams/page.tsx", "app/theme.css", "components/Nav.tsx", "package.json"], "expo": ["app.json", "app/(tabs)/_layout.tsx", "app/(tabs)/index.tsx", "app/(tabs)/team.tsx", "app/(tabs)/week.tsx", "app/_layout.tsx", "package.json"], "flutter": ["lib/main.dart", "lib/today.dart", "pubspec.yaml"], "step": ["app/globals.css", "app/layout.tsx", "app/page.tsx", "app/teams/page.tsx", "app/theme.css", "components/Nav.tsx", "package.json", "app/phone/page.tsx"]};

/** `?me=maya` another person, `?sketch=1` a project with no repo yet, `?app=app` the four phone pages, `?app=next|expo|flutter` another kind of app. */
export default async function Mock({ searchParams }: { searchParams: Promise<{ me?: string; sketch?: string; app?: string }> }) {
  const sp = await searchParams;
  const login = sp.me ?? "tural";
  const sketch = sp.sketch === "1";
  const phone = sp.app === "app";
  const other = APPS[sp.app ?? ""];
  const many = sp.app === "many" ? ["index", "teams", "pricing", "helpers", "launch-room", "templates", "customers", "stories", "changelog", "about", "jobs", "press", "security", "blog/quiet-fridays", "blog/one-page-weeks", "blog/who-has-room", "blog/fewer-meetings", "help/start", "help/plan-a-week", "help/invite", "help/launch-room", "help/billing", "contact", "terms"].map((p) => p + ".html") : null;
  const pages = many ? many : other ? [] : sketch ? [] : phone ? ["plans.html", "team.html", "start.html", "welcome.html"] : ["index.html", "teams.html"];
  const people = [
    { login: "tural", avatarUrl: null },
    { login: "maya", avatarUrl: null },
    { login: "andrea", avatarUrl: null },
  ];
  return (
    <div className="flex h-dvh flex-col"><div className="flex min-h-0 flex-1">
    <Editor
      slug="merrowby"
      projectId="00000000-0000-0000-0000-000000000001"
      me={{ userId: login === "tural" ? "u1" : "u-" + login, login, avatarUrl: null }}
      repo={sketch ? null : "merrowby/site"}
      branch={sketch ? "" : "canvas/merrowby"}
      headSha={sketch ? SKETCH_MARK : "abc123"}
      entries={other ? other.map((path) => ({ path, type: "blob" as const })) : sketch ? [] : [...pages, phone ? "app.css" : "style.css"].map((path) => ({ path, type: "blob" as const }))}
      pages={pages}
      previewRoot={sketch ? "" : phone ? "http://127.0.0.1:8123/app/" : "http://127.0.0.1:8123/"}
      initialView="design"
      initialFile={null}
      flutter={sp.app === "flutter" ? { root: "http://127.0.0.1:8123/__flutter/", setupNeeded: false, hasPreviews: false } : null}
      collab="local"
      chrome={{ projectName: "merrowby", user: { login, avatarUrl: null }, share: <span>Share</span>, memberCount: 3, people }}
    />
    </div></div>
  );
}
