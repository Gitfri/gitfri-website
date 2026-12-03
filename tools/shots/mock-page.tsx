// Scratch route for rendering website mockups. Never committed.
import { Editor } from "../p/[slug]/editor/Editor";

export default async function Mock({ searchParams }: { searchParams: Promise<{ me?: string }> }) {
  const login = (await searchParams).me ?? "tural";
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
      repo="moonbake/site"
      branch="canvas/moonbake"
      headSha="abc123"
      entries={[{ path: "index.html", type: "blob" }, { path: "menu.html", type: "blob" }, { path: "style.css", type: "blob" }]}
      pages={["index.html", "menu.html"]}
      previewRoot="http://127.0.0.1:8123/"
      initialView="design"
      initialFile={null}
      collab="local"
      aiEnabled={true}
      chrome={{ projectName: "moonbake", user: { login, avatarUrl: null }, share: <span>Share</span>, memberCount: 3, people }}
    />
    </div></div>
  );
}
