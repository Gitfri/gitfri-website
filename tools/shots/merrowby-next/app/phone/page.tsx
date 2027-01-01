// gitfri-screen: mwphone
export default function Phone() {
  return (
    <main className="grid grid-cols-2 items-center gap-14 px-14 pt-14">
      <div className="flex flex-col items-start gap-6">
        <h1 className="text-[80px] leading-none font-semibold tracking-[-0.05em]">See who has room.</h1>
        <p className="text-lg text-soft">Before you ask. Before they sigh.</p>
        <a className="rounded-full bg-ink px-7 py-4 text-[17px] font-semibold text-white">Bring your team</a>
      </div>
      <img src="http://127.0.0.1:8123/img/mw-team.webp" alt="" className="h-[520px] w-full rounded-3xl object-cover" />
    </main>
  );
}
