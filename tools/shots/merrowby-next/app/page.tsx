export default function Home() {
  return (
    <main className="flex flex-col items-center gap-6 px-14 pt-14 text-center">
      <h1 className="max-w-4xl text-[88px] leading-none font-semibold tracking-[-0.05em]">One calm plan for the whole team.</h1>
      <p className="text-lg text-soft">One week everyone can see.</p>
      <a className="rounded-full bg-monday px-7 py-4 text-[17px] font-semibold text-white">Plan this week</a>
      <div className="mt-6 grid w-full grid-cols-3 gap-5">
        {["mw-week", "mw-launch", "mw-team"].map((n) => (
          <img key={n} src={`http://127.0.0.1:8123/img/${n}.webp`} alt="" className="h-96 w-full rounded-3xl object-cover" />
        ))}
      </div>
    </main>
  );
}
