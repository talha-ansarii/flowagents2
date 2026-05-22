"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  { q: "What does your typical engagement look like?", a: "We start with a discovery call to understand your needs. From there, we propose a scope, timeline, and team structure. Most projects run in 2-week sprints with weekly demos and async check-ins via Slack." },
  { q: "Which testing frameworks do you specialize in?", a: "Playwright, Cypress, and Selenium are our core tools. We also work with Jest, Vitest, and Testing Library for unit/component tests. Our automation suites integrate seamlessly with GitHub Actions, GitLab CI, and Jenkins." },
  { q: "How fast can you deliver a POC?", a: "Typically 2-4 weeks for a functional prototype. We focus on the core value proposition first, then iterate. Our fastest turnaround was 10 days for a fintech MVP that went on to raise $2M in seed funding." },
  { q: "Do you work with existing codebases?", a: "Absolutely. In fact, most of our work involves extending or improving existing systems. We perform thorough code audits before diving in and follow your existing patterns and conventions." },
  { q: "What's your pricing model?", a: "We offer both fixed-scope projects and monthly retainers. Fixed-scope works best for defined deliverables. Retainers are ideal for ongoing maintenance, testing, and feature development. We'll recommend the best fit during our discovery call." },
  { q: "Is there a possibility of offline meetings?", a: "We primarily work remotely, but we're open to in-person kickoff meetings, workshops, and milestone reviews depending on your location. We've found that remote-first with occasional face-to-face works best." },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative px-6 pt-16 pb-32 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-16 flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-3">
            <div className="h-[2px] w-8 bg-text" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-text">FAQ</span>
            <div className="h-[2px] w-8 bg-text" />
          </div>
          <h2 className="font-heading text-[clamp(1.8rem,4vw,3rem)] font-black text-foreground">
            Questions? <span className="text-accent">Answered.</span>
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <div key={i} className="brutal-shadow brutal-shadow-hover overflow-hidden rounded-none border-2 border-text bg-surface transition-all duration-200 hover:bg-bg2">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <span className="pr-4 text-sm font-bold text-foreground">{faq.q}</span>
                <Plus
                  size={18}
                  className={`shrink-0 text-text font-black transition-transform duration-300 ${openIndex === i ? "rotate-45" : ""}`}
                />
              </button>
              <div className={`faq-content ${openIndex === i ? "open" : ""}`}>
                <div>
                  <p className="px-6 pb-5 text-sm font-medium leading-relaxed text-text2">{faq.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
