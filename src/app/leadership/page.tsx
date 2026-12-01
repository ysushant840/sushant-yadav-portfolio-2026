import Link from "next/link";

const roles = [
  {
    number: "01",
    organization: "IEEE STUDENT BRANCH · BBDNIIT",
    role: "Chairperson",
    period: "2025 — PRESENT",
    description:
      "Leading the student branch through team coordination, student engagement, membership initiatives and the planning and execution of technical and innovation-focused activities.",
    focus: ["Branch Leadership", "Team Coordination", "Student Engagement"],
  },
  {
    number: "02",
    organization: "GOOGLE DEVELOPER GROUPS ON CAMPUS",
    role: "Core Team Member",
    period: "JOINED 2025",
    description:
      "Contributing as a member of the campus developer community and supporting collaborative learning and technology-focused initiatives.",
    focus: ["Developer Community", "Collaboration", "Technology"],
  },
];

export default function LeadershipPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="border-b border-white/10 bg-[#ed3038] px-5 py-2 text-center text-[9px] font-bold tracking-[2px]">
        LEADERSHIP · PEOPLE · INITIATIVE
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
          <Link href="/leadership" className="text-[#ed3038]">Leadership</Link>
        </nav>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-24 pt-24 lg:px-12 lg:pt-32">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-white/50">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          LEADERSHIP · INITIATIVE · EXECUTION
        </p>

        <h1 className="max-w-5xl text-6xl font-black leading-[0.95] tracking-[-0.07em] sm:text-8xl lg:text-[112px]">
          Leading
          <br />
          <span className="text-[#ed3038]">with purpose.</span>
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end">
          <p className="max-w-2xl text-sm leading-8 text-white/55">
            Leadership is not just about holding a position. It is about
            bringing people together, taking responsibility and turning
            collective ideas into meaningful action.
          </p>
          <p className="text-[10px] font-bold tracking-[2px] text-white/40">
            SUSHANT YADAV / LEADERSHIP PROFILE
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto max-w-[1240px] px-6 py-12 lg:px-12">
          <p className="mb-4 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            ROLES & RESPONSIBILITIES
          </p>
          <h2 className="mb-12 text-4xl font-black tracking-tight sm:text-6xl">
            Where I <span className="text-white/35">contribute.</span>
          </h2>

          <div className="border-t border-white/15">
            {roles.map((item) => (
              <article
                key={item.number}
                className="grid gap-7 border-b border-white/10 py-10 md:grid-cols-[70px_1fr] lg:gap-12"
              >
                <span className="text-sm font-bold text-[#ed3038]">
                  {item.number}
                </span>

                <div>
                  <p className="text-[10px] font-bold tracking-[2px] text-white/40">
                    {item.organization}
                  </p>

                  <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="text-3xl font-black sm:text-4xl">
                      {item.role}
                    </h3>
                    <span className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-8 text-white/55">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.focus.map((tag) => (
                      <span
                        key={tag}
                        className="border border-white/15 px-4 py-2 text-[9px] font-bold tracking-wider text-white/60"
                      >
                        {tag.toUpperCase()}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-12">
        <div className="border border-white/10 bg-[#111] p-8 sm:p-14">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            THE APPROACH
          </p>
          <h2 className="max-w-4xl text-4xl font-black leading-tight sm:text-6xl">
            Build teams. Create opportunities. Make ideas happen.
          </h2>
          <p className="mt-7 max-w-2xl text-sm leading-8 text-white/50">
            My focus is on creating an environment where students can
            collaborate, explore technology, take initiative and grow through
            shared experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/events"
              className="bg-[#ed3038] px-6 py-4 text-[10px] font-bold tracking-wider"
            >
              EXPLORE EVENTS ↗
            </Link>
            <Link
              href="/achievements"
              className="border border-white/20 px-6 py-4 text-[10px] font-bold tracking-wider"
            >
              VIEW ACHIEVEMENTS ↗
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
