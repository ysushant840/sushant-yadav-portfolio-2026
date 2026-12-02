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

const projects = [
  {
    number: "01",
    name: "IoT-Based Smart Stretcher",
    type: "Healthcare Technology · IoT",
    description:
      "An emergency patient monitoring and safe transportation prototype designed to help hospitals monitor stretcher location and occupancy in real time.",
    technologies: ["ESP8266", "GPS", "IR Sensor", "IoT", "LCD"],
    highlight: "National Showcase Winner · 2018",
    note: "Developed as part of Make Tomorrow: Innovation for Generations.",
  },
  {
    number: "02",
    name: "CareerMind AI",
    type: "Artificial Intelligence · Career Platform",
    description:
      "An AI-powered career companion that brings career guidance, resume building and analysis, interview preparation, skill-gap analysis, job matching and personalized career roadmaps into one workspace.",
    technologies: ["Next.js 15", "React", "TypeScript", "Google Gemini API", "Vercel"],
    highlight: "Creator & Developer",
    note: "Designed to help students and professionals improve resumes, develop skills and prepare for career opportunities.",
  },
  {
    number: "03",
    name: "AI Resume Analyzer",
    type: "Artificial Intelligence · Resume Analysis",
    description:
      "A Python-based application designed to analyze resumes and help users understand how their profile aligns with a target role.",
    technologies: ["Python", "Streamlit", "Sentence Transformers", "Scikit-learn", "PyPDF2", "python-docx", "Pandas", "NumPy"],
    highlight: "Creator & Developer",
    note: "A practical AI project focused on resume insights and career preparation.",
  },
  {
    number: "04",
    name: "SenseBin",
    type: "Smart Systems · IoT",
    description:
      "A smart waste-management system concept focused on using connected hardware to support more efficient waste monitoring.",
    technologies: ["IoT", "Sensors", "Embedded Systems"],
    highlight: "Innovation Project",
    note: "A prototype exploring technology-enabled waste management.",
  },
  {
    number: "05",
    name: "ArmBot Pro",
    type: "Robotics · Embedded Systems",
    description:
      "An army-inspired small combat and detection vehicle prototype developed to explore robotics, sensor integration and remote-controlled systems.",
    technologies: ["ESP8266", "ESP32", "Sensors", "Robotics"],
    highlight: "Robotics Prototype",
    note: "Focused on embedded hardware and detection-system concepts.",
  },
  {
    number: "06",
    name: "IoT Rice Scanner",
    type: "Smart Agriculture · IoT",
    description:
      "An exploratory project applying connected technology to the idea of rice inspection and scanning.",
    technologies: ["IoT", "Sensors", "Embedded Systems"],
    highlight: "Innovation Prototype",
    note: "Project details and hardware specifications will be added after verification.",
  },
  {
    number: "07",
    name: "Electronics & Robotics Prototypes",
    type: "Hands-on Engineering",
    description:
      "A collection of learning prototypes built to explore electronics, automation and sensor-based systems.",
    technologies: ["Arduino", "Sensors", "Electronics", "Robotics"],
    highlight: "Prototype Collection",
    note: "Includes Bluetooth Robo Car, Line Follower Robot, Blind Stick, Fire Alarm and other learning models.",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="bg-[#ed3038] px-5 py-3 text-center text-[10px] font-bold tracking-[0.22em] text-white">
        BUILDING · EXPERIMENTING · LEARNING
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
                item.href === "/projects" ? "text-white" : "text-[#aaa6a1]"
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
          SELECTED WORK & EXPERIMENTS
        </div>

        <h1 className="max-w-5xl text-6xl font-black leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-[104px]">
          Ideas into
          <br />
          <span className="text-[#ed3038]">real projects.</span>
        </h1>

        <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
          <p className="max-w-2xl text-lg leading-8 text-[#b7b3ae]">
            A selection of projects, prototypes and experiments across
            technology, artificial intelligence, IoT and robotics. Each one
            represents a step in learning by building.
          </p>
          <div className="border-l-2 border-[#ed3038] pl-6">
            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              MY APPROACH
            </p>
            <p className="text-xl font-semibold leading-8">
              Understand the problem.
              <br />
              Build with purpose.
              <br />
              Improve through action.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-28 lg:px-14">
        <div className="mb-8 flex items-end justify-between border-b border-white/15 pb-5">
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              PROJECT ARCHIVE
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Things I&apos;ve built.
            </h2>
          </div>
          <span className="hidden text-xs text-[#77736e] sm:block">
            06 PROJECTS & COLLECTIONS
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex min-h-[340px] flex-col justify-between border border-white/10 bg-[#101010] p-7 transition duration-300 hover:border-[#ed3038]/60 sm:p-9"
            >
              <div>
                <div className="mb-9 flex items-center justify-between">
                  <span className="text-xs font-bold tracking-[0.2em] text-[#ed3038]">
                    {project.number} / PROJECT
                  </span>
                  <span className="text-xl text-[#77736e] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#ed3038]">
                    ↗
                  </span>
                </div>
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#99958f]">
                  {project.type}
                </p>
                <h3 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">
                  {project.name}
                </h3>
                <p className="max-w-xl text-sm leading-7 text-[#aaa6a1]">
                  {project.description}
                </p>
              </div>

              <div className="mt-9 border-t border-white/10 pt-5">
                <p className="mb-3 text-[10px] font-bold tracking-widest text-[#ed3038]">
                  {project.highlight}
                </p>
                <p className="mb-5 text-xs leading-6 text-[#85817c]">
                  {project.note}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="border border-white/10 px-3 py-2 text-[10px] text-[#c5c1bb]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
                {(project.name === "CareerMind AI" || project.name === "AI Resume Analyzer") && (
                  <div className="mt-6 flex flex-wrap gap-5 text-xs font-bold tracking-wider">
                    <a
                      href={project.name === "CareerMind AI" ? "https://github.com/ysushant840/CareerMind-AI" : "https://github.com/ysushant840/ai-Resume-Analyzer"}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white transition hover:text-[#ed3038]"
                    >
                      GITHUB REPOSITORY ↗
                    </a>
                    <a
                      href={project.name === "CareerMind AI" ? "https://career-mind-ai-nu.vercel.app/" : "https://ai-resume-analyzer-5yzwufxoikmzic4ljp3tbw.streamlit.app/"}
                      target="_blank"
                      rel="noreferrer"
                      className="text-white transition hover:text-[#ed3038]"
                    >
                      LIVE DEMO ↗
                    </a>
                  </div>
                )}
                {project.name === "CareerMind AI" && (
                  <Link
                    href="/projects/careermind-ai"
                    className="mt-6 inline-flex items-center gap-3 text-xs font-bold tracking-widest text-white transition hover:text-[#ed3038]"
                  >
                    EXPLORE PROJECT DETAILS <span>↗</span>
                  </Link>
                )}
                {project.name === "IoT-Based Smart Stretcher" && (
                  <Link
                    href="/projects/iot-smart-stretcher"
                    className="mt-6 inline-flex items-center gap-3 text-xs font-bold tracking-widest text-white transition hover:text-[#ed3038]"
                  >
                    EXPLORE PROJECT DETAILS <span>↗</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center lg:px-14">
          <div>
            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              HAVE AN IDEA?
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s build something meaningful.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-8 border border-white/20 px-6 py-4 text-xs font-bold tracking-widest transition hover:border-[#ed3038] hover:bg-[#ed3038]"
          >
            GET IN TOUCH <span>↗</span>
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-7 text-center text-[10px] tracking-widest text-[#77736e]">
        © 2026 SUSHANT YADAV. BUILT WITH PURPOSE.
      </footer>
    </main>
  );
}
