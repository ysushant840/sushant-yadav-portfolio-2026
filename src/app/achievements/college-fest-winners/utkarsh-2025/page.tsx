import Link from "next/link";

export default function Utkarsh2025() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <header className="border-b border-white/10 px-6 py-6"><div className="mx-auto flex max-w-[1000px] justify-between"><Link href="/" className="text-sm font-black"><span className="text-[#ed3038]">SY.</span> SUSHANT YADAV</Link><Link href="/achievements/college-fest-winners" className="text-xs text-white/60">← ALL YEARS</Link></div></header>
      <section className="mx-auto max-w-[1000px] px-6 py-20">
        <p className="text-[10px] font-bold tracking-[3px] text-[#ed3038]">COLLEGE FEST COMPETITION WINNERS</p>
        <h1 className="mt-5 text-5xl font-black sm:text-7xl">UTKARSH <span className="text-[#ed3038]">2025.</span></h1>
        <article className="mt-12 border border-white/10 bg-[#111] p-7 sm:p-10">
          <p className="text-[10px] font-bold tracking-widest text-[#ed3038]">COMPETITION WINNER</p>
          <h2 className="mt-5 text-3xl font-bold">Think Tank</h2>
          <p className="mt-3 text-xl font-semibold text-[#ed3038]">1st Position</p>
          <p className="mt-5 text-xs text-white/45">UTKARSH 2025 · College Fest</p>
          <a href="/certificates/utkrash%20think%20thank%202025.jpg.jpeg" target="_blank" rel="noreferrer" className="mt-8 inline-block text-[10px] font-bold tracking-widest text-[#ed3038] underline underline-offset-4">VIEW ORIGINAL CERTIFICATE ↗</a>
        </article>
        <Link href="/gallery#utkarsh-2025" className="mt-8 inline-block border border-white/20 px-6 py-4 text-[10px] font-bold tracking-widest hover:border-[#ed3038]">VIEW EVENT GALLERY ↗</Link>
      </section>
    </main>
  );
}
