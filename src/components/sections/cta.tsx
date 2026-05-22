"use client";

import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section id="contact" className="relative overflow-hidden px-6 py-32 lg:px-8">
      
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="h-[2px] w-8 bg-text" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-text">Start a Project</span>
          <div className="h-[2px] w-8 bg-text" />
        </div>

        <h2 className="mb-6 font-heading text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] tracking-tight text-foreground">
          Ready to{" "}
          <span className="text-accent">flow?</span>
        </h2>

        <p className="mx-auto mb-12 max-w-lg text-lg font-medium text-text2">
          Let&apos;s talk about your next project. No pressure, no jargon - just a conversation about what you need.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:hello@flowagents.dev"
            className="brutal-btn group inline-flex items-center gap-3 rounded-none border-2 border-text bg-text px-10 py-4 text-base font-bold text-bg transition-all"
          >
            Start a Project
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="mailto:hello@flowagents.dev"
            className="brutal-btn inline-flex items-center gap-2 rounded-none border-2 border-text bg-bg px-10 py-4 text-base font-bold text-text transition-all hover:bg-bg2"
          >
            Book a Free Call
          </a>
        </div>
      </div>
    </section>
  );
}
