import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Research & Publications", href: "/research" },
  { label: "Achievements & Awards", href: "/achievements" },
  { label: "Leadership", href: "/leadership" },
  { label: "Media Features", href: "/media" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const focusAreas = [
  {
    number: "01",
    title: "Technology & Development",
    description:
      "Exploring computer science, software development and emerging technologies to build useful digital solutions.",
  },
  {
    number: "02",
    title: "Innovation & Problem Solving",
    description:
      "Turning ideas into practical prototypes and exploring technology that addresses real-world challenges.",
  },
  {
    number: "03",
    title: "Research & Learning",
    description:
      "Learning through experimentation, research, technical projects and continuous exploration.",
  },
  {
    number: "04",
    title: "Leadership & Collaboration",
    description:
      "Bringing people together, supporting student communities and creating opportunities to learn and build together.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="announcement">
        <span className="status-dot" />
        THE PERSON BEHIND THE PROJECTS
      </div>

      <header className="site-header">
        <Link className="brand" href="/" aria-label="Sushant Yadav home">
          <span className="brand-mark">SY.</span>
          <span className="brand-name">SUSHANT YADAV</span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={item.label === "About" ? "nav-link active" : "nav-link"}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="header-cta" href="/contact">
          LET&apos;S TALK <span>↗</span>
        </Link>
      </header>

      <section className="section-wrap py-24 sm:py-32">
        <p className="mb-8 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-white/45">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          A LITTLE ABOUT ME
        </p>

        <h1 className="max-w-6xl text-6xl font-black leading-[0.95] tracking-[-0.065em] sm:text-8xl lg:text-[112px]">
          More than
          <br />
          <span className="text-[#ed3038]">a designation.</span>
        </h1>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <p className="max-w-3xl text-lg leading-9 text-white/75 sm:text-xl">
            I&apos;m <strong className="text-white">Sushant Yadav</strong>, a
            Computer Science undergraduate at Babu Banarasi Das Northern India
            Institute of Technology, Lucknow. I&apos;m interested in technology,
            innovation, research and building solutions that connect ideas
            with real-world needs.
          </p>

          <div className="border-l-2 border-[#ed3038] pl-6">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">
              MY BELIEF
            </p>
            <p className="mt-4 text-2xl font-bold leading-relaxed">
              Curiosity starts the journey. Consistent action creates impact.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="section-wrap grid gap-12 py-20 lg:grid-cols-[0.75fr_1.25fr] lg:py-28">
          <div>
            <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
              MY STORY
            </p>
            <h2 className="text-5xl font-black leading-[1.05] tracking-[-0.05em] sm:text-6xl">
              Learning.
              <br />
              <span className="text-white/35">Building.</span>
              <br />
              Growing.
            </h2>
          </div>

          <div className="space-y-7 text-sm leading-8 text-white/60 sm:text-base">
            <p>
              My journey has been shaped by curiosity and a desire to understand
              how technology can solve practical problems. From exploring
              technical ideas to developing prototypes, I have continued to
              learn by experimenting, building and improving.
            </p>
            <p>
              As a Computer Science student, I am expanding my understanding
              of software, programming and emerging technologies while
              exploring the connection between engineering, research and
              innovation.
            </p>
            <p>
              Beyond academics, I enjoy working with people, coordinating
              initiatives and contributing to student communities. Serving as
              Chairperson of the IEEE Student Branch at BBDNIIT has given me
              opportunities to support collaboration, student engagement and
              technical activities.
            </p>
            <p>
              I see every project, event and learning experience as another
              opportunity to grow. My journey is still in progress, and I am
              focused on creating work that is useful, meaningful and
              responsible.
            </p>
          </div>
        </div>
      </section>

      <section className="section-wrap py-20 sm:py-28">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
              WHAT DRIVES ME
            </p>
            <h2 className="text-5xl font-black tracking-[-0.05em] sm:text-7xl">
              Areas of <span className="text-white/35">focus.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-white/50">
            Different interests, one direction: learning continuously and
            turning knowledge into meaningful work.
          </p>
        </div>

        <div className="grid border-l border-t border-white/10 sm:grid-cols-2">
          {focusAreas.map((item) => (
            <article
              key={item.number}
              className="group border-b border-r border-white/10 p-7 transition-colors hover:bg-white/[0.03] sm:p-10"
            >
              <span className="text-xs font-bold text-[#ed3038]">
                {item.number}
              </span>
              <h3 className="mt-10 text-2xl font-black tracking-tight sm:text-3xl">
                {item.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                {item.description}
              </p>
              <div className="mt-8 h-[2px] w-10 bg-[#ed3038] transition-all group-hover:w-20" />
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="section-wrap flex flex-col justify-between gap-10 py-16 md:flex-row md:items-center">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
              THE JOURNEY CONTINUES
            </p>
            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-6xl">
              There&apos;s more to
              <span className="text-white/35"> build.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="button button-primary">
              EXPLORE MY WORK <span>↗</span>
            </Link>
            <Link href="/contact" className="button button-secondary">
              GET IN TOUCH <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="section-wrap flex flex-col justify-between gap-4 py-8 text-[10px] font-bold tracking-[1.5px] text-white/35 sm:flex-row">
        <span>© 2026 SUSHANT YADAV</span>
        <Link href="/" className="transition-colors hover:text-white">
          BACK TO HOME ↑
        </Link>
      </footer>
    </main>
  );
}
