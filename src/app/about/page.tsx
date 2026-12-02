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

const journey = [
  {
    year: "2018",
    label: "THE BEGINNING",
    title: "Curiosity turned into innovation",
    description:
      "My journey in innovation began in 2018. I started exploring ideas, experimenting with possibilities and discovering how creativity and technology could be used to address practical challenges. This early experience shaped the way I approach learning and problem-solving.",
  },
  {
    year: "2018 →",
    label: "EARLY RECOGNITION",
    title: "A national showcase milestone",
    description:
      "An important early milestone was being recognised as a National Showcase Winner at Make Tomorrow: Innovation for Generations. It strengthened my interest in taking ideas beyond concepts and presenting solutions on larger platforms.",
  },
  {
    year: "2023 — 2026",
    label: "ENGINEERING & BUILDING",
    title: "From ideas to working projects",
    description:
      "As I progressed in Computer Science Engineering, I continued exploring technology through projects, prototypes and collaborative initiatives. My work has included an IoT-based Smart Stretcher, SenseBin and ArmBot Pro, each reflecting my interest in practical problem-solving.",
  },
  {
    year: "2026",
    label: "RESEARCH & LEADERSHIP",
    title: "Contributing beyond the classroom",
    description:
      "My journey expanded into research and student leadership. I served as Chairperson of the IEEE Student Branch at BBDNIIT and contributed to technical activities and student engagement. My research on real-time stretcher location and occupancy monitoring was published through IEEE at ICACT 2026.",
  },
  {
    year: "TODAY",
    label: "WHAT COMES NEXT",
    title: "Learning, building and creating impact",
    description:
      "I am continuing my engineering education while developing my interests in software, AI, emerging technologies, research and entrepreneurship. I want to keep building useful solutions, learning from people and contributing to work that makes a difference.",
  },
];

const focusAreas = [
  {
    number: "01",
    title: "Software & Technology",
    description:
      "Exploring computer science, programming and software development to create useful, reliable digital solutions.",
  },
  {
    number: "02",
    title: "Innovation & Prototyping",
    description:
      "Turning ideas into practical concepts and prototypes, with a focus on real-world needs and problem-solving.",
  },
  {
    number: "03",
    title: "Research & Exploration",
    description:
      "Learning through experimentation, technical research, documentation and continuous exploration of emerging technologies.",
  },
  {
    number: "04",
    title: "Leadership & Community",
    description:
      "Bringing people together, coordinating initiatives and creating opportunities for students to learn, collaborate and build.",
  },
  {
    number: "05",
    title: "AI & Emerging Technologies",
    description:
      "Developing my understanding of AI and new technologies, and exploring how they can support meaningful applications.",
  },
  {
    number: "06",
    title: "Entrepreneurship",
    description:
      "Understanding how ideas, technology, teamwork and consistent execution can grow into useful products and initiatives.",
  },
];

const education = [
  {
    level: "CLASS 10",
    qualification: "Secondary Education",
    institution:
      "Hiralal Ramniwas Inter College (HRIC)",
    location: "Khalilabad, Sant Kabir Nagar, Uttar Pradesh",
    board: "Uttar Pradesh Board",
    result: "74.86%",
    year: "Passing year not listed",
  },
  {
    level: "CLASS 12",
    qualification: "Senior Secondary Education",
    institution:
      "Hiralal Ramniwas Inter College (HRIC)",
    location: "Khalilabad, Sant Kabir Nagar, Uttar Pradesh",
    board: "Uttar Pradesh Board",
    result: "75.98%",
    year: "2022",
  },
  {
    level: "UNDERGRADUATE",
    qualification: "Bachelor of Technology — Computer Science & Engineering",
    institution:
      "Babu Banarasi Das Northern India Institute of Technology (BBDNIIT)",
    location: "Lucknow, Uttar Pradesh",
    board: "Dr. A.P.J. Abdul Kalam Technical University (AKTU)",
    result: "Currently pursuing",
    year: "2023 — 2027",
  },
];

const highlights = [
  {
    number: "01",
    title: "National Showcase Winner",
    detail:
      "Recognised at Make Tomorrow: Innovation for Generations (2018).",
    href: "/achievements",
  },
  {
    number: "02",
    title: "IEEE Research Publication",
    detail:
      "Research paper published through IEEE at ICACT 2026.",
    href: "/research",
  },
  {
    number: "03",
    title: "IEEE Student Branch Chairperson",
    detail:
      "Student leadership, technical initiatives and community engagement at BBDNIIT.",
    href: "/leadership",
  },
  {
    number: "04",
    title: "Innovation & Project Building",
    detail:
      "Hands-on work across IoT, software concepts and practical prototypes.",
    href: "/projects",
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

      {/* Introduction */}
      <section className="section-wrap pb-20 pt-24 sm:pb-28 sm:pt-32">
        <p className="mb-8 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-white/45">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          THE STORY SO FAR · SINCE 2018
        </p>

        <h1 className="max-w-6xl text-6xl font-black leading-[0.91] tracking-[-0.065em] sm:text-8xl lg:text-[112px]">
          More than
          <br />
          <span className="text-[#ed3038]">a designation.</span>
        </h1>

        <div className="mt-14 grid gap-10 border-t border-white/15 pt-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div className="max-w-3xl space-y-5 text-lg leading-8 text-white/70 sm:text-xl sm:leading-9">
            <p>
              I&apos;m <strong className="text-white">Sushant Yadav</strong> — a
              Computer Science Engineering undergraduate, innovation enthusiast
              and technology-driven builder.
            </p>
            <p>
              My journey in innovation began in <strong className="text-white">2018</strong>.
              What started with curiosity and a desire to explore ideas gradually
              grew into a journey of building projects, participating in innovation
              initiatives, exploring research and taking on leadership
              responsibilities.
            </p>
            <p>
              Today, I am interested in the intersection of software, AI,
              engineering, research and entrepreneurship — with a focus on
              learning continuously and creating solutions connected to
              real-world needs.
            </p>
          </div>

          <div className="self-start border-l-2 border-[#ed3038] py-2 pl-6 sm:pl-8">
            <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">
              MY BELIEF
            </p>
            <p className="mt-4 text-2xl font-bold leading-relaxed sm:text-3xl">
              Curiosity starts the journey.
              <span className="text-white/45"> Consistent action creates impact.</span>
            </p>
            <p className="mt-6 text-xs font-bold tracking-[2px] text-white/35">
              LEARN · BUILD · CONTRIBUTE
            </p>
          </div>
        </div>
      </section>

      {/* Journey timeline */}
      <section className="border-y border-white/10 bg-[#111]">
        <div className="section-wrap py-20 sm:py-28">
          <div className="mb-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
                2018 — PRESENT
              </p>
              <h2 className="text-5xl font-black leading-[1.02] tracking-[-0.05em] sm:text-7xl">
                A journey of
                <br />
                <span className="text-white/35">building.</span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-8 text-white/55 sm:text-base">
              Every stage has added something to the journey — new questions,
              new skills, new responsibilities and new opportunities to turn
              ideas into action.
            </p>
          </div>

          <div className="relative ml-2 border-l border-white/15 sm:ml-4">
            {journey.map((item, index) => (
              <article
                key={item.year + item.label}
                className="relative grid gap-4 pb-14 pl-8 last:pb-0 sm:gap-10 sm:pl-12 lg:grid-cols-[180px_1fr]"
              >
                <span className="absolute -left-[6px] top-1 h-3 w-3 rounded-full border-2 border-[#ed3038] bg-[#111]" />
                <div>
                  <p className="text-xl font-black tracking-tight text-[#ed3038]">
                    {item.year}
                  </p>
                  <p className="mt-2 text-[9px] font-bold tracking-[2px] text-white/35">
                    {item.label}
                  </p>
                </div>
                <div className="max-w-3xl">
                  <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-8 text-white/55 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership and work */}
      <section className="border-y border-white/10 bg-[#111]">
        <div className="section-wrap py-20 sm:py-28">
          <div className="mb-14">
            <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
              BEYOND THE CLASSROOM
            </p>
            <h2 className="text-5xl font-black tracking-[-0.05em] sm:text-7xl">
              Work that
              <span className="text-white/35"> shapes me.</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <article className="border border-white/10 p-7 sm:p-9">
              <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">
                LEADERSHIP
              </p>
              <h3 className="mt-5 text-2xl font-black sm:text-3xl">
                Building communities through technology
              </h3>
              <p className="mt-4 text-sm leading-8 text-white/55">
                As Chairperson of the IEEE Student Branch at BBDNIIT, I have
                contributed to student engagement, technical initiatives,
                event coordination and opportunities for students to connect,
                collaborate and learn.
              </p>
              <Link
                href="/leadership"
                className="mt-7 inline-flex text-[10px] font-bold tracking-[1.5px] text-white transition-colors hover:text-[#ed3038]"
              >
                EXPLORE LEADERSHIP <span className="ml-3">↗</span>
              </Link>
            </article>

            <article className="border border-white/10 p-7 sm:p-9">
              <p className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">
                RESEARCH
              </p>
              <h3 className="mt-5 text-2xl font-black sm:text-3xl">
                Exploring ideas through research
              </h3>
              <p className="mt-4 text-sm leading-8 text-white/55">
                My paper, “Real-Time Stretcher Location and Occupancy Monitoring
                System for Hospital Emergency Response”, was published through
                IEEE at ICACT 2026. This work reflects my interest in applying
                technology to practical challenges.
              </p>
              <Link
                href="/research"
                className="mt-7 inline-flex text-[10px] font-bold tracking-[1.5px] text-white transition-colors hover:text-[#ed3038]"
              >
                EXPLORE RESEARCH <span className="ml-3">↗</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Selected highlights */}
      <section className="section-wrap py-20 sm:py-28">
        <div className="mb-14">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            MILESTONES & CONTRIBUTIONS
          </p>
          <h2 className="text-5xl font-black tracking-[-0.05em] sm:text-7xl">
            A few defining
            <span className="text-white/35"> moments.</span>
          </h2>
        </div>

        <div className="grid border-l border-t border-white/10 sm:grid-cols-2">
          {highlights.map((item) => (
            <Link
              key={item.number}
              href={item.href}
              className="group border-b border-r border-white/10 p-7 transition-colors hover:bg-white/[0.035] sm:p-9"
            >
              <span className="text-xs font-bold text-[#ed3038]">
                {item.number}
              </span>
              <h3 className="mt-8 text-2xl font-black tracking-tight">
                {item.title}
              </h3>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/50">
                {item.detail}
              </p>
              <div className="mt-8 flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-[1.8px] text-white/35">
                  EXPLORE MORE
                </span>
                <span className="text-xl text-[#ed3038] transition-transform group-hover:translate-x-2">
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Focus areas */}
      <section className="border-y border-white/10 bg-[#111]">
        <div className="section-wrap py-20 sm:py-28">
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

          <div className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((item) => (
              <article
                key={item.number}
                className="group border-b border-r border-white/10 p-7 transition-colors hover:bg-white/[0.03] sm:p-8"
              >
                <span className="text-xs font-bold text-[#ed3038]">
                  {item.number}
                </span>
                <h3 className="mt-8 text-xl font-black tracking-tight sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/50">
                  {item.description}
                </p>
                <div className="mt-8 h-[2px] w-10 bg-[#ed3038] transition-all group-hover:w-20" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="border-b border-white/10">
        <div className="section-wrap flex flex-col justify-between gap-10 py-20 md:flex-row md:items-center sm:py-24">
          <div>
            <p className="mb-4 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
              THE JOURNEY CONTINUES
            </p>
            <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-[-0.04em] sm:text-6xl">
              There&apos;s more to
              <span className="text-white/35"> build.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/45">
              I&apos;m always interested in meaningful ideas, collaborative
              projects and opportunities to learn and create.
            </p>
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
