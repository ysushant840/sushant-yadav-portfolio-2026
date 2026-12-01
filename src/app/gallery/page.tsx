import Link from "next/link";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Research", href: "/research" },
  { label: "Achievements", href: "/achievements" },
  { label: "Leadership", href: "/leadership" },
  { label: "Media Features", href: "/media" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const photographs = [
  {
    src: "/images/ncsc/ncsc-event-01.jpeg",
    title: "Certificate Presentation",
    category: "JUDGING & SCIENCE OUTREACH",
    description: "A moment from the 32nd National Children's Science Congress, 2026.",
    wide: true,
  },
  {
    src: "/images/ncsc/ncsc-event-02.jpeg",
    title: "Event Venue",
    category: "EVENT MOMENTS",
    description: "The district-level science congress at Sant Kabir Nagar.",
  },
  {
    src: "/images/ncsc/ncsc-event-04.jpeg",
    title: "Project Evaluation",
    category: "JUDGING & SCIENCE OUTREACH",
    description: "Engaging with student projects during the evaluation process.",
  },
  {
    src: "/images/ncsc/ncsc-event-06.jpeg",
    title: "Together at NCSC",
    category: "EVENT MOMENTS",
    description: "A group photograph from the science congress.",
  },
  {
    src: "/images/ncsc/ncsc-event-07.jpeg",
    title: "Recognition Moment",
    category: "AWARDS & RECOGNITION",
    description: "A glimpse of the event trophy and recognition.",
  },
  {
    src: "/images/science-club-judging/01-bouquet-felicitation.jpeg",
    title: "Felicitation",
    category: "JUDGING & SCIENCE OUTREACH",
    description: "A welcome and felicitation during the district science programme.",
  },
  {
    src: "/images/science-club-judging/02-judging-recognition-presentation.jpeg",
    title: "Recognition on Stage",
    category: "AWARDS & RECOGNITION",
    description: "A recognition moment at the science model competition.",
  },
  {
    src: "/images/science-club-judging/03-district-science-club-award-plaque.jpeg",
    title: "Science Club Recognition",
    category: "AWARDS & RECOGNITION",
    description: "A photograph of the District Science Club recognition plaque.",
  },
  {
    src: "/images/science-club-judging/04-science-model-competition-audience.jpeg",
    title: "Science Model Competition",
    category: "EVENT MOMENTS",
    description: "Participants and audience at the district-level science programme.",
  },
];

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="border-b border-white/10 bg-[#ed3038] px-5 py-3 text-center text-[9px] font-bold tracking-[0.24em] text-white">
        REAL MOMENTS · REAL EXPERIENCES · ORIGINAL PHOTOGRAPHS
      </div>

      <header className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-5 border-b border-white/10 px-6 py-6 lg:px-14">
        <Link href="/" className="text-xl font-black tracking-tight">
          <span className="text-[#ed3038]">SY.</span>
          <span className="ml-2 text-[10px] tracking-[0.2em]">SUSHANT YADAV</span>
        </Link>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[10px] font-semibold transition hover:text-[#ed3038] ${
                item.href === "/gallery" ? "text-white" : "text-[#99958f]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="border border-white/20 px-4 py-3 text-[10px] font-bold tracking-widest transition hover:border-[#ed3038] hover:bg-[#ed3038]"
        >
          LET&apos;S TALK ↗
        </Link>
      </header>

      <section className="mx-auto max-w-[1280px] px-6 pb-20 pt-24 lg:px-14 lg:pt-32">
        <p className="mb-8 flex items-center gap-3 text-[10px] font-bold tracking-[0.25em] text-[#aaa39c]">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          THE PERSONAL PHOTO ARCHIVE
        </p>
        <h1 className="max-w-5xl text-6xl font-black leading-[0.95] tracking-[-0.065em] sm:text-7xl lg:text-[108px]">
          Life beyond
          <br />
          <span className="text-[#ed3038]">the headlines.</span>
        </h1>
        <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 md:grid-cols-[1.2fr_0.8fr] md:gap-16">
          <p className="max-w-2xl text-base leading-8 text-[#aaa6a1] md:text-lg">
            A visual record of the people, experiences and moments behind my
            journey — from science events and project evaluations to
            recognitions and meaningful collaborations.
          </p>
          <div className="border-l-2 border-[#ed3038] pl-6">
            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              THE PRINCIPLE
            </p>
            <p className="text-lg font-semibold leading-8">
              Real photographs.
              <br />
              Genuine experiences.
              <br />
              No repeated press clippings.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 pb-28 lg:px-14">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5 border-b border-white/15 pb-6">
          <div>
            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              SELECTED PHOTOGRAPHS
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-5xl">
              Moments & experiences.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-6 text-[#88837d]">
            Photographs from documented events and experiences. Select any
            image to view the original in full size.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {photographs.map((photo, index) => (
            <a
              key={photo.src}
              href={photo.src}
              target="_blank"
              rel="noreferrer"
              className={`group block overflow-hidden border border-white/10 bg-[#111] transition duration-300 hover:-translate-y-1 hover:border-[#ed3038]/70 ${
                photo.wide ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden bg-[#171717] ${
                photo.wide ? "h-[300px] sm:h-[390px]" : "h-[280px] sm:h-[320px]"
              }`}>
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading={index < 3 ? "eager" : "lazy"}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
                />
                <span className="absolute bottom-4 right-4 bg-[#ed3038] px-3 py-2 text-[9px] font-bold tracking-widest text-white opacity-100 transition group-hover:bg-white group-hover:text-black">
                  VIEW ORIGINAL ↗
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <p className="mb-3 text-[9px] font-bold tracking-[0.16em] text-[#ed6469]">
                  {photo.category}
                </p>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-tight">
                    {photo.title}
                  </h3>
                  <span className="text-xs text-[#77736e]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#99938d]">
                  {photo.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center lg:px-14">
          <div>
            <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-[#ed3038]">
              MORE MOMENTS AHEAD
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              The journey continues.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-[#99938d]">
              More original photographs will be added as the archive grows.
            </p>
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
