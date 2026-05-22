"use client";

import { useEffect, useRef } from "react";

const steps = [
  { num: "01", title: "Discovery", description: "We listen. Deep-dive into your goals, constraints, users, and existing systems to understand everything.", emoji: "🔍" },
  { num: "02", title: "Strategy", description: "Blueprint the solution. Tech stack selection, architecture, timelines, milestones, and risk assessment.", emoji: "📐" },
  { num: "03", title: "Build", description: "Agile sprints with weekly demos. Transparent progress tracking and continuous collaboration throughout.", emoji: "⚡" },
  { num: "04", title: "Test", description: "Automated suites. Manual edge cases. Performance benchmarks. Security audits. Zero surprises at launch.", emoji: "🧪" },
  { num: "05", title: "Launch & Scale", description: "Deploy with confidence. Monitoring, optimization, iteration, and ongoing support to fuel growth.", emoji: "🚀" },
];

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      const windowHeight = window.innerHeight;

      // We only want to scroll horizontally when the section is "pinned" at the top.
      // It gets pinned when sectionTop <= 0, and unpins when sectionTop <= -(sectionHeight - windowHeight).
      if (sectionTop <= 0) {
        const scrollableDistance = sectionHeight - windowHeight;
        const progress = Math.max(0, Math.min(1, -sectionTop / scrollableDistance));
        const maxScroll = track.scrollWidth - track.clientWidth;
        track.scrollLeft = progress * maxScroll;
      } else {
        track.scrollLeft = 0;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="process" ref={sectionRef} className="relative pb-0" style={{ minHeight: "200vh" }}>
      <div className="sticky top-[10%] flex h-[90vh] flex-col pt-20 overflow-hidden px-6 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <div className="mb-16 flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <div className="h-[2px] w-8 bg-text" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-text">How We Work</span>
            </div>
            <h2 className="font-heading text-[clamp(1.8rem,4vw,3rem)] font-black text-foreground">
              A process built on <span className="text-accent">transparency.</span>
            </h2>
          </div>

          <div ref={trackRef} className="hide-scrollbar flex gap-6 overflow-x-auto pb-8">
            {steps.map((step) => (
              <div key={step.num} className="brutal-shadow brutal-shadow-hover group relative min-w-[320px] flex-shrink-0 overflow-hidden rounded-none border-2 border-text bg-surface p-8 transition-all duration-200 hover:bg-bg2 md:min-w-[380px]">
                <span className="absolute -right-2 -top-4 text-[6rem] leading-none opacity-[0.04] grayscale transition-opacity duration-300 group-hover:opacity-10">{step.emoji}</span>
                <div className="relative flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <span className="font-heading text-4xl font-black text-accent">{step.num}</span>
                    <div className="h-[2px] flex-1 bg-text" />
                  </div>
                  <h3 className="font-heading text-2xl font-black text-foreground">{step.title}</h3>
                  <p className="text-sm font-medium leading-relaxed text-text2">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Progress indicator */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-widest text-text3">Scroll to explore</span>
            <div className="h-[2px] flex-1 bg-border">
              <div className="h-full w-1/3 bg-text transition-all" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
