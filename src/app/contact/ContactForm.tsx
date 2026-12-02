"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setStatus("");

    const form = event.currentTarget;
    const data = new FormData(form);
    data.append("_subject", "New Portfolio Enquiry — Sushant Yadav");

    try {
      const response = await fetch("https://formsubmit.co/ajax/sushantmasthai@gmail.com", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("Thank you! Your enquiry has been submitted successfully.");
        form.reset();
      } else {
        setStatus("Submission could not be completed. Please email me directly.");
      }
    } catch {
      setStatus("Something went wrong. Please try again or email me directly.");
    } finally {
      setSending(false);
    }
  }

  const fieldClass =
    "w-full border border-white/15 bg-[#090909] px-5 py-4 text-sm text-white outline-none transition-all placeholder:text-white/30 focus:border-[#ed3038]";

  return (
    <section className="border-y border-white/10 bg-[#111]">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
        <div>
          <p className="mb-5 text-[10px] font-bold tracking-[3px] text-[#ed3038]">
            04 / SEND AN ENQUIRY
          </p>
          <h2 className="text-4xl font-black leading-tight sm:text-6xl">
            Let&apos;s start a
            <span className="text-[#ed3038]"> conversation.</span>
          </h2>
          <p className="mt-7 max-w-md text-sm leading-8 text-white/50">
            Have a project idea, collaboration proposal, opportunity or
            question? Share a few details and I&apos;ll get back to you.
          </p>
          <a
            href="mailto:sushantmasthai@gmail.com"
            className="mt-8 inline-block text-xs font-bold text-[#ed3038] underline underline-offset-4"
          >
            PREFER EMAIL? CONTACT ME DIRECTLY ↗
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-white/60">
                FULL NAME *
              </span>
              <input
                className={fieldClass}
                type="text"
                name="name"
                placeholder="Your full name"
                autoComplete="name"
                required
                maxLength={100}
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-white/60">
                MOBILE NUMBER *
              </span>
              <input
                className={fieldClass}
                type="tel"
                name="mobile"
                placeholder="Your mobile number"
                autoComplete="tel"
                inputMode="tel"
                required
                maxLength={20}
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-white/60">
              EMAIL ADDRESS *
            </span>
            <input
              className={fieldClass}
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              maxLength={150}
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-white/60">
              YOUR QUERY / MESSAGE *
            </span>
            <textarea
              className={`${fieldClass} min-h-[160px] resize-y`}
              name="message"
              placeholder="Tell me about your query, idea or opportunity..."
              required
              minLength={10}
              maxLength={5000}
            />
          </label>

          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden="true"
          />

          <button
            type="submit"
            disabled={sending}
            className="w-full bg-[#ed3038] px-7 py-5 text-[10px] font-bold tracking-[2px] text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black disabled:cursor-wait disabled:opacity-60 sm:w-auto"
          >
            {sending ? "SENDING..." : "SUBMIT ENQUIRY ↗"}
          </button>

          {status && (
            <p role="status" aria-live="polite" className="text-sm leading-6 text-white/75">
              {status}
            </p>
          )}

          <p className="text-[10px] leading-5 text-white/35">
            Your details will be used only to respond to this enquiry.
          </p>
        </form>
      </div>
    </section>
  );
}
