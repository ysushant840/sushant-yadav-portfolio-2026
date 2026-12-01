import Link from "next/link";
import Image from "next/image";

const photos = [
  { src: "/images/science-club-judging/01-bouquet-felicitation.jpeg", title: "Felicitation Ceremony" },
  { src: "/images/science-club-judging/02-judging-recognition-presentation.jpeg", title: "Recognition Presentation" },
  { src: "/images/science-club-judging/03-district-science-club-award-plaque.jpeg", title: "District Science Club Plaque" },
  { src: "/images/science-club-judging/04-science-model-competition-audience.jpeg", title: "Competition and Participants" },
  { src: "/images/science-club-judging/05-hindustan-newspaper-coverage.jpeg", title: "Newspaper Coverage 01" },
  { src: "/images/science-club-judging/06-dainik-jagran-newspaper-coverage.jpeg", title: "Newspaper Coverage 02" },
  { src: "/images/science-club-judging/07-jagran-epaper-coverage.jpeg", title: "Newspaper E-paper Coverage" },
  { src: "/images/science-club-judging/08-newspaper-event-report.jpeg", title: "Newspaper Event Report" }];

export default function DetailPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <header className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 border-b border-white/10 px-6 py-6 lg:px-12">
        <Link href="/achievements" className="text-sm font-black tracking-widest"><span className="text-[#ed3038]">SY.</span> SUSHANT YADAV</Link>
        <Link href="/achievements" className="text-[10px] font-bold tracking-wider text-white/60 hover:text-white">← BACK TO ACHIEVEMENTS</Link>
      </header>
      <section className="mx-auto max-w-[1240px] px-6 pb-16 pt-20 lg:px-12 lg:pt-28">
        <p className="mb-6 text-[10px] font-bold tracking-[3px] text-[#ed3038]">JUDGING RECOGNITION · 26 NOVEMBER 2026</p>
        <h1 className="max-w-4xl text-4xl font-black leading-tight tracking-tight sm:text-6xl">District-Level Science Model Competition</h1>
        <p className="mt-6 max-w-3xl text-sm leading-8 text-white/55">Served as a member of the judging panel at the District-Level Science Model Competition and Science Popularization, Communication & Public Awareness Programme held at Vikas Bhawan, Sant Kabir Nagar, Uttar Pradesh. This archive includes event photographs and available newspaper coverage.</p>

      </section>
      <section className="border-y border-white/10 bg-[#111] py-16">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
          <div className="mb-9">
            <p className="mb-3 text-[10px] font-bold tracking-[3px] text-[#ed3038]">DOCUMENTATION & PHOTOGRAPHS</p>
            <h2 className="text-3xl font-black sm:text-4xl">The evidence archive.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo) => (
              <figure key={photo.src} className="overflow-hidden border border-white/10 bg-[#090909]">
                <a href={photo.src} target="_blank" rel="noreferrer" aria-label={`Open ${photo.title} full size`}>
                  <div className="relative aspect-[4/3] bg-black">
                    <Image src={photo.src} alt={photo.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-contain transition duration-500 hover:scale-[1.02]" />
                  </div>
                </a>
                <figcaption className="border-t border-white/10 px-4 py-4 text-[10px] font-bold tracking-wider text-white/65">{photo.title.toUpperCase()}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      <footer className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-9 lg:px-12">
        <span className="text-xs font-black tracking-widest"><span className="text-[#ed3038]">SY.</span> SUSHANT YADAV</span>
        <Link href="/achievements" className="text-[10px] font-bold tracking-wider text-white/50 hover:text-white">← ALL ACHIEVEMENTS</Link>
      </footer>
    </main>
  );
}
