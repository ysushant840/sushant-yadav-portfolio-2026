import Link from "next/link";
import ContactForm from "./ContactForm";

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

const socialPlatforms = [
  {
    name: "Instagram",
    handle: "@sushant10x_",
    detail: "Personal updates, experiences & moments",
    url: "https://www.instagram.com/sushant10x_?hvrq=ajJkZTRlZzF5dWJz",
  },
  {
    name: "Facebook",
    handle: "Sushant Yadav",
    detail: "Connect and stay in touch",
    url: "https://www.facebook.com/share/1EwHjvXxYi/",
  },
  {
    name: "LinkedIn",
    handle: "sushant-ydv2302",
    detail: "Professional networking & collaborations",
    url: "https://www.linkedin.com/in/sushant-ydv2302/",
  },
];

const developerPlatforms = [
  {
    name: "GitHub",
    handle: "ysushant840",
    detail: "Projects, source code & development",
    url: "https://github.com/ysushant840",
  },
  {
    name: "LeetCode",
    handle: "ysushant840",
    detail: "Problem solving, algorithms & DSA practice",
    url: "https://leetcode.com/u/ysushant840/",
  },
];
const emails = [
  {
    label: "PERSONAL EMAIL",
    address: "sushantmasthai@gmail.com",
    detail: "For professional enquiries, opportunities & collaborations",
  },
  {
    label: "COLLEGE EMAIL",
    address: "2400560100221@bbdniit.ac.in",
    detail: "Academic and institutional communication",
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

        <nav className="flex flex-wrap gap-x-5 gap-y-3 text-[10px] font-semibold text-white/55">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={
                item.href === "/contact"
                  ? "text-[#ed3038]"
                  : "transition-colors hover:text-white"
              }
            >
              {item.label}
            </Link>
          ))}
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
          I would be happy to connect. Find me across my professional
          and social platforms or reach me directly by email.
        </p>

        <div className="mt-12 flex flex-wrap gap-3">
          <a
            href="mailto:sushantmasthai@gmail.com"
            className="bg-[#ed3038] px-7 py-4 text-[10px] font-bold tracking-[1.5px] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
          >
            SEND AN EMAIL ↗
          </a>
          <a
            href="https://www.linkedin.com/in/sushant-ydv2302/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-white/20 px-7 py-4 text-[10px] font-bold tracking-[1.5px] transition-all duration-300 hover:-translate-y-1 hover:border-[#ed3038] hover:text-[#ed3038]"
          >
            CONNECT ON LINKEDIN ↗
          </a>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto max-w-[1240px] px-6 py-20 lg:px-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">01 / SOCIAL MEDIA</p>
          <h2 className="mb-10 text-4xl font-black sm:text-6xl">Social <span className="text-white/35">connections.</span></h2>
          <div className="grid gap-3 md:grid-cols-3">
            {socialPlatforms.map((platform, index) => (
              <a key={platform.name} href={platform.url} target="_blank" rel="noopener noreferrer"
                className="group border border-white/10 bg-[#090909] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#ed3038]/70 hover:shadow-[0_16px_45px_rgba(237,48,56,0.09)]">
                <div className="flex justify-between text-[9px] font-bold tracking-[2px] text-[#ed3038]">
                  <span>SOCIAL PROFILE</span><span>0{index + 1} ↗</span>
                </div>
                <h3 className="mt-10 text-3xl font-black transition-colors group-hover:text-[#ed3038]">{platform.name}</h3>
                <p className="mt-2 text-xs text-white/65">{platform.handle}</p>
                <p className="mt-4 text-xs leading-6 text-white/40">{platform.detail}</p>
                <p className="mt-7 border-t border-white/10 pt-4 text-[9px] font-bold tracking-wider text-white/50">VISIT PROFILE ↗</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-12">
        <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">02 / DEVELOPER & CODING</p>
        <h2 className="mb-10 text-4xl font-black sm:text-6xl">Build. <span className="text-white/35">Solve. Create.</span></h2>
        <div className="grid gap-4 md:grid-cols-2">
          {developerPlatforms.map((platform, index) => (
            <a key={platform.name} href={platform.url} target="_blank" rel="noopener noreferrer"
              className="group border border-white/10 bg-[#111] p-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#ed3038]/70 hover:shadow-[0_16px_45px_rgba(237,48,56,0.09)] sm:p-10">
              <div className="flex justify-between text-[9px] font-bold tracking-[2px] text-[#ed3038]">
                <span>DEVELOPER PROFILE</span><span>0{index + 1} ↗</span>
              </div>
              <h3 className="mt-10 text-4xl font-black transition-colors group-hover:text-[#ed3038]">{platform.name}</h3>
              <p className="mt-2 text-xs text-white/65">{platform.handle}</p>
              <p className="mt-4 text-xs leading-6 text-white/40">{platform.detail}</p>
              <p className="mt-8 border-t border-white/10 pt-4 text-[9px] font-bold tracking-wider text-white/50">EXPLORE PROFILE ↗</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-20 lg:px-12">
        <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
          03 / EMAIL & CONTACT
        </p>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-4xl font-black sm:text-6xl">
            Get in <span className="text-white/35">touch.</span>
          </h2>
          <p className="text-[10px] tracking-[1.5px] text-white/35">
            REACH OUT DIRECTLY
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {emails.map((email, index) => (
            <a
              key={email.address}
              href={`mailto:${email.address}`}
              className="group border border-white/10 bg-[#111] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#ed3038]/60 hover:shadow-[0_15px_40px_rgba(237,48,56,0.08)] sm:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold tracking-[2px] text-[#ed3038]">
                  {email.label}
                </span>
                <span className="text-lg text-white/35 transition-all group-hover:translate-x-1 group-hover:text-[#ed3038]">
                  ↗
                </span>
              </div>
              <p className="mt-8 break-all text-lg font-bold transition-colors group-hover:text-[#ed3038] sm:text-xl">
                {email.address}
              </p>
              <p className="mt-3 text-xs leading-6 text-white/40">
                {email.detail}
              </p>
              <p className="mt-7 border-t border-white/10 pt-4 text-[9px] font-bold tracking-[1.5px] text-white/45">
                OPEN EMAIL APPLICATION ↗
              </p>
            </a>
          ))}
        </div>
      </section>

      <ContactForm />

      <section className="mx-auto max-w-[1240px] px-6 pb-24 lg:px-12">
        <div className="relative overflow-hidden border border-white/10 bg-[#111] p-8 sm:p-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#ed3038]/[0.07] blur-3xl" />
          <p className="relative mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            HAVE SOMETHING IN MIND?
          </p>
          <h2 className="relative max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            Good ideas begin with a conversation.
          </h2>
          <a
            href="mailto:sushantmasthai@gmail.com"
            className="relative mt-9 inline-block bg-[#ed3038] px-7 py-4 text-[10px] font-bold tracking-[1.5px] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black"
          >
            LET&apos;S TALK ↗
          </a>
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
