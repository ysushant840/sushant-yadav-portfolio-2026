import Link from "next/link";

const competitions = [
  "Smart Bharat Innovation Challenge",
  "Reverse Engineering Bharat",
  "Science Expo",
];

export default function Utkarsh2026() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <header className="border-b border-white/10 px-6 py-6"><div className="mx-auto flex max-w-[1000px] justify-between"><Link href="/" className="text-sm font-black"><span className="text-[#ed3038]">SY.</span> SUSHANT YADAV</Link><Link href="/achievements/college-fest-winners" className="text-xs text-white/60">← ALL YEARS</Link></div></header>
      <section className="mx-auto max-w-[1000px] px-6 py-20">
        <p className="text-[10px] font-bold tracking-[3px] text-[#ed3038]">COLLEGE FEST COMPETITION WINNERS</p>
        <h1 className="mt-5 text-5xl font-black sm:text-7xl">UTKARSH <span className="text-[#ed3038]">2026.</span></h1>
        <p className="mt-6 text-sm text-white/50">Three competitions · First position in all three</p>
        <div className="mt-12 space-y-4">
          {competitions.map((name, i) => (
            <article key={name} className="border border-white/10 bg-[#111] p-6 sm:p-8">
              <p className="text-[10px] font-bold tracking-widest text-[#ed3038]">COMPETITION 0{i + 1}</p>
              <h2 className="mt-4 text-2xl font-bold">{name}</h2>
              <p className="mt-3 font-semibold text-[#ed3038]">1st Position</p>
              <p className="mt-4 text-[9px] font-bold tracking-widest text-white/40">CERTIFICATE TO BE ADDED</p>
            </article>
          ))}
        </div>
        <Link href="/gallery#utkarsh-2026" className="mt-8 inline-block border border-white/20 px-6 py-4 text-[10px] font-bold tracking-widest hover:border-[#ed3038]">VIEW EVENT GALLERY ↗</Link>
      </section>
    </main>
  );
}
