"use client";


import { useState } from "react";
import Link from "next/link";
import { achievements } from "../data/achievements";

const categories = [
  "Competition",
  "Award",
  "Participation",
  "Judging",
  "Leadership",
  "Research",
  "Media",
];

export default function AchievementsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const filteredAchievements = selectedCategory === "All"
    ? achievements
    : achievements.filter((item) => item.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#090909] text-[#f3f0eb]">
      <div className="border-b border-white/10 bg-[#ed3038] px-5 py-2 text-center text-[9px] font-bold tracking-[2px]">
        A JOURNEY OF IDEAS, EFFORT & IMPACT
      </div>

      <header className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-5 border-b border-white/10 px-6 py-6 lg:px-12">
        <Link href="/" className="flex items-center gap-3">
          <span className="text-3xl font-black text-[#ed3038]">SY.</span>
          <span className="text-xs font-extrabold tracking-[2px]">
            SUSHANT YADAV
          </span>
        </Link>

        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/60">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/media" className="hover:text-white">Media</Link>
          <Link href="/achievements" className="text-[#ed3038]">Achievements</Link>
          <Link href="/leadership" className="hover:text-white">Leadership</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
        </nav>

        <Link
          href="/contact"
          className="border border-white/20 px-5 py-3 text-[10px] font-bold tracking-wider hover:border-[#ed3038]"
        >
          LET&apos;S TALK ↗
        </Link>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-20 pt-24 lg:px-12 lg:pb-28 lg:pt-32">
        <p className="mb-7 flex items-center gap-3 text-[10px] font-bold tracking-[3px] text-white/50">
          <span className="h-[2px] w-8 bg-[#ed3038]" />
          MILESTONES · RECOGNITION · ACHIEVEMENTS
        </p>

        <h1 className="text-6xl font-black leading-[0.95] tracking-[-0.07em] sm:text-8xl lg:text-[112px]">
          The journey.
          <br />
          <span className="text-[#ed3038]">The impact.</span>
        </h1>

        <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end">
          <p className="max-w-xl text-sm leading-8 text-white/55">
            Every milestone represents curiosity, persistence and the courage
            to turn ideas into action. A growing archive of competitions,
            recognitions, research and leadership.
          </p>
          <p className="text-[10px] font-bold tracking-[2px] text-white/40">
            SUSHANT YADAV / ACHIEVEMENT ARCHIVE
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#111]">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-12">
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black text-[#ed3038]">2018</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">INNOVATION JOURNEY BEGAN</p>
          </div>
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black">National</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">SHOWCASE RECOGNITION</p>
          </div>
          <div className="py-9 sm:px-7">
            <p className="text-4xl font-black text-[#ed3038]">{achievements.length.toString().padStart(2, "0")}</p>
            <p className="mt-2 text-[10px] font-bold tracking-[2px] text-white/45">RECORDED MILESTONES</p>
          </div>
        </div>
      </section>

      <section className="bg-[#111] py-24">
        <div className="mx-auto max-w-[1240px] px-6 lg:px-12">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            COMPLETE RECORD
          </p>
          <h2 className="mb-12 text-4xl font-black tracking-tight sm:text-6xl">
            Achievement <span className="text-white/35">archive.</span>
          </h2>

          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter achievements">
            {["All", ...categories].map((category) => {
              const count = category === "All" ? achievements.length : achievements.filter((item) => item.category === category).length;
              const active = selectedCategory === category;
              return (
                <button key={category} type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`border px-4 py-3 text-[9px] font-bold tracking-wider transition-all duration-300 ${active ? "border-[#ed3038] bg-[#ed3038] text-white shadow-[0_0_24px_rgba(237,48,56,0.2)]" : "border-white/15 text-white/65 hover:border-[#ed3038] hover:text-white"}`}>
                  {category.toUpperCase()} <span className="ml-1 opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
          <p className="mb-5 text-[10px] tracking-wider text-white/40" aria-live="polite">
            SHOWING {filteredAchievements.length} OF {achievements.length} MILESTONES
          </p>

          <div className="border-t border-white/15">
            {filteredAchievements.map((item, index) => (
              <article
                key={item.id}
                className="grid gap-4 border-b border-white/10 py-7 md:grid-cols-[60px_1fr_180px] md:items-center"
              >
                <span className="text-sm font-bold text-[#ed3038]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                  <p className="mb-2 text-[9px] font-bold tracking-[2px] text-white/40">
                    {item.category.toUpperCase()} · {item.year}
                  </p>
                  <h3 className="text-xl font-bold">
                    {item.id === "college-fest-winners" ? (
                      <Link href="/achievements/college-fest-winners" className="hover:text-[#ed3038]">
                        {item.title} ↗
                      </Link>
                    ) : item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#ed3038]">{item.result}</p>
                  <p className="mt-2 max-w-2xl text-xs leading-6 text-white/45">
                    {item.description}
                  </p>
                </div>

                <div className="text-left md:text-right">
                  <p className="text-[10px] text-white/45">{item.organizer}</p>
                  <p className="mt-2 text-[9px] font-bold tracking-wider text-white/35">
                    {item.proofStatus.toUpperCase()}
                  </p>
                  {item.proofFiles?.map((file) => (
                    <a
                      key={file}
                      href={file.startsWith("/") ? file : `/certificates/${encodeURIComponent(file)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-block text-[9px] font-bold tracking-wider text-[#ed3038] underline underline-offset-4 hover:text-white"
                    >
                      VIEW ORIGINAL CERTIFICATE ↗
                    </a>
                  ))}
                  <Link
                    href={`/gallery#${(({
                      "ncsc-participation": "ncsc",
                      "science-model-judge-2026": "science-club",
                      "iisf-2024": "iisf",
                      "iisf-2025": "iisf",
                      "make-tomorrow-2018": "national-showcase",
                      "college-fest-winners": "utkarsh",
                      "ieee-chairperson": "ieee",
                      "gdg-campus-core-team": "gdgoc",
                    } as Record<string, string>)[item.id] || (item.title.toLowerCase().includes("manak") ? "manak-inspire" : item.title.toLowerCase().includes("defspace") ? "defspace-symposium" : "ncsc"))}-photos`}
                    className="mt-3 inline-block text-[9px] font-bold tracking-wider text-white/65 underline underline-offset-4 hover:text-[#ed3038]"
                  >
                    VIEW GALLERY ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 py-24 lg:px-12">
        <div className="border border-white/10 bg-[#111] p-8 sm:p-14">
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            THE STORY CONTINUES
          </p>
          <h2 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            Every milestone is a beginning, not an ending.
          </h2>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link href="/media" className="bg-[#ed3038] px-6 py-4 text-[10px] font-bold tracking-wider">
              EXPLORE MEDIA FEATURES ↗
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
