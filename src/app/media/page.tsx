const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Achievements", href: "/achievements" },
  { label: "Leadership", href: "/leadership" },
  { label: "Media", href: "/media" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const pressItems = [
  {
    name: "Hindustan",
    type: "NEWSPAPER FEATURE",
    date: "26 NOVEMBER 2026",
    image: "/images/science-club-judging/05-hindustan-newspaper-coverage.jpeg",
    description: "Coverage of the district-level science model competition and judging programme at Vikas Bhawan, Sant Kabir Nagar.",
    featured: true,
  },
  {
    name: "Dainik Jagran",
    type: "NEWSPAPER FEATURE",
    date: "26 NOVEMBER 2026",
    image: "/images/science-club-judging/06-dainik-jagran-newspaper-coverage.jpeg",
    description: "A published report documenting the science model competition and the people contributing to science awareness.",
    featured: true,
  },
  {
    name: "Jagran ePaper",
    type: "DIGITAL NEWSPAPER",
    date: "NOVEMBER 2026",
    image: "/images/science-club-judging/07-jagran-epaper-coverage.jpeg",
    description: "Digital edition coverage of the district-level science programme.",
  },
  {
    name: "Event Report",
    type: "PRINT MEDIA",
    date: "NOVEMBER 2026",
    image: "/images/science-club-judging/08-newspaper-event-report.jpeg",
    description: "Additional newspaper coverage related to the science model competition.",
  },
];

export default function MediaPage() {
  return (
    <main className="media-v2">
      <div className="mv-topline">STORIES THAT INSPIRE <span>·</span> JOURNEYS THAT MATTER</div>
      <header className="mv-header">
        <a className="mv-brand" href="/"><b>SY<span>.</span></b><strong>SUSHANT YADAV</strong></a>
        <nav aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className={item.href === "/media" ? "active" : ""}>{item.label}</a>
          ))}
        </nav>
        <a className="mv-header-cta" href="/contact">LET&apos;S TALK ↗</a>
      </header>

      <section className="mv-hero">
        <p className="mv-eyebrow"><i /> PRESS · RECOGNITION · STORIES</p>
        <div className="mv-hero-grid">
          <h1>In the<br /><em>Spotlight.</em></h1>
          <div className="mv-hero-copy">
            <span className="mv-index">THE MEDIA ARCHIVE / 2026</span>
            <p>A growing record of stories, features and milestones published across newspapers and media platforms. Every clipping is a piece of a journey shaped by curiosity, innovation and persistence.</p>
          </div>
        </div>
        <div className="mv-stats">
          <div><strong>27<span>+</span></strong><small>MAJOR NEWSPAPER FEATURES</small></div>
          <div><strong>50<span>+</span></strong><small>TOTAL MEDIA APPEARANCES</small></div>
          <div><strong>06</strong><small>DEDICATED BOOK PAGES</small></div>
        </div>
      </section>

      <section className="mv-archive">
        <div className="mv-section-heading">
          <div><p className="mv-eyebrow"><i /> THE PRESS ARCHIVE</p><h2>Stories in <em>print.</em></h2></div>
          <p className="mv-section-intro">Selected newspaper coverage of the District-Level Science Model Competition and Science Popularization Programme held at Vikas Bhawan, Sant Kabir Nagar, on 26 November 2026.</p>
        </div>

        <div className="mv-feature-grid">
          {pressItems.map((item, index) => (
            <a className={`mv-clipping ${item.featured ? "mv-clipping-featured" : ""}`} href={item.image} target="_blank" rel="noreferrer" key={item.image}>
              <div className="mv-paper-frame">
                <img src={item.image} alt={`${item.name} original newspaper clipping`} loading="lazy" />
                <span className="mv-view">OPEN ORIGINAL ↗</span>
              </div>
              <div className="mv-paper-info">
                <div className="mv-paper-meta"><span>{item.type}</span><span>{item.date}</span></div>
                <div className="mv-paper-title-row"><h3>{item.name}</h3><span className="mv-paper-number">0{index + 1}</span></div>
                <p>{item.description}</p>
              </div>
            </a>
          ))}
        </div>
        <p className="mv-archive-note">ORIGINAL CLIPPINGS · SELECT AN IMAGE TO VIEW IT IN FULL SIZE</p>
      </section>

      <section className="mv-book">
        <div className="mv-book-visual">
          <a href="/books/sapnon-se-shikhar-tak.pdf" target="_blank" rel="noreferrer" aria-label="Read Sapnon Se Shikhar Tak book PDF">
            <img
              src="/images/books/sapnon-se-shikhar-tak-cover.png"
              alt="Original front cover of Sapnon Se Shikhar Tak"
              style={{ width: "100%", maxWidth: "360px", height: "auto", display: "block", margin: "0 auto", borderRadius: "4px", boxShadow: "0 24px 60px rgba(0,0,0,.35)" }}
            />
          </a>
        </div>
        <div className="mv-book-copy">
          <p className="mv-eyebrow"><i /> FEATURED IN A PUBLISHED BOOK</p>
          <span className="mv-book-kicker">A SIX-PAGE FEATURED CHAPTER</span>
          <h2>Sapnon Se<br /><em>Shikhar Tak.</em></h2>
          <p>My journey is featured in the published book “सपनों से शिखर तक” through a dedicated six-page chapter titled “छोटे शहर से नवाचार की उड़ान”. The chapter presents my journey, experiences and milestones.</p>
          <div className="mv-book-numbers">
            <div><strong>06</strong><span>FEATURED PAGES</span></div>
            <div><strong>01</strong><span>DEDICATED CHAPTER</span></div>
          </div>
          <small className="mv-publisher">PUBLISHED BY AAKAR PRAKASHAN</small>
          <a
            href="/books/sapnon-se-shikhar-tak.pdf"
            target="_blank"
            rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px", marginTop: "24px", padding: "15px 22px", background: "#ed3038", color: "#fff", textDecoration: "none", fontSize: "12px", fontWeight: 700, letterSpacing: "1px" }}
          >
            READ THE BOOK FEATURE ↗
          </a>
          <p style={{ marginTop: "14px", fontSize: "11px", opacity: .65 }}>Opens the original 14-page book document in a new tab.</p>
        </div>
      </section>

      <section className="mv-ending">
        <p className="mv-eyebrow"><i /> THE ARCHIVE CONTINUES</p>
        <h2>More stories.<br /><em>More to come.</em></h2>
        <p>This archive will continue to grow as more newspaper features, recognitions and published stories are added.</p>
        <a href="/contact">GET IN TOUCH ↗</a>
      </section>

      <footer className="mv-footer">
        <a className="mv-brand" href="/"><b>SY<span>.</span></b><strong>SUSHANT YADAV</strong></a>
        <span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span>
        <div><a href="https://www.linkedin.com/in/sushant-ydv2302/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/ysushant840" target="_blank" rel="noreferrer">GITHUB ↗</a></div>
        <small>© 2026 SUSHANT YADAV</small>
      </footer>
    </main>
  );
}
