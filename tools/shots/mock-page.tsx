// Scratch route for rendering website mockups. Never committed.
import { SKETCH_MARK } from "@/lib/collab/snapshot-format";
import { Editor } from "../p/[slug]/editor/Editor";

/** `?me=maya` another person, `?sketch=1` a project with no repo yet, `?app=club` the four bread club phone pages. */
export default async function Mock({ searchParams }: { searchParams: Promise<{ me?: string; sketch?: string; app?: string }> }) {
  const sp = await searchParams;
  const login = sp.me ?? "tural";
  const sketch = sp.sketch === "1";
  const club = sp.app === "club";
  const pages = sketch ? [] : club ? ["plans.html", "family.html", "pickup.html", "welcome.html"] : ["index.html", "menu.html"];
  const people = [
    { login: "tural", avatarUrl: null },
    { login: "maya", avatarUrl: null },
    { login: "andrea", avatarUrl: null },
  ];
  return (
    <div className="flex h-dvh flex-col"><div className="flex min-h-0 flex-1">
    <Editor
      slug="moonbake"
      projectId="00000000-0000-0000-0000-000000000001"
      me={{ userId: login === "tural" ? "u1" : "u-" + login, login, avatarUrl: null }}
      repo={sketch ? null : "moonbake/site"}
      branch={sketch ? "" : "canvas/moonbake"}
      headSha={sketch ? SKETCH_MARK : "abc123"}
      entries={sketch ? [] : [...pages, club ? "club.css" : "style.css"].map((path) => ({ path, type: "blob" as const }))}
      pages={pages}
      previewRoot={sketch ? "" : club ? "http://127.0.0.1:8123/club/" : "http://127.0.0.1:8123/"}
      initialView="design"
      initialFile={null}
      collab="local"
      chrome={{ projectName: "moonbake", user: { login, avatarUrl: null }, share: <span>Share</span>, memberCount: 3, people }}
    />
    </div></div>
  );
}
