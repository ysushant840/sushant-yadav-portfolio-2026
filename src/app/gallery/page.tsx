import Link from "next/link";

const collections = [
  {
    "id": "ncsc",
    "title": "National Children's Science Congress",
    "subtitle": "Participation · Guide Teacher · Judging",
    "year": "2019–2026",
    "photos": [
      "/images/ncsc/ncsc-event-01.jpeg",
      "/images/ncsc/ncsc-event-02.jpeg",
      "/images/ncsc/ncsc-event-03.jpeg",
      "/images/ncsc/ncsc-event-04.jpeg",
      "/images/ncsc/ncsc-event-05.jpeg",
      "/images/ncsc/ncsc-event-06.jpeg",
      "/images/ncsc/ncsc-event-07.jpeg",
      "/images/ncsc/ncsc-event-08.jpeg"
    ]
  },
  {
    "id": "science-club",
    "title": "District Science Club",
    "subtitle": "Science Model Competition · Judging",
    "year": "2026",
    "photos": [
      "/images/science-club-judging/01-bouquet-felicitation.jpeg",
      "/images/science-club-judging/02-judging-recognition-presentation.jpeg",
      "/images/science-club-judging/03-district-science-club-award-plaque.jpeg",
      "/images/science-club-judging/04-science-model-competition-audience.jpeg",
      "/images/science-club-judging/05-hindustan-newspaper-coverage.jpeg",
      "/images/science-club-judging/06-dainik-jagran-newspaper-coverage.jpeg",
      "/images/science-club-judging/07-jagran-epaper-coverage.jpeg",
      "/images/science-club-judging/08-newspaper-event-report.jpeg"
    ]
  },
  {
    "id": "gdgoc",
    "title": "Google Developer Groups on Campus",
    "subtitle": "Developer Community · Events · Workshops",
    "year": "2026",
    "photos": [
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.11 AM (1).jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.11 AM.jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.12 AM.jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.13 AM (1).jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.13 AM.jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.14 AM (1).jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.14 AM (2).jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.14 AM.jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.15 AM (1).jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.15 AM.jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.54 AM (1).jpeg",
      "/images/collections/GDGC/WhatsApp Image 2026-12-03 at 1.21.54 AM.jpeg"
    ]
  },
  {
    "id": "governor-award",
    "title": "Governor Award & Recognition",
    "subtitle": "Awards · Recognition · Milestones",
    "year": "2018",
    "photos": [
      "/images/collections/governor arawded photo/WhatsApp Image 2026-12-03 at 1.09.50 AM (1).jpeg",
      "/images/collections/governor arawded photo/WhatsApp Image 2026-12-03 at 1.09.50 AM.jpeg",
      "/images/collections/governor arawded photo/WhatsApp Image 2026-12-03 at 1.09.51 AM (1).jpeg",
      "/images/collections/governor arawded photo/WhatsApp Image 2026-12-03 at 1.09.51 AM (2).jpeg",
      "/images/collections/governor arawded photo/WhatsApp Image 2026-12-03 at 1.09.51 AM.jpeg",
      "/images/collections/governor arawded photo/WhatsApp Image 2026-12-03 at 1.09.52 AM.jpeg"
    ]
  },
  {
    "id": "ieee",
    "title": "IEEE Student Branch",
    "subtitle": "Leadership · Membership · Technical Community",
    "year": "2025–2026",
    "photos": [
      "/images/collections/IEEE/WhatsApp Image 2026-12-03 at 1.23.22 AM (1).jpeg",
      "/images/collections/IEEE/WhatsApp Image 2026-12-03 at 1.23.22 AM (2).jpeg",
      "/images/collections/IEEE/WhatsApp Image 2026-12-03 at 1.23.22 AM.jpeg",
      "/images/collections/IEEE/WhatsApp Image 2026-12-03 at 1.23.23 AM (1).jpeg",
      "/images/collections/IEEE/WhatsApp Image 2026-12-03 at 1.23.23 AM.jpeg",
      "/images/collections/IEEE/WhatsApp Image 2026-12-03 at 1.23.24 AM (1).jpeg",
      "/images/collections/IEEE/WhatsApp Image 2026-12-03 at 1.23.24 AM.jpeg"
    ]
  },
  {
    "id": "iisf",
    "title": "India International Science Festival",
    "subtitle": "Innovation · Science · Recognition",
    "year": "2024",
    "photos": [
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.57 AM (1).jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.57 AM.jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.58 AM (1).jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.58 AM (2).jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.58 AM.jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.59 AM (1).jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.59 AM (2).jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.12.59 AM.jpeg",
      "/images/collections/India international science festival/WhatsApp Image 2026-12-03 at 1.13.00 AM.jpeg"
    ]
  },
  {
    "id": "national-showcase",
    "title": "National Showcase Winner",
    "subtitle": "Make Tomorrow · Innovation for Generations",
    "year": "2018",
    "photos": [
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.19 AM (1).jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.19 AM.jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.20 AM (1).jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.20 AM (2).jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.20 AM.jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.21 AM (1).jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.21 AM (2).jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.21 AM.jpeg",
      "/images/collections/national showcase winner photo/WhatsApp Image 2026-12-03 at 1.08.22 AM.jpeg"
    ]
  },
  {
    "id": "utkarsh",
    "title": "UTKARSH College Fest",
    "subtitle": "Competition Winners · Technical Trophy",
    "year": "2025–2026",
    "photos": [
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.28 AM (2).jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.28 AM.jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.25 AM (1).jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.25 AM (2).jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.25 AM.jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.26 AM (1).jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.26 AM.jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.27 AM (1).jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.27 AM (2).jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.27 AM.jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.28 AM (1).jpeg",
      "/images/collections/utkrash college fest/WhatsApp Image 2026-12-03 at 1.20.29 AM.jpeg"
    ]
  },
  {
    "id": "manak-inspire",
    "title": "Manak Inspire Award",
    "subtitle": "MANAK INSPIRE AWARD",
    "year": "See event documentation",
    "photos": [
      "/images/collections/Manak Inspire Award/WhatsApp Image 2026-12-03 at 1.35.12 AM.jpeg",
      "/images/collections/Manak Inspire Award/WhatsApp Image 2026-12-03 at 1.35.13 AM (1).jpeg",
      "/images/collections/Manak Inspire Award/WhatsApp Image 2026-12-03 at 1.35.13 AM.jpeg"
    ]
  },
  {
    "id": "defspace-symposium",
    "title": "4th Indian DefSpace Symposium",
    "subtitle": "4TH INDIAN DEFSPACE SYMPOSIUM",
    "year": "See event documentation",
    "photos": [
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.03 AM (1).jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.03 AM.jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.04 AM.jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.05 AM.jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.06 AM.jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.07 AM (1).jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.07 AM.jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.08 AM (1).jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.08 AM (2).jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.08 AM.jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.09 AM (1).jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.09 AM (2).jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.09 AM.jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.10 AM (1).jpeg",
      "/images/collections/4th Indian DefSpace Symposium/WhatsApp Image 2026-12-03 at 1.28.10 AM.jpeg"
    ]
  }
];

const navItems = [
  ["Home", "/"],
  ["About", "/about"],
  ["Education", "/education"],
  ["Skills", "/skills"],
  ["Projects", "/projects"],
  ["Research", "/research"],
  ["Achievements", "/achievements"],
  ["Leadership", "/leadership"],
  ["Media", "/media"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
];

export default function GalleryPage() {
  const ready = collections.filter((c) => c.photos.length > 0);
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <header className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-5 border-b border-white/10 px-6 py-6 lg:px-14">
        <Link href="/" className="text-xl font-black"><span className="text-[#ed3038]">SY.</span> <span className="text-xs tracking-widest">SUSHANT YADAV</span></Link>
        <nav className="flex flex-wrap gap-5">{navItems.map(([label, href]) => <Link key={href} href={href} className={`text-[10px] font-semibold hover:text-[#ed3038] ${href === "/gallery" ? "text-white" : "text-white/50"}`}>{label}</Link>)}</nav>
      </header>

      <section className="mx-auto max-w-[1400px] px-6 pb-16 pt-24 lg:px-14">
        <p className="mb-6 text-[10px] font-bold tracking-[0.25em] text-[#ed3038]">SELECTED ORIGINAL PHOTOGRAPHS</p>
        <h1 className="max-w-5xl text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[100px]">Moments &<br/><span className="text-[#ed3038]">experiences.</span></h1>
        <p className="mt-8 max-w-2xl text-sm leading-8 text-white/55">A curated archive of original photographs from competitions, innovation milestones, IEEE, GDG on Campus and science events.</p>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-24 lg:px-14">
        <div className="mb-9 border-b border-white/15 pb-5">
          <p className="text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">PHOTO COLLECTIONS</p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Explore the moments.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {collections.map((c, i) => (
            <article key={c.id} id={c.id} className="overflow-hidden border border-white/10 bg-[#111] transition hover:border-[#ed3038]/60">
              {c.photos.length > 0 ? (
                <Link href={`#${c.id}-photos`} className="grid h-[250px] grid-cols-2 gap-1 overflow-hidden bg-black">
                  {c.photos.slice(0, 2).map((src) => <div key={src} className="overflow-hidden"><img src={src} alt={c.title} className="h-full w-full object-cover transition duration-700 hover:scale-105"/></div>)}
                </Link>
              ) : <div className="flex h-[180px] items-center justify-center bg-[#0d0d0d] text-[10px] tracking-widest text-white/30">PHOTOS TO BE ADDED</div>}
              <div className="p-6 sm:p-8">
                <div className="flex justify-between gap-3 text-[9px] font-bold tracking-widest text-[#ed6469]"><span>{c.subtitle}</span><span className="text-white/40">{c.year}</span></div>
                <h3 className="mt-4 text-2xl font-bold">{c.title}</h3>
                <p className="mt-2 text-xs text-white/45">{c.photos.length} original photographs</p>
                {c.photos.length > 0 && <Link href={`#${c.id}-photos`} className="mt-6 inline-flex border-b border-[#ed3038] pb-2 text-[10px] font-bold tracking-widest hover:text-[#ed6469]">VIEW MORE PHOTOS ({String(c.photos.length).padStart(2, "0")}) ↗</Link>}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-14">
          <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">COMPLETE PHOTO ARCHIVE</p>
          <h2 className="mb-14 text-3xl font-bold sm:text-5xl">Inside each collection.</h2>
          {ready.map((c) => (
            <section key={c.id} id={`${c.id}-photos`} className="mb-20 scroll-mt-8">
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-5">
                <div><p className="mb-2 text-[9px] font-bold tracking-widest text-[#ed6469]">{c.subtitle} · {c.year}</p><h3 className="text-2xl font-bold sm:text-3xl">{c.title}</h3></div>
                <span className="text-[10px] text-white/40">{c.photos.length} PHOTOS</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {c.photos.map((src, i) => <a key={src} href={src} target="_blank" rel="noreferrer" className="group overflow-hidden border border-white/10 bg-[#111] hover:border-[#ed3038]/70">
                  <div className="h-[280px] overflow-hidden bg-black"><img src={src} alt={`${c.title} photograph ${i + 1}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105"/></div>
                  <p className="p-4 text-[10px] font-bold tracking-wider text-white/65">VIEW ORIGINAL PHOTO ↗</p>
                </a>)}
              </div>
            </section>
          ))}
        </div>
      </section>
      <footer className="border-t border-white/10 px-6 py-8 text-center text-[10px] tracking-widest text-white/35">© 2026 SUSHANT YADAV. BUILT WITH PURPOSE.</footer>
    </main>
  );
}
