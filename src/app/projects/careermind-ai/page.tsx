import Link from "next/link";

const capabilities = [
  {
    number: "01",
    title: "Career Guidance",
    description:
      "A career companion designed to help students and professionals explore career opportunities and make informed decisions.",
  },
  {
    number: "02",
    title: "Resume Building & Analysis",
    description:
      "Tools for creating and reviewing resumes as part of a more structured career preparation workflow.",
  },
  {
    number: "03",
    title: "Interview Preparation",
    description:
      "A dedicated space to prepare for interviews and build confidence for career opportunities.",
  },
  {
    number: "04",
    title: "Skill-Gap Analysis",
    description:
      "Helps users identify skills relevant to their career direction and areas they may need to develop.",
  },
  {
    number: "05",
    title: "Job Matching",
    description:
      "Designed to connect users with job opportunities aligned with their interests and career goals.",
  },
  {
    number: "06",
    title: "Personalized Career Roadmaps",
    description:
      "Brings career planning resources together in one workspace to support a more focused learning journey.",
  },
];

const technologies = [
  "Next.js 15",
  "React",
  "TypeScript",
  "Google Gemini API",
  "Vercel",
];

export default function CareerMindAIPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <Link href="/" className="text-sm font-bold tracking-[0.2em]">
            SY<span className="text-[#ed3038]">.</span>
          </Link>
          <nav className="flex items-center gap-6 text-xs font-semibold tracking-wider text-[#99958f]">
            <Link href="/projects" className="transition hover:text-white">
              ALL PROJECTS
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              CONTACT
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-20 pt-16 md:pb-28 md:pt-24">
        <Link
          href="/projects"
          className="text-xs font-semibold tracking-widest text-[#99958f] transition hover:text-[#ed3038]"
        >
          ← BACK TO PROJECTS
        </Link>

        <div className="mt-16 max-w-5xl">
          <p className="text-xs font-bold tracking-[0.3em] text-[#ed3038]">
            ARTIFICIAL INTELLIGENCE · CAREER PLATFORM
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[0.98] tracking-tight md:text-8xl">
            CareerMind <span className="text-[#ed3038]">AI.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-relaxed text-[#aaa6a0] md:text-xl">
            An AI-powered career companion that brings career guidance, resume
            building and analysis, interview preparation, skill-gap analysis,
            job matching and personalized career roadmaps into one workspace.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://github.com/ysushant840/CareerMind-AI"
              target="_blank"
              rel="noreferrer"
              className="border border-white/20 px-6 py-4 text-xs font-bold tracking-widest transition hover:border-[#ed3038] hover:text-[#ed3038]"
            >
              VIEW GITHUB REPOSITORY ↗
            </a>
            <a
              href="https://career-mind-ai-nu.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="bg-[#ed3038] px-6 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-black"
            >
              OPEN LIVE DEMO ↗
            </a>
          </div>
        </div>

        <div className="mt-20 grid gap-5 border-y border-white/10 py-8 md:grid-cols-3">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#77736e]">
              PROJECT ROLE
            </p>
            <p className="mt-3 text-sm font-semibold">Creator & Developer</p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#77736e]">
              PROJECT CATEGORY
            </p>
            <p className="mt-3 text-sm font-semibold">
              Artificial Intelligence
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] text-[#77736e]">
              DEPLOYMENT PLATFORM
            </p>
            <p className="mt-3 text-sm font-semibold">Vercel</p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <p className="text-xs font-bold tracking-[0.25em] text-[#ed3038]">
            PROJECT OVERVIEW
          </p>
          <h2 className="mt-5 max-w-3xl text-3xl font-bold leading-tight md:text-5xl">
            Bringing career preparation into one workspace.
          </h2>
          <p className="mt-7 max-w-3xl text-base leading-8 text-[#aaa6a0]">
            CareerMind AI is designed to bring multiple aspects of career
            development together. Instead of approaching career preparation
            as disconnected activities, the platform brings guidance, resume
            support, interview preparation, skill development and job matching
            into one unified experience.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <p className="text-xs font-bold tracking-[0.25em] text-[#ed3038]">
          KEY CAPABILITIES
        </p>
        <h2 className="mt-5 text-3xl font-bold md:text-5xl">
          What it brings together.
        </h2>

        <div className="mt-12 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <article key={item.number} className="bg-[#090909] p-7 md:p-9">
              <p className="text-xs font-bold tracking-widest text-[#ed3038]">
                {item.number}
              </p>
              <h3 className="mt-8 text-xl font-bold">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#99958f]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0d0d0d]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:py-24">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#ed3038]">
              TECHNOLOGY STACK
            </p>
            <h2 className="mt-5 text-3xl font-bold md:text-5xl">
              Built with modern technologies.
            </h2>
          </div>
          <div className="flex flex-wrap content-start gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="border border-white/15 px-5 py-4 text-sm text-[#d2cec8]"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.25em] text-[#ed3038]">
              EXPLORE THE PROJECT
            </p>
            <h2 className="mt-5 max-w-2xl text-3xl font-bold md:text-5xl">
              Explore the code and project experience.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href="https://github.com/ysushant840/CareerMind-AI"
              target="_blank"
              rel="noreferrer"
              className="border border-white/20 px-6 py-4 text-xs font-bold tracking-widest transition hover:border-[#ed3038] hover:text-[#ed3038]"
            >
              GITHUB ↗
            </a>
            <a
              href="https://career-mind-ai-nu.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="bg-[#ed3038] px-6 py-4 text-xs font-bold tracking-widest text-white transition hover:bg-white hover:text-black"
            >
              LIVE DEMO ↗
            </a>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8">
          <Link
            href="/projects"
            className="text-xs font-bold tracking-widest text-[#99958f] transition hover:text-white"
          >
            ← EXPLORE MORE PROJECTS
          </Link>
        </div>
      </section>
    </main>
  );
}
