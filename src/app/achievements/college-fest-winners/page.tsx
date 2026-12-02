import Link from "next/link";

export default function CollegeFestWinners() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <header className="border-b border-white/10 px-6 py-6 lg:px-12">
        <div className="mx-auto flex max-w-[1100px] justify-between">
          <Link href="/" className="text-sm font-black tracking-widest"><span className="text-[#ed3038]">SY.</span> SUSHANT YADAV</Link>
          <Link href="/achievements" className="text-xs text-white/60 hover:text-white">← ACHIEVEMENTS</Link>
        </div>
      </header>
      <section className="mx-auto max-w-[1100px] px-6 py-20 lg:py-28">
        <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">COLLEGE FEST · COMPETITION ACHIEVEMENTS</p>
        <h1 className="max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">College Fest <span className="text-[#ed3038]">Competition Winners.</span></h1>
        <p className="mt-7 max-w-2xl text-sm leading-8 text-white/55">Select a UTKARSH year to explore the competitions and first-position achievements.</p>
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Link href="/achievements/college-fest-winners/utkarsh-2025" className="group border border-white/10 bg-[#111] p-8 transition hover:border-[#ed3038] sm:p-10">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">YEAR · 2025</p>
            <h2 className="mt-5 text-3xl font-black">UTKARSH 2025</h2>
            <p className="mt-4 text-sm font-semibold text-[#ed3038]">Think Tank — 1st Position</p>
            <p className="mt-5 text-xs text-white/45">Explore winner details and certificate.</p>
            <p className="mt-9 text-[10px] font-bold tracking-widest group-hover:text-[#ed3038]">EXPLORE 2025 ↗</p>
          </Link>
          <Link href="/achievements/college-fest-winners/utkarsh-2026" className="group border border-white/10 bg-[#111] p-8 transition hover:border-[#ed3038] sm:p-10">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">YEAR · 2026</p>
            <h2 className="mt-5 text-3xl font-black">UTKARSH 2026</h2>
            <p className="mt-4 text-sm font-semibold text-[#ed3038]">3 Competitions · 3 First Positions</p>
            <p className="mt-5 text-xs text-white/45">Explore all three competition wins.</p>
            <p className="mt-9 text-[10px] font-bold tracking-widest group-hover:text-[#ed3038]">EXPLORE 2026 ↗</p>
          </Link>
        </div>
      </section>
    </main>
  );
}
