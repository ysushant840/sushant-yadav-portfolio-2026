import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Education", href: "/education" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Achievements", href: "/achievements" },
  { label: "Leadership", href: "/leadership" },
  { label: "Media", href: "/media" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function ResearchPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="bg-[#ed3038] px-5 py-3 text-center text-[10px] font-bold tracking-[0.22em] text-white">
        RESEARCH · PUBLICATIONS · INNOVATION
      </div>

      <header className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 border-b border-white/10 px-6 py-6 lg:px-14">
        <Link href="/" className="shrink-0 text-xl font-black tracking-tight">
          <span className="text-[#ed3038]">SY.</span>
          <span className="ml-2 text-[10px] tracking-[0.2em]">SUSHANT YADAV</span>
        </Link>
        <nav className="hidden flex-wrap items-center justify-center gap-x-7 gap-y-3 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[10px] font-semibold transition hover:text-[#ed3038] ${
                item.href === "/research" ? "text-white" : "text-[#aaa6a1]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="shrink-0 border border-white/15 px-4 py-3 text-[10px] font-bold tracking-widest transition hover:border-[#ed3038]"
        >
          LET&apos;S TALK ↗
        </Link>
      </header>

      <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-24 lg:px-14 lg:pt-32">
        <div className="mb-8 flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-[#99958f]">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          RESEARCH & PUBLICATIONS
        </div>
        <h1 className="max-w-5xl text-6xl font-black leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-[100px]">
          Research with
          <br />
          <span className="text-[#ed3038]">real purpose.</span>
        </h1>
        <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
          <p className="max-w-2xl text-lg leading-8 text-[#b7b3ae]">
            Exploring how technology and engineering can address practical
            challenges. My research interests connect real-world problems with
            thoughtful design, experimentation and innovation.
          </p>
          <div className="border-l-2 border-[#ed3038] pl-6">
            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              RESEARCH FOCUS
            </p>
            <p className="text-xl font-semibold leading-8">
              Internet of Things
              <br />
              Healthcare Technology
              <br />
              Real-Time Monitoring
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-28 lg:px-14">
        <div className="mb-8 border-b border-white/15 pb-5">
          <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
            PEER-REVIEWED RESEARCH
          </p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Published work.
          </h2>
        </div>

        <article className="border border-white/10 bg-[#101010] p-7 sm:p-12">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
            <span className="border border-[#ed3038]/50 px-4 py-2 text-[10px] font-bold tracking-[0.16em] text-[#ed3038]">
              IEEE PUBLICATION
            </span>
            <span className="text-xs tracking-widest text-[#99958f]">
              ICACT 2026
            </span>
          </div>

          <p className="mb-5 text-[10px] font-bold tracking-[0.2em] text-[#99958f]">
            RESEARCH PAPER
          </p>
          <h3 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Real-Time Stretcher Location and Occupancy Monitoring System for
            Hospital Emergency Response
          </h3>

          <p className="mt-8 max-w-3xl text-base leading-8 text-[#aaa6a1]">
            This research presents an IoT-based approach to monitoring
            stretcher location and occupancy to support hospital emergency
            response. The associated prototype explores GPS-based location
            tracking, occupancy sensing and connected monitoring.
          </p>

          <div className="mt-10 grid gap-7 border-t border-white/10 pt-8 sm:grid-cols-2">
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-[#77736e]">
                CONFERENCE
              </p>
              <p className="text-lg font-semibold">ICACT 2026</p>
            </div>
            <div>
              <p className="mb-2 text-[10px] font-bold tracking-[0.18em] text-[#77736e]">
                DOI
              </p>
              <p className="break-all text-sm text-[#d1cdc7]">
                10.1109/ICACT70625.2026.11748666
              </p>
            </div>
          </div>

          <div className="mt-10 grid overflow-hidden border border-white/15 bg-[#111111] md:grid-cols-[320px_1fr]">
            <a
              href="/images/research/ieee-xplore-paper.png"
              target="_blank"
              rel="noreferrer"
              className="group relative block overflow-hidden border-b border-white/10 md:border-b-0 md:border-r"
              aria-label="Open original IEEE Xplore screenshot"
            >
              <img
                src="/images/research/ieee-xplore-paper.png"
                alt="Original IEEE Xplore publication page showing the published research paper"
                className="h-full min-h-[220px] max-h-[270px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 left-3 bg-black/85 px-3 py-2 text-[9px] font-bold tracking-widest text-white">
                ORIGINAL IEEE XPLORE VIEW ↗
              </span>
            </a>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <p className="mb-3 text-[9px] font-bold tracking-[0.2em] text-[#ed3038]">
                VERIFIED PUBLICATION · IEEE
              </p>
              <h4 className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
                Real-Time Stretcher Location and Occupancy Monitoring System for Hospital Emergency Response
              </h4>
              <p className="mt-4 text-sm text-[#aaa6a1]">
                Sushant Yadav · Abhishek Kumar Singh
              </p>
              <p className="mt-2 text-[10px] font-semibold tracking-widest text-[#77736e]">
                ICACT 2026 · IEEE XPLORE
              </p>
              <a
                href="https://ieeexplore.ieee.org/document/11748666"
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-fit items-center gap-4 bg-[#ed3038] px-5 py-3 text-[10px] font-bold tracking-widest text-white transition hover:bg-white hover:text-black"
              >
                VIEW FULL PUBLICATION <span className="text-base">↗</span>
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://doi.org/10.1109/ICACT70625.2026.11748666"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-5 bg-[#ed3038] px-6 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-black"
            >
              VIEW PUBLICATION <span>↗</span>
            </a>
            <a
              href="https://ieeexplore.ieee.org/document/11748666"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-5 border border-white/20 px-6 py-4 text-xs font-bold tracking-widest transition hover:border-[#ed3038]"
            >
              IEEE XPLORE ↗
            </a>
          </div>
        </article>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-[1280px] px-6 py-16 lg:px-14">
          <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
            CONTINUOUS EXPLORATION
          </p>
          <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Turning practical questions into research-driven solutions.
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-[#99958f]">
            More research work, technical documentation and publications will
            be added as they are verified and ready to share.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-7 text-center text-[10px] tracking-widest text-[#77736e]">
        © 2026 SUSHANT YADAV. BUILT WITH PURPOSE.
      </footer>
    </main>
  );
}
