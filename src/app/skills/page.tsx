 "use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  ["Home", "/"], ["About", "/about"], ["Education", "/education"],
  ["Skills", "/skills"], ["Projects", "/projects"], ["Research", "/research"],
  ["Achievements", "/achievements"], ["Leadership", "/leadership"],
  ["Media", "/media"], ["Gallery", "/gallery"], ["Contact", "/contact"],
];

const rotatingSkills = ["C", "C++", "Python", "Java", "JavaScript", "TypeScript", "React", "Next.js"];

const groups = [
  { number: "01", title: "Programming Languages", subtitle: "Building blocks of code", items: ["C", "C++", "Python", "Java (Basics)"] },
  { number: "02", title: "Computer Science", subtitle: "Core foundations", items: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "SQL"] },
  { number: "03", title: "Development & Technologies", subtitle: "Turning ideas into products", items: ["HTML & CSS", "JavaScript / TypeScript", "React & Next.js", "Tailwind CSS", "NodeMCU / ESP8266", "ESP32", "IoT Prototyping"] },
  { number: "04", title: "Tools & Platforms", subtitle: "Tools I work with", items: ["Git & GitHub", "VS Code", "Arduino IDE", "Streamlit", "Canva"] },
  { number: "05", title: "Focus Areas", subtitle: "What I love exploring", items: ["AI & Emerging Technologies", "Innovation & Prototyping", "Research & Technical Documentation", "Technical Event Coordination"] },
];

export default function SkillsPage() {
  const [activeSkill, setActiveSkill] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSkill((current) => (current + 1) % rotatingSkills.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-[#f3f0eb]">
      <header className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-5 border-b border-white/10 px-6 py-6 lg:px-12">
        <Link href="/" className="text-xl font-black"><span className="text-[#ed3038]">SY.</span> <span className="text-xs tracking-widest">SUSHANT YADAV</span></Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-3 text-[10px] font-semibold text-white/55">
          {navItems.map(([label, href]) => <Link key={href} href={href} className={href === "/skills" ? "text-[#ed3038]" : "transition hover:text-white"}>{label}</Link>)}
        </nav>
      </header>

      <section className="mx-auto max-w-[1240px] px-6 pb-16 pt-24 lg:px-12 lg:pt-32">
        <p className="mb-6 text-[10px] font-bold tracking-[3px] text-[#ed3038]">CAPABILITIES &amp; TOOLKIT / 2026</p>
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <h1 className="text-6xl font-black leading-[0.92] tracking-[-0.065em] sm:text-8xl">Skills<span className="text-[#ed3038]">.</span><br/><span className="text-white/30">I keep building.</span></h1>
          <div>
            <p className="max-w-xl text-sm leading-8 text-white/50">A growing toolkit across programming, computer science fundamentals, software development and hands-on technology projects.</p>
            <div className="mt-8 rounded-sm border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.015] p-6 sm:p-8">
              <p className="text-[9px] font-bold tracking-[3px] text-white/35">CURRENTLY EXPLORING</p>
              <div className="mt-4 flex min-h-[70px] items-center gap-4">
                <span className="text-3xl font-black text-[#ed3038] sm:text-5xl">&lt;/&gt;</span>
                <div>
                  <p key={activeSkill} className="skill-swap text-3xl font-black tracking-tight sm:text-5xl">{rotatingSkills[activeSkill]}</p>
                  <p className="mt-2 text-[9px] tracking-[2px] text-white/35">LEARN · BUILD · IMPROVE</p>
                </div>
              </div>
              <div className="mt-5 flex gap-2">
                {rotatingSkills.map((skill, index) => <span key={skill} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${index === activeSkill ? "bg-[#ed3038]" : "bg-white/10"}`} />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-6 pb-28 lg:px-12">
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-5">
          <p className="text-[10px] font-bold tracking-[3px] text-white/40">MY TOOLKIT</p>
          <span className="text-[10px] text-[#ed3038]">05 AREAS</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <article key={group.number} className="skill-card group rounded-sm border border-white/10 bg-white/[0.02] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#ed3038]/50 hover:bg-white/[0.045] sm:p-8">
              <div className="flex items-start justify-between">
                <span className="text-xs font-black tracking-widest text-[#ed3038]">{group.number} / 05</span>
                <span className="text-xl text-white/15 transition group-hover:text-[#ed3038]">↗</span>
              </div>
              <h2 className="mt-7 text-xl font-black sm:text-2xl">{group.title}</h2>
              <p className="mb-6 mt-2 text-[10px] tracking-wider text-white/35">{group.subtitle}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => <span key={item} className="skill-chip rounded-sm border border-white/10 bg-black/20 px-3 py-2 text-[11px] font-semibold text-white/65 transition duration-300 hover:border-[#ed3038]/60 hover:text-white">{item}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-[9px] tracking-widest text-white/35">DESIGNED WITH INTENT. BUILT WITH CURIOSITY. © 2026 SUSHANT YADAV</footer>
      <style jsx>{`

        .skill-card {
          animation: cardReveal 0.75s cubic-bezier(.2,.75,.25,1) both;
        }
        .skill-card:nth-child(1) { animation-delay: 0.08s; }
        .skill-card:nth-child(2) { animation-delay: 0.18s; }
        .skill-card:nth-child(3) { animation-delay: 0.28s; }
        .skill-card:nth-child(4) { animation-delay: 0.38s; }
        .skill-card:nth-child(5) { animation-delay: 0.48s; }

        .skill-chip {
          animation: chipReveal 0.5s ease-out both;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .skill-chip:nth-child(1) { animation-delay: 0.12s; }
        .skill-chip:nth-child(2) { animation-delay: 0.19s; }
        .skill-chip:nth-child(3) { animation-delay: 0.26s; }
        .skill-chip:nth-child(4) { animation-delay: 0.33s; }
        .skill-chip:nth-child(5) { animation-delay: 0.40s; }
        .skill-chip:nth-child(6) { animation-delay: 0.47s; }
        .skill-chip:nth-child(7) { animation-delay: 0.54s; }

        .skill-chip:hover {
          transform: translateY(-5px) scale(1.035);
          border-color: #ed3038;
          box-shadow: 0 7px 24px rgba(237,48,56,0.13);
        }
        .skill-card:hover {
          border-color: rgba(237,48,56,0.65);
          box-shadow: 0 12px 38px rgba(237,48,56,0.07);
        }
        @keyframes cardReveal {
          from { opacity: 0; transform: translateY(35px); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0); filter: blur(0); }
        }
        @keyframes chipReveal {
          from { opacity: 0; transform: translateY(14px) scale(.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .skill-swap { animation: skillSwap 0.55s cubic-bezier(.2,.75,.25,1) both; }
        @keyframes skillSwap {
          from { opacity: 0; transform: translateY(16px) rotateX(-18deg); filter: blur(5px); }
          to { opacity: 1; transform: translateY(0) rotateX(0); filter: blur(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .skill-swap { animation: none; }
        }
      `}</style>
    </main>
  );
}
