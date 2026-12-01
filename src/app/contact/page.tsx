import Link from "next/link";

const platforms = [
  {
    name: "LinkedIn",
    detail: "Professional network & collaborations",
    url: "https://www.linkedin.com/in/sushant-ydv2302/",
  },
  {
    name: "GitHub",
    detail: "Projects, code & development",
    url: "https://github.com/ysushant840",
  },
  {
    name: "LeetCode",
    detail: "Problem solving & DSA practice",
    url: "https://leetcode.com/u/ysushant840/",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="border-b border-white/10 bg-[#ed3038] px-5 py-2 text-center text-[9px] font-bold tracking-[2px]">
        CONNECT · COLLABORATE · CREATE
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
          <Link href="/achievements" className="hover:text-white">Achievements</Link>
          <Link href="/events" className="hover:text-white">Events</Link>
          <Link href="/media" className="hover:text-white">Media</Link>
          <Link href="/leadership" className="hover:text-white">Leadership</Link>
          <Link href="/contact" className="text-[#ed3038]">Contact</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-24 pt-28 lg:px-12 lg:pt-36">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-white/50">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          OPEN TO IDEAS · OPPORTUNITIES · COLLABORATION
        </p>

        <h1 className="max-w-5xl text-6xl font-black leading-[0.95] tracking-[-0.07em] sm:text-8xl lg:text-[112px]">
          Let&apos;s create
          <br />
          <span className="text-[#ed3038]">something meaningful.</span>
        </h1>

        <p className="mt-10 max-w-2xl text-sm leading-8 text-white/55">
          Have an idea, a project, or an opportunity to collaborate?
          Connect with me through my professional platforms.
        </p>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto max-w-[1240px] px-6 py-16 lg:px-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            FIND ME ONLINE
          </p>
          <h2 className="mb-10 text-4xl font-black sm:text-6xl">
            Let&apos;s connect.
          </h2>

          <div className="border-t border-white/15">
            {platforms.map((platform, index) => (
              <a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid gap-4 border-b border-white/10 py-8 transition-colors hover:bg-white/[0.03] md:grid-cols-[70px_1fr_auto] md:items-center md:px-5"
              >
                <span className="text-sm font-bold text-[#ed3038]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-2xl font-bold transition-colors group-hover:text-[#ed3038] sm:text-3xl">
                    {platform.name}
                  </h3>
                  <p className="mt-2 text-xs text-white/45">
                    {platform.detail}
                  </p>
                </div>
                <span className="text-sm font-bold text-[#ed3038]">
                  VISIT PROFILE ↗
                </span>
              </a>
            ))}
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
