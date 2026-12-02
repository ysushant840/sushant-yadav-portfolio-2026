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

const pressItems = [
  {
    name: "Newspaper Feature 01",
    type: "NCSC & SCIENCE CONGRESS",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-01.jpeg",
    description: "Coverage related to the District-Level National Children's Science Congress.",
  },
  {
    name: "Newspaper Feature 02",
    type: "NCSC & SCIENCE CONGRESS",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-02.jpeg",
    description: "Newspaper coverage of young science projects and student selections.",
  },
  {
    name: "Newspaper Feature 03",
    type: "NCSC & SCIENCE CONGRESS",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-03.jpeg",
    description: "Published coverage related to the science congress.",
  },
  {
    name: "Newspaper Feature 04",
    type: "NCSC & SCIENCE CONGRESS",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-04.jpeg",
    description: "Additional newspaper coverage of the science congress.",
  },
  {
    name: "National Showcase Feature",
    type: "NATIONAL SHOWCASE & INNOVATION",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-05.jpeg",
    description: "Newspaper coverage connected with the National Showcase achievement.",
  },
  {
    name: "Newspaper Feature 06",
    type: "NCSC & SCIENCE CONGRESS",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-06.jpeg",
    description: "Additional coverage related to the science congress.",
  },
  {
    name: "Newspaper Feature 07",
    type: "NATIONAL PARTICIPATION",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-07.jpeg",
    description: "Newspaper coverage of student participation and achievement at a national level.",
  },
  {
    name: "Newspaper Feature 08",
    type: "SCIENCE EDUCATION & INNOVATION",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-08.jpeg",
    description: "Coverage of science learning and innovation activities.",
  },
  {
    name: "IISF Feature",
    type: "IISF — INDIA INTERNATIONAL SCIENCE FESTIVAL",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-09.jpeg",
    description: "Newspaper coverage related to selection for the India International Science Festival.",
  },
  {
    name: "Newspaper Feature 10",
    type: "SCIENCE EDUCATION & INNOVATION",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-10.jpeg",
    description: "Coverage of science education and student innovation.",
  },
  {
    name: "Newspaper Feature 11",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-11.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },
  {
    name: "Newspaper Feature 12",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-12.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },
  {
    name: "Newspaper Feature 13",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-13.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },
  {
    name: "Newspaper Feature 14",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-14.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },
  {
    name: "Newspaper Feature 15",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-15.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },
  {
    name: "Newspaper Feature 16",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-16.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },
  {
    name: "Newspaper Feature 17",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-17.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },
  {
    name: "Newspaper Feature 18",
    type: "OTHER NEWSPAPER FEATURES",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/press/newspaper-18.jpeg",
    description: "Original newspaper coverage from my academic, innovation and professional journey.",
  },


  {
    name: "Science Model Judging — Hindustan",
    type: "DISTRICT SCIENCE MODEL COMPETITION · JUDGING",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/science-club-judging/05-hindustan-newspaper-coverage.jpeg",
    description: "Newspaper coverage of the District-Level Science Model Competition.",
  },
  {
    name: "Science Model Judging — Dainik Jagran",
    type: "DISTRICT SCIENCE MODEL COMPETITION · JUDGING",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/science-club-judging/06-dainik-jagran-newspaper-coverage.jpeg",
    description: "Newspaper coverage of the District-Level Science Model Competition.",
  },
  {
    name: "Science Model Judging — Jagran E-paper",
    type: "DISTRICT SCIENCE MODEL COMPETITION · JUDGING",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/science-club-judging/07-jagran-epaper-coverage.jpeg",
    description: "Newspaper coverage of the District-Level Science Model Competition.",
  },
  {
    name: "Science Model Judging — Newspaper Event Report",
    type: "DISTRICT SCIENCE MODEL COMPETITION · JUDGING",
    date: "ORIGINAL NEWSPAPER CLIPPING",
    image: "/images/science-club-judging/08-newspaper-event-report.jpeg",
    description: "Newspaper coverage of the District-Level Science Model Competition.",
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

      <section className="mv-archive" id="press-archive">
        <div className="mv-section-heading">
          <div><p className="mv-eyebrow"><i /> THE PRESS ARCHIVE</p><h2>Stories in <em>print.</em></h2></div>
          <p className="mv-section-intro">A collection of original newspaper features documenting milestones across science, innovation, national-level participation, achievements and my journey.</p>
        </div>

        <div className="mv-feature-grid">
          {pressItems.map((item, index) => (
            <a className="mv-clipping" href={item.image} target="_blank" rel="noreferrer" key={item.image}>
              <div className="mv-paper-frame">
                <img src={item.image} alt={`${item.name} original newspaper clipping`} loading="lazy" />
                <span className="mv-view">OPEN ORIGINAL ↗</span>
              </div>
              <div className="mv-paper-info">
                <div className="mv-paper-meta"><span>{item.type}</span><span>{item.date}</span></div>
                <div className="mv-paper-title-row"><h3>{item.name}</h3><span className="mv-paper-number">{String(index + 1).padStart(2, "0")}</span></div>
                <p>{item.description}</p>
              </div>
            </a>
          ))}
        </div>
        <a
          href="https://share.google/oUJ421t8mSzE00QBA"
          target="_blank"
          rel="noreferrer"
          className="mt-10 block border border-white/15 bg-[#111] p-7 transition hover:border-[#ed3038] sm:p-9"
        >
          <img
            src="/images/press/iisf-guwahati-newspaper.jpeg"
            alt="Original newspaper clipping about BBDNIIT student being awarded at India International Science Festival 2024 in Guwahati"
            style={{ width: "100%", maxHeight: "560px", objectFit: "contain", objectPosition: "left center", display: "block", marginBottom: "28px", background: "#080808" }}
          />
          <p className="mv-eyebrow"><i /> ONLINE NEWSPAPER FEATURE</p>
          <h3 className="mt-4 max-w-4xl text-2xl font-bold leading-relaxed text-white sm:text-3xl">
            लखनऊ BBDNIIT का छात्र गुवाहाटी में पुरस्कृत
          </h3>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">
            500 में 176 आइडिया प्रेजेंटेशन के लिए चयनित किए गए — India International Science Festival 2024.
          </p>
          <span className="mt-6 inline-flex bg-[#ed3038] px-6 py-4 text-[11px] font-bold tracking-widest text-white">
            READ FULL NEWSPAPER ARTICLE ↗
          </span>
        </a>

        <p className="mv-archive-note">ORIGINAL CLIPPINGS · SELECT AN IMAGE TO VIEW IT IN FULL SIZE</p>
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
