export function Nav() {
  return (
    <nav className="flex items-center justify-between px-14 py-5">
      <b className="text-xl tracking-tight">merrowby</b>
      <div className="flex gap-7 text-[15px] font-medium"><a>Product</a><a>Teams</a><a>Pricing</a></div>
      <a className="rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-white">Try merrowby</a>
    </nav>
  );
}
