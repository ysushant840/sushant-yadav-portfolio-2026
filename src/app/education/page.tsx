import Link from "next/link";

const navItems = [
  ["Home", "/"], ["About", "/about"], ["Education", "/education"],
  ["Skills", "/skills"], ["Projects", "/projects"], ["Research", "/research"],
  ["Achievements", "/achievements"], ["Leadership", "/leadership"],
  ["Media", "/media"], ["Gallery", "/gallery"], ["Contact", "/contact"],
];

const records = [
  {
    level: "CLASS 10",
    year: "2020",
    title: "Secondary Education",
    school: "Hiralal Ramniwas Inter College (HRIC)",
    place: "Khalilabad, Sant Kabir Nagar, Uttar Pradesh",
    board: "Uttar Pradesh Board",
    result: "74.86%",
    number: "01",
  },
  {
    level: "CLASS 12",
    year: "2022",
    title: "Senior Secondary Education",
    school: "Hiralal Ramniwas Inter College (HRIC)",
    place: "Khalilabad, Sant Kabir Nagar, Uttar Pradesh",
    board: "Uttar Pradesh Board",
    result: "75.98%",
    number: "02",
  },
  {
    level: "UNDERGRADUATE",
    year: "2024 — 2028",
    title: "Bachelor of Technology",
    school: "Babu Banarasi Das Northern India Institute of Technology (BBDNIIT)",
    place: "Lucknow, Uttar Pradesh",
    board: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    result: "Computer Science & Engineering",
    number: "03",
  },
];

export default function EducationPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-[#f3f0eb]">
      <header className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-5 border-b border-white/10 px-6 py-6 lg:px-12">
        <Link href="/" className="text-xl font-black"><span className="text-[#ed3038]">SY.</span> <span className="text-xs tracking-widest">SUSHANT YADAV</span></Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-3 text-[10px] font-semibold text-white/55">
          {navItems.map(([label, href]) => <Link key={href} href={href} className={href === "/education" ? "text-[#ed3038]" : "transition hover:text-white"}>{label}</Link>)}
        </nav>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-16 pt-24 lg:px-12 lg:pt-32">
        <p className="mb-6 text-[10px] font-bold tracking-[3px] text-[#ed3038]">ACADEMIC BACKGROUND / 01—03</p>
        <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h1 className="text-6xl font-black leading-[0.92] tracking-[-0.065em] sm:text-8xl">Education<span className="text-[#ed3038]">.</span><br/><span className="text-white/30">& learning.</span></h1>
          <p className="max-w-xl text-sm leading-8 text-white/50">From my school years in Khalilabad to pursuing Computer Science Engineering in Lucknow, every step has shaped my curiosity, discipline and passion for learning.</p>
        </div>
        <div className="mt-14 grid grid-cols-3 border-y border-white/10 py-6">
          <div><p className="text-2xl font-black sm:text-3xl">2020</p><p className="mt-1 text-[9px] tracking-widest text-white/35">CLASS 10</p></div>
          <div className="border-x border-white/10 px-5"><p className="text-2xl font-black sm:text-3xl">2022</p><p className="mt-1 text-[9px] tracking-widest text-white/35">CLASS 12</p></div>
          <div className="pl-5"><p className="text-2xl font-black sm:text-3xl">2028</p><p className="mt-1 text-[9px] tracking-widest text-white/35">B.TECH TARGET</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-28 lg:px-12">
        <div className="mb-10 flex items-center justify-between">
          <p className="text-[10px] font-bold tracking-[3px] text-white/40">MY ACADEMIC TIMELINE</p>
          <span className="text-[10px] text-[#ed3038]">2020 — 2028</span>
        </div>
        <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[19px] before:top-8 before:w-px before:bg-gradient-to-b before:from-[#ed3038] before:via-white/20 before:to-transparent md:before:left-[27px]">
          {records.map((item) => (
            <article key={item.number} className="group relative grid gap-6 rounded-sm border border-white/10 bg-gradient-to-br from-white/[0.055] to-white/[0.015] p-6 pl-14 transition duration-300 hover:-translate-y-1 hover:border-[#ed3038]/50 hover:bg-white/[0.06] sm:p-8 sm:pl-16 lg:grid-cols-[110px_1fr_auto] lg:items-center">
              <span className="absolute left-[11px] top-9 z-10 h-4 w-4 rounded-full border-2 border-[#ed3038] bg-[#090909] shadow-[0_0_18px_rgba(237,48,56,0.45)] md:left-[19px]"/>
              <div>
                <p className="text-[10px] font-black tracking-[2px] text-[#ed3038]">{item.level}</p>
                <p className="mt-3 text-sm font-bold text-white/55">{item.year}</p>
              </div>
              <div>
                <p className="mb-2 text-[9px] tracking-[2px] text-white/30">ACADEMIC MILESTONE {item.number}</p>
                <h2 className="text-xl font-black sm:text-2xl">{item.title}</h2>
                <p className="mt-3 text-sm font-semibold text-white/80">{item.school}</p>
                <p className="mt-2 text-xs leading-6 text-white/45">{item.place}</p>
                <p className="mt-1 text-xs text-white/35">{item.board}</p>
              </div>
              <div className="border-t border-white/10 pt-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <p className="text-[9px] font-bold tracking-[2px] text-white/35">{item.number === "03" ? "DEGREE / SPECIALIZATION" : "BOARD RESULT"}</p>
                <p className="mt-2 text-lg font-black text-white sm:text-xl">{item.result}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-[10px] leading-6 text-white/30">B.Tech completion year is the expected graduation year.</p>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-[9px] tracking-widest text-white/35">DESIGNED WITH INTENT. BUILT WITH CURIOSITY. © 2026 SUSHANT YADAV</footer>
    </main>
  );
}
