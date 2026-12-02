import Image from "next/image";
import Link from "next/link";

export default function NCSCPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <header className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-8 lg:px-12">
        <Link href="/achievements" className="text-xs font-black tracking-widest">
          <span className="text-[#ed3038]">SY.</span> SUSHANT YADAV
        </Link>
        <Link href="/achievements" className="text-[10px] font-bold tracking-wider text-white/55 hover:text-white">
          ← ALL ACHIEVEMENTS
        </Link>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-14 pt-16 lg:px-12">
        <p className="mb-4 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
          PARTICIPATION · GUIDANCE · JUDGING · 2019–2026
        </p>
        <h1 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
          National Children&apos;s Science Congress
        </h1>
        <p className="mt-6 max-w-3xl text-sm leading-8 text-white/60">
          A continuing journey with NCSC — from participation and State Child Scientist recognition,
          to contributing as a Guide Teacher, and later being invited to serve as a Judge.
        </p>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-16 lg:px-12">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="border border-white/10 bg-[#111] p-6">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">2019 · PARTICIPATION</p>
            <h2 className="mt-3 text-xl font-bold">27th State Level NCSC</h2>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Certificate of Participation and recognition as State Child Scientist.
            </p>
          </article>
          <article className="border border-white/10 bg-[#111] p-6">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">2023 · GUIDE TEACHER</p>
            <h2 className="mt-3 text-xl font-bold">31st State Level NCSC</h2>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Certificate of Appreciation acknowledging contribution as Guide Teacher.
            </p>
          </article>
          <article className="border border-white/10 bg-[#111] p-6">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">2026 · INVITED JUDGE</p>
            <h2 className="mt-3 text-xl font-bold">32nd NCSC</h2>
            <p className="mt-3 text-sm leading-7 text-white/55">
              Invited to judge the District-Level Project Presentation Competition on 4 November 2026.
            </p>
          </article>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-12">
          <p className="mb-3 text-[10px] font-bold tracking-[3px] text-[#ed3038]">OFFICIAL DOCUMENTATION</p>
          <h2 className="text-3xl font-black sm:text-4xl">Certificates & recognition.</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/55">
            Original documents supplied for the 2019, 2023 and 2026 NCSC milestones.
          </p>

          <div className="mt-8 border border-white/10 bg-[#111] p-5 sm:p-7">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">2019 & 2023 · TWO ORIGINAL CERTIFICATES</p>
            <h3 className="mt-2 text-xl font-bold">Participation & Guide Teacher</h3>
            <div className="mt-6 overflow-hidden bg-white">
              <iframe
                src="/images/ncsc/ncsc-participation-certificates.pdf#toolbar=1&view=FitH"
                title="NCSC participation and Guide Teacher certificates from 2019 and 2023"
                className="h-[780px] w-full"
              />
            </div>
            <a href="/images/ncsc/ncsc-participation-certificates.pdf" target="_blank" rel="noreferrer"
              className="mt-5 inline-flex border border-[#ed3038] px-5 py-3 text-[10px] font-bold tracking-[2px] hover:bg-[#ed3038]">
              OPEN 2019 & 2023 CERTIFICATES ↗
            </a>
          </div>

          <div className="mt-6 border border-white/10 bg-[#111] p-5 sm:p-7">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">2026 · JUDGING RECOGNITION</p>
            <h3 className="mt-2 text-xl font-bold">32nd National Children&apos;s Science Congress</h3>
            <p className="mt-2 text-sm leading-7 text-white/55">
              Judge-related document supplied for the 2026 District-Level Project Presentation Competition.
            </p>
            <a href="/images/ncsc/ncsc-judge-2026.jpeg" target="_blank" rel="noreferrer"
              className="mt-6 block max-w-3xl bg-white p-3">
              <Image
                src="/images/ncsc/ncsc-judge-2026.jpeg"
                alt="Original NCSC 2026 judging document"
                width={1400}
                height={1000}
                className="h-auto w-full object-contain"
              />
            </a>
            <a href="/images/ncsc/ncsc-judge-2026.jpeg" target="_blank" rel="noreferrer"
              className="mt-5 inline-flex border border-[#ed3038] px-5 py-3 text-[10px] font-bold tracking-[2px] hover:bg-[#ed3038]">
              OPEN 2026 JUDGE DOCUMENT ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4">
          <span className="text-xs font-black tracking-widest"><span className="text-[#ed3038]">SY.</span> SUSHANT YADAV</span>
          <Link href="/achievements" className="text-[10px] text-white/50">ALL ACHIEVEMENTS ↗</Link>
        </div>
      </footer>
    </main>
  );
}
