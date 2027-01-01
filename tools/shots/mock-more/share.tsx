import { SharePanel } from "../../p/[slug]/SharePanel";
export default function Page() {
  const m = (login: string, role: "owner" | "admin" | "edit" | "view") => ({ userId: login, login, avatarUrl: null, role }) as never;
  return (
    <div className="flex h-dvh items-start justify-center bg-canvas pt-16">
      <div className="overflow-hidden rounded-card border border-zinc-200 bg-white shadow-xl">
        <SharePanel projectId="p" slug="merrowby" isOwner myRole="owner" members={[m("tural", "owner"), m("maya", "admin"), m("andrea", "editor"), m("noor", "viewer")]} joinLink={{ url: "https://app.gitfri.com/join/quiet-friday", expiresAt: null }} waiting={[]} repo={{ fullName: "merrowby/site", workBranch: "canvas/merrowby", baseBranch: "main" }} />
      </div>
    </div>
  );
}
