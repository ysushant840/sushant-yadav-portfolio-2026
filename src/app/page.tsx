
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

const highlights = [
  {
    number: "01",
    title: "Innovation",
    detail: "Turning ideas into practical, real-world solutions.",
  },
  {
    number: "02",
    title: "Research",
    detail: "Exploring technology through experimentation and research.",
  },
  {
    number: "03",
    title: "Leadership",
    detail: "Building communities through collaboration and shared learning.",
  },
];

const projects = [
  {
    number: "01",
    type: "IoT · Healthcare",
    title: "Smart Stretcher",
    description:
      "An IoT-based emergency patient monitoring concept with real-time location and occupancy tracking.",
  },
  {
    number: "02",
    type: "AI · Python",
    title: "AI Resume Analyzer",
    description:
      "A resume analysis application using semantic similarity and skill-based insights.",
  },
  {
    number: "03",
    type: "Web · Community",
    title: "IEEE Ideation Website",
    description:
      "A web experience developed to support an innovation and ideation event.",
  },
];

const credentials = [
  { number: "01", title: "IEEE", detail: "Student Branch Chairperson" },
  { number: "02", title: "ICACT 2026", detail: "Research Publication" },
  { number: "03", title: "50+", detail: "Newspaper Appearances" },
  { number: "04", title: "2018", detail: "National Showcase Winner" },
];

export default function Home() {
  return (
    <main>
      {/* Announcement */}
      <div className="announcement">
        <span className="status-dot" />
        OPEN TO IDEAS, COLLABORATIONS &amp; OPPORTUNITIES
      </div>

      {/* Navigation */}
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
              className={
                item.label === "Home" ? "nav-link active" : "nav-link"
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link className="header-cta" href="/contact">
          LET&apos;S TALK <span>↗</span>
        </Link>
      </header>

      {/* Hero */}
      <section className="hero section-wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            COMPUTER SCIENCE · INNOVATION · RESEARCH
          </p>

          <h1>
            Ideas into
            <br />
            <span className="outline-word">IMPACT.</span>
          </h1>

          <p className="hero-intro">
            I&apos;m <strong>Sushant Yadav</strong> — a Computer Science
            undergraduate, technology enthusiast and innovation-driven
            builder exploring the intersection of software, research,
            entrepreneurship and real-world problem solving.
          </p>

          <div className="hero-actions">
            <Link href="/projects" className="button button-primary">
              EXPLORE MY WORK <span>↗</span>
            </Link>

            <Link href="/about" className="button button-secondary">
              MORE ABOUT ME <span>＋</span>
            </Link>
          
          <a
            href="/resume/Sushant_yadav_RESUME.pdf"
            download="Sushant_Yadav_Resume.pdf"
            className="button button-secondary"
          >
            DOWNLOAD RESUME <span>↓</span>
          </a>
</div>

          <div className="hero-meta">
            <span>BASED IN INDIA</span>
            <span className="meta-divider" />
            <span>B.TECH · COMPUTER SCIENCE</span>
          </div>
        </div>

        {/* Personal photo-led hero artwork */}
        <div className="hero-photo-stage hero-auto-slider" aria-label="Photo slideshow of Sushant Yadav">
          <div className="hero-slider-track">
            <div className="hero-slide">
              <img src="/images/home-page/home-portrait.jpeg" alt="Sushant Yadav — professional portrait" />
              <div className="hero-slide-caption">
                <span>THE PERSON BEHIND THE WORK</span>
                <strong>SUSHANT YADAV</strong>
              </div>
              <span className="hero-slide-tag">01 / 03 · INTRODUCTION</span>
            </div>
            <div className="hero-slide">
              <img src="/images/home-page/home-leadership.jpeg" alt="Sushant Yadav speaking at a leadership event" />
              <div className="hero-slide-caption">
                <span>LEADERSHIP · PUBLIC SPEAKING</span>
                <strong>LEAD WITH PURPOSE.</strong>
              </div>
              <span className="hero-slide-tag">02 / 03 · LEADERSHIP</span>
            </div>
            <div className="hero-slide">
              <img src="/images/home-page/home-event.jpeg" alt="Sushant Yadav at an event" />
              <div className="hero-slide-caption">
                <span>EVENTS · COMMUNITY · INNOVATION</span>
                <strong>TURN IDEAS INTO ACTION.</strong>
              </div>
              <span className="hero-slide-tag">03 / 03 · IMPACT</span>
            </div>
          </div>
          <div className="hero-slider-bottom">
            <span>A FEW MOMENTS FROM MY JOURNEY</span>
            <div className="hero-slider-progress"><i /></div>
            <span>AUTO SLIDESHOW&nbsp; ↗</span>
          </div>
        </div>

        <div className="hero-scroll">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
        </div>
      </section>

      {/* Identity strip */}
      <section className="intro-strip">
        <div className="section-wrap intro-strip-inner">
          <p>
            NOT JUST ABOUT WHAT I BUILD.
            <br />
            <span>IT&apos;S ABOUT WHY IT MATTERS.</span>
          </p>

          <Link href="/about" className="text-link">
            DISCOVER MY STORY <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Credentials */}
      <section className="section-wrap focus-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              A JOURNEY OF IDEAS &amp; IMPACT
            </p>
            <h2>
              Beyond the
              <br />
              <span className="muted-heading">ordinary.</span>
            </h2>
          </div>

          <p className="section-description">
            A journey shaped by innovation, technology, research,
            recognition and the people I work with.
          </p>
        </div>

        <div className="highlight-grid">
          {credentials.map((item) => (
            <article className="highlight-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="section-wrap" style={{ paddingBottom: "110px" }}>
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              THE WAY I THINK
            </p>
            <h2>
              Curiosity.
              <br />
              <span className="muted-heading">Purpose. Progress.</span>
            </h2>
          </div>

          <p className="section-description">
            I enjoy exploring challenging problems, learning emerging
            technologies and turning concepts into meaningful experiences.
          </p>
        </div>

        <div className="highlight-grid">
          {highlights.map((item) => (
            <article className="highlight-card" key={item.number}>
              <span className="card-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="projects-section">
        <div className="section-wrap">
          <div className="section-heading project-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" />
                SELECTED WORK
              </p>
              <h2>
                Ideas made
                <br />
                <span className="muted-heading">tangible.</span>
              </h2>
            </div>

            <Link href="/projects" className="button button-secondary">
              VIEW ALL PROJECTS <span>↗</span>
            </Link>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <Link
                className="project-row"
                href="/projects"
                key={project.number}
              >
                <span className="project-number">{project.number}</span>

                <div className="project-main">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <span className="project-arrow">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Research preview */}
      <section className="research-section section-wrap">
        <div className="research-card">
          <div className="research-top">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              RESEARCH &amp; PUBLICATIONS
            </p>
            <span className="research-tag">ICACT 2026</span>
          </div>

          <div className="research-content">
            <div>
              <h2>
                Research with
                <br />
                <span>real-world purpose.</span>
              </h2>

              <p>
                Real-Time Stretcher Location and Occupancy Monitoring
                System for Hospital Emergency Response — research exploring
                IoT-based monitoring for healthcare emergency response.
              </p>
            </div>

            <Link href="/research" className="button button-primary">
              EXPLORE RESEARCH <span>↗</span>
            </Link>
          </div>

          <div className="research-footer">
            <span>REAL-TIME MONITORING</span>
            <span>HEALTHCARE TECHNOLOGY</span>
            <span>INTERNET OF THINGS</span>
          </div>
        </div>
      </section>

      {/* Achievements and media */}
      <section className="section-wrap focus-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              RECOGNITION &amp; STORY
            </p>
            <h2>
              Work that
              <br />
              <span className="muted-heading">gets noticed.</span>
            </h2>
          </div>

          <p className="section-description">
            From innovation recognitions to media coverage, every milestone
            represents a chapter in the journey.
          </p>
        </div>

        <div className="highlight-grid">
          <Link href="/achievements" className="highlight-card">
            <span className="card-number">01 / RECOGNITION</span>
            <div>
              <h3>Awards &amp; Achievements</h3>
              <p>National recognition, innovation competitions and milestones.</p>
            </div>
            <span className="card-arrow">↗</span>
          </Link>

          <Link href="/media" className="highlight-card">
            <span className="card-number">02 / IN THE NEWS</span>
            <div>
              <h3>Media Features</h3>
              <p>Newspaper features, published stories and media highlights.</p>
            </div>
            <span className="card-arrow">↗</span>
          </Link>

          <Link href="/media" className="highlight-card">
            <span className="card-number">03 / MY STORY</span>
            <div>
              <h3>Sapnon Se Shikhar Tak</h3>
              <p>A published chapter sharing my journey and experiences.</p>
            </div>
            <span className="card-arrow">↗</span>
          </Link>
        </div>

        <div style={{ marginTop: "30px" }}>
          <Link href="/media" className="text-link">
            EXPLORE MEDIA FEATURES <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Leadership preview */}
      <section className="section-wrap leadership-section">
        <div className="leadership-copy">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            BEYOND THE BUILD
          </p>

          <h2>
            Leading with
            <br />
            <span className="muted-heading">people &amp; purpose.</span>
          </h2>

          <p>
            Collaboration, community and shared learning are an important
            part of my journey. Through student leadership and technology
            communities, I enjoy helping people connect, contribute and grow.
          </p>

          <Link href="/leadership" className="text-link">
            EXPLORE LEADERSHIP <span>↗</span>
          </Link>
        </div>

        <div className="leadership-visual">
          <span className="leadership-symbol">✳</span>
          <span className="leadership-caption">
            COMMUNITY / COLLABORATION / IMPACT
          </span>
          <span className="leadership-big">
            TOGETHER
            <br />
            WE BUILD.
          </span>
        </div>
      </section>

      {/* Gallery preview */}
      <section className="projects-section">
        <div className="section-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" />
                MOMENTS &amp; MILESTONES
              </p>
              <h2>
                The journey,
                <br />
                <span className="muted-heading">in frames.</span>
              </h2>
            </div>

            <Link href="/gallery" className="button button-secondary">
              EXPLORE GALLERY <span>↗</span>
            </Link>
          </div>

          <div className="research-card">
            <p className="eyebrow">A VISUAL ARCHIVE</p>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 58px)" }}>
              Projects. People. Experiences.
            </h2>
            <p className="section-description">
              A curated collection of original photographs, events,
              recognitions, prototypes and important moments.
            </p>
            <div style={{ marginTop: "28px" }}>
              <Link href="/gallery" className="text-link">
                VIEW THE GALLERY <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="closing-section">
        <div className="section-wrap closing-inner">
          <p className="eyebrow">
            <span className="eyebrow-line" />
            HAVE A PROJECT IN MIND?
          </p>

          <h2>
            Let&apos;s make
            <br />
            <span>something matter.</span>
          </h2>

          <Link href="/contact" className="button button-primary">
            START A CONVERSATION <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark">SY.</span>
            <span className="brand-name">SUSHANT YADAV</span>
          </Link>

          <p>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</p>

          <div className="footer-links">
            <a
              href="https://www.linkedin.com/in/sushant-ydv2302/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>
            <a
              href="https://github.com/ysushant840"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>
          </div>

          <span className="copyright">© 2026 SUSHANT YADAV</span>
        </div>
      </footer>
    </main>
  );
}
