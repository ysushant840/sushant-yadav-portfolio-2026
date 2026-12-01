
import Link from "next/link";
import Image from "next/image";
import { achievements } from "../data/achievements";

const categories = [
  "Competition",
  "Award",
  "Participation",
  "Judging",
  "Leadership",
  "Research",
  "Media",
];

export default function AchievementsPage() {
  const featured = achievements.filter((item) => item.featured);

  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="border-b border-white/10 bg-[#ed3038] px-5 py-2 text-center text-[9px] font-bold tracking-[2px]">
        A JOURNEY OF IDEAS, EFFORT & IMPACT
      </div>

      <header className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-5 border-b border-white/10 px-6 py-6 lg:px-12">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-3xl font-black text-[#ed3038]">SY.</span>
          <span className="text-xs font-extrabold tracking-[2px]">
            SUSHANT YADAV
          </span>
        </Link>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/media" className="hover:text-white">Media</Link>
          <Link href="/achievements" className="text-[#ed3038]">Achievements</Link>
          <Link href="/leadership" className="hover:text-white">Leadership</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </nav>

        <Link
          href="/contact"
          className="border border-white/20 px-5 py-3 text-[10px] font-bold tracking-wider hover:border-[#ed3038]"
        >
          LET&apos;S TALK ↗
        </Link>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-20 pt-24 lg:px-12 lg:pb-28 lg:pt-32">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-white/50">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          MILESTONES · RECOGNITION · ACHIEVEMENTS
        </p>

        <h1 className="text-6xl font-black leading-[0.95] tracking-[-0.07em] sm:text-8xl lg:text-[112px]">
          The journey.
          <br />
          <span className="text-[#ed3038]">The impact.</span>
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end">
          <p className="max-w-xl text-sm leading-8 text-white/55">
            Every milestone represents curiosity, persistence and the courage
            to turn ideas into action. A growing archive of competitions,
            recognitions, research and leadership.
          </p>
          <p className="text-[10px] font-bold tracking-[2px] text-white/40">
            SUSHANT YADAV / ACHIEVEMENT ARCHIVE
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-12">
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black text-[#ed3038]">2018</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">INNOVATION JOURNEY BEGAN</p>
          </div>
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black">National</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">SHOWCASE RECOGNITION</p>
          </div>
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black text-[#ed3038]">{achievements.length.toString().padStart(2, "0")}</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">RECORDED MILESTONES</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-12">
        <div className="mb-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            THE HIGHLIGHTS
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            Moments that <span className="text-white/35">matter.</span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((item, index) => (
            <article
              key={item.id}
              className="group flex min-h-[260px] flex-col justify-between border border-white/10 bg-[#111] p-7 transition hover:border-[#ed3038]/70 sm:p-9"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">
                  {String(index + 1).padStart(2, "0")} / {item.category.toUpperCase()}
                </span>
                <span className="text-xs text-white/40">{item.year}</span>
              </div>

              <div className="mt-10">
                <h3 className="text-2xl font-bold leading-tight sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm font-semibold text-[#ed3038]">
                  {item.result}
                </p>
                <p className="mt-4 text-xs leading-7 text-white/50">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-[10px] text-white/40">{item.organizer}</span>
                <span className="text-[9px] font-bold tracking-wider text-white/50">
                  {item.proofStatus.toUpperCase()}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#090909] py-24">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            JUDGING & PROFESSIONAL RECOGNITION
          </p>
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="max-w-3xl text-4xl font-black tracking-tight sm:text-6xl">
              Recognition through
              <span className="block text-white/35">contribution.</span>
            </h2>
            <p className="max-w-sm text-sm leading-7 text-white/45">
              Invitations to evaluate young innovators and support science-led learning.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="group overflow-hidden border border-white/10 bg-[#111] transition hover:border-[#ed3038]/70">
              <div className="relative aspect-[16/9] overflow-hidden bg-black">
                <Image src="/images/ncsc/ncsc-event-08.jpeg" alt="Certificate of Appreciation" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain transition duration-500 group-hover:scale-[1.03]" />
                <span className="absolute left-5 top-5 bg-[#ed3038] px-3 py-2 text-[9px] font-bold tracking-wider">04 NOVEMBER 2026</span>
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-[9px] font-bold tracking-[2px] text-[#ed3038]">32ND NATIONAL CHILDREN&apos;S SCIENCE CONGRESS</p>
                <h3 className="mt-4 text-2xl font-bold sm:text-3xl">Invited to Serve as a Judge</h3>
                <p className="mt-3 text-sm leading-7 text-white/50">District-Level Project Presentation Competition · Sant Kabir Nagar, Uttar Pradesh</p>
                <Link href="/achievements/ncsc-judge-2026" className="mt-7 inline-flex gap-3 border-b border-[#ed3038] pb-2 text-[10px] font-bold tracking-wider group-hover:text-[#ed3038]">VIEW FULL DETAILS ↗</Link>
              </div>
            </article>
            <article className="group overflow-hidden border border-white/10 bg-[#111] transition hover:border-[#ed3038]/70">
              <div className="relative aspect-[16/9] overflow-hidden bg-black">
                <Image src="/images/science-club-judging/02-judging-recognition-presentation.jpeg" alt="Recognition presentation at Science Model Competition" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain transition duration-500 group-hover:scale-[1.03]" />
                <span className="absolute left-5 top-5 bg-[#ed3038] px-3 py-2 text-[9px] font-bold tracking-wider">26 NOVEMBER 2026</span>
              </div>
              <div className="p-7 sm:p-9">
                <p className="text-[9px] font-bold tracking-[2px] text-[#ed3038]">DISTRICT SCIENCE CLUB · SANT KABIR NAGAR</p>
                <h3 className="mt-4 text-2xl font-bold sm:text-3xl">District-Level Science Model Competition</h3>
                <p className="mt-3 text-sm leading-7 text-white/50">Served as a member of the judging panel · Vikas Bhawan, Uttar Pradesh</p>
                <Link href="/achievements/science-model-judge-2026" className="mt-7 inline-flex gap-3 border-b border-[#ed3038] pb-2 text-[10px] font-bold tracking-wider group-hover:text-[#ed3038]">VIEW FULL DETAILS ↗</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-[#111] py-24">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            COMPLETE RECORD
          </p>
          <h2 className="mb-12 text-4xl font-black tracking-tight sm:text-6xl">
            Achievement <span className="text-white/35">archive.</span>
          </h2>

          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((category) => (
              <span
                key={category}
                className="border border-white/15 px-4 py-2 text-[9px] font-bold tracking-wider text-white/65"
              >
                {category.toUpperCase()}
              </span>
            ))}
          </div>

          <div className="border-t border-white/15">
            {achievements.map((item, index) => (
              <article
                key={item.id}
                className="grid gap-4 border-b border-white/10 py-7 md:grid-cols-[60px_1fr_180px] md:items-center"
              >
                <span className="text-sm font-bold text-[#ed3038]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <p className="mb-2 text-[9px] font-bold tracking-[2px] text-white/40">
                    {item.category.toUpperCase()} · {item.year}
                  </p>
                  <h3 className="text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#ed3038]">{item.result}</p>
                  <p className="mt-2 max-w-2xl text-xs leading-6 text-white/45">
                    {item.description}
                  </p>
                </div>

                <div className="text-left md:text-right">
                  <p className="text-[10px] text-white/45">{item.organizer}</p>
                  <p className="mt-2 text-[9px] font-bold tracking-wider text-white/35">
                    {item.proofStatus.toUpperCase()}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-12">
        <div className="border border-white/10 bg-[#111] p-8 sm:p-14">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            THE STORY CONTINUES
          </p>
          <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            Every milestone is a beginning, not an ending.
          </h2>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/media" className="bg-[#ed3038] px-6 py-4 text-[10px] font-bold tracking-wider">
              EXPLORE MEDIA FEATURES ↗
            </Link>
            <Link href="/" className="border border-white/20 px-6 py-4 text-[10px] font-bold tracking-wider">
              BACK TO HOME ↗
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#070707] px-6 py-9">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-5">
          <Link href="/" className="text-sm font-black tracking-widest">
            <span className="text-[#ed3038]">SY.</span> SUSHANT YADAV
          </Link>
          <p className="text-[9px] tracking-widest text-white/35">
            DESIGNED WITH INTENT. BUILT WITH CURIOSITY. © 2026
          </p>
        </div>
      </footer>
    </main>
  );
}
