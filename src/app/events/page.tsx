"use client";

import { useState } from "react";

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
import Link from "next/link";
import { events } from "../data/events";

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const featured = events.filter((event) => event.featured);
  const categories = [...new Set(events.map((event) => event.category))];
  const filteredEvents =
    activeCategory === "All"
      ? events
      : events.filter((event) => event.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="border-b border-white/10 bg-[#ed3038] px-5 py-2 text-center text-[9px] font-bold tracking-[2px]">
        LEADERSHIP · INITIATIVE · EXECUTION
      </div>

      <header className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-5 border-b border-white/10 px-6 py-6 lg:px-12">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-3xl font-black text-[#ed3038]">SY.</span>
          <span className="text-xs font-extrabold tracking-[2px]">SUSHANT YADAV</span>
        </Link>

        <nav className="flex flex-wrap gap-x-5 gap-y-3 text-[10px] font-semibold text-white/55">
          {navItems.map((item) => <Link key={item.href} href={item.href} className={item.href === "/events" ? "text-[#ed3038]" : "hover:text-white"}>{item.label}</Link>)}
        </nav>

        <Link href="/media" className="border border-white/20 px-5 py-3 text-[10px] font-bold tracking-wider hover:border-[#ed3038]">
          EXPLORE MEDIA ↗
        </Link>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-20 pt-24 lg:px-12 lg:pb-28 lg:pt-32">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-white/50">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          EVENTS · INITIATIVES · LEADERSHIP
        </p>

        <h1 className="text-6xl font-black leading-[0.95] tracking-[-0.07em] sm:text-8xl lg:text-[112px]">
          Ideas into
          <br />
          <span className="text-[#ed3038]">action.</span>
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end">
          <p className="max-w-xl text-sm leading-8 text-white/55">
            A record of initiatives, technical events, innovation activities
            and student engagement led and coordinated through IEEE
            Student Branch, BBDNIIT.
          </p>
          <p className="text-[10px] font-bold tracking-[2px] text-white/40">
            SUSHANT YADAV / EVENT ARCHIVE
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-12">
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black text-[#ed3038]">
              {events.length.toString().padStart(2, "0")}
            </p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">
              RECORDED EVENTS
            </p>
          </div>
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black">{featured.length.toString().padStart(2, "0")}</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">
              FEATURED INITIATIVES
            </p>
          </div>
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black text-[#ed3038]">{categories.length.toString().padStart(2, "0")}</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">
              EVENT CATEGORIES
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-12">
        <div className="mb-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            SELECTED INITIATIVES
          </p>
          <h2 className="text-4xl font-black tracking-tight sm:text-6xl">
            Events that <span className="text-white/35">made an impact.</span>
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {featured.map((event, index) => (
            <article key={event.id} className="flex min-h-[300px] flex-col justify-between border border-white/10 bg-[#111] p-7 transition hover:border-[#ed3038]/70 sm:p-9">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold tracking-[2px] text-[#ed3038]">
                  {String(index + 1).padStart(2, "0")} / {event.category.toUpperCase()}
                </span>
                <span className="text-xs text-white/40">{event.date}</span>
              </div>

              <div className="mt-10">
                <h3 className="text-2xl font-bold leading-tight sm:text-3xl">{event.title}</h3>
                <p className="mt-4 text-sm font-semibold text-[#ed3038]">{event.role}</p>
                <p className="mt-4 text-xs leading-7 text-white/50">{event.description}</p>
              </div>

              <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5">
                <span className="text-[10px] text-white/40">{event.organization}</span>
                <span className="text-[9px] font-bold tracking-wider text-white/50">
                  {event.proofStatus.toUpperCase()}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#111] py-24">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            THE COMPLETE RECORD
          </p>
          <h2 className="mb-12 text-4xl font-black tracking-tight sm:text-6xl">
            Event <span className="text-white/35">timeline.</span>
          </h2>

          <div className="mb-8 flex flex-wrap gap-2">
            {["All", ...categories].map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`border px-4 py-2 text-[9px] font-bold tracking-wider transition ${
                  activeCategory === category
                    ? "border-[#ed3038] bg-[#ed3038] text-white"
                    : "border-white/15 text-white/65 hover:border-[#ed3038] hover:text-white"
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="border-t border-white/15">
            {filteredEvents.map((event, index) => (
              <article key={event.id} className="grid gap-4 border-b border-white/10 py-8 md:grid-cols-[60px_1fr_190px] md:items-center">
                <span className="text-sm font-bold text-[#ed3038]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <p className="mb-2 text-[9px] font-bold tracking-[2px] text-white/40">
                    {event.category.toUpperCase()} · {event.date}
                  </p>
                  <h3 className="text-xl font-bold">{event.title}</h3>
                  <p className="mt-2 text-sm text-[#ed3038]">{event.role}</p>
                  <p className="mt-3 max-w-2xl text-xs leading-6 text-white/45">{event.description}</p>
                  {event.scale && (
                    <p className="mt-3 text-[10px] font-semibold text-white/55">
                      SCALE · {event.scale}
                    </p>
                  )}
                </div>

                <div className="text-left md:text-right">
                  <p className="text-[10px] text-white/45">{event.organization}</p>
                  <p className="mt-2 text-[9px] font-bold tracking-wider text-white/35">
                    {event.proofStatus.toUpperCase()}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-12">
        <div className="border border-white/10 bg-[#111] p-8 sm:p-14">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            BEYOND THE EVENT
          </p>
          <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            Leadership is measured by the initiatives we bring to life.
          </h2>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/achievements" className="bg-[#ed3038] px-6 py-4 text-[10px] font-bold tracking-wider">
              EXPLORE ACHIEVEMENTS ↗
            </Link>
            <Link href="/" className="border border-white/20 px-6 py-4 text-[10px] font-bold tracking-wider">
              BACK TO HOME ↗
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
