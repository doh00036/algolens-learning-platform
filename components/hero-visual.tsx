export function HeroVisual() {
  return (
    <div className="relative mx-auto flex h-[420px] w-full max-w-[520px] items-center justify-center">
      <div className="hero-orb absolute inset-12 rounded-full blur-2xl" />
      <div className="absolute inset-0 rounded-[2rem] border border-white/70 bg-white/75 shadow-card backdrop-blur">
        <div className="absolute inset-5 rounded-[1.5rem] border border-teal/10 bg-hero-grid bg-[size:32px_32px]" />
      </div>

      <div className="absolute left-8 top-12 rounded-2xl border border-teal/15 bg-white/95 p-4 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Array View</p>
        <div className="mt-4 flex gap-2">
          {["00", "01", "02", "03", "04"].map((item, index) => (
            <div
              key={item}
              className={`rounded-xl px-3 py-4 text-center text-sm font-semibold ${
                index === 2 ? "bg-amber text-white" : "bg-mist text-ink"
              }`}
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 right-8 w-[64%] rounded-[1.7rem] border border-teal/15 bg-white/95 p-5 shadow-card">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Graph Lens</p>
        <div className="relative mt-5 h-40 rounded-[1.3rem] bg-mist">
          <div className="absolute left-8 top-12 h-3 w-3 rounded-full bg-teal" />
          <div className="absolute left-24 top-6 h-3 w-3 rounded-full bg-teal" />
          <div className="absolute left-28 top-28 h-3 w-3 rounded-full bg-amber" />
          <div className="absolute right-12 top-16 h-3 w-3 rounded-full bg-teal" />
          <div className="absolute right-24 bottom-8 h-3 w-3 rounded-full bg-teal" />

          <div className="absolute left-10 top-[52px] h-px w-16 bg-slate/40" />
          <div className="absolute left-[112px] top-[40px] h-16 w-px rotate-[55deg] bg-slate/40" />
          <div className="absolute left-[126px] top-[86px] h-px w-24 -rotate-[18deg] bg-slate/40" />
          <div className="absolute right-[84px] top-[82px] h-px w-12 rotate-[28deg] bg-slate/40" />

          <div className="absolute left-20 top-10 flex h-20 w-20 items-center justify-center rounded-full border-8 border-amber/20 bg-amber/10">
            <div className="h-10 w-10 rounded-full bg-white/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
