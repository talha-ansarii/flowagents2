"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";

const techStack = [
  "Playwright",
  "Cypress",
  "Selenium",
  "Next.js",
  "React",
  "Node.js",
  "TypeScript",
  "CI/CD",
  "GitHub Actions",
  "AWS",
  "Docker",
  "PostgreSQL",
];

export function HeroSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Word-by-word reveal on load
    const heading = headingRef.current;
    if (!heading) return;

    const words = heading.querySelectorAll(".word");
    words.forEach((word, i) => {
      const el = word as HTMLElement;
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 400 + i * 120);
    });
  }, []);

  const headingText = "We build software that works. Every time.";
  const words = headingText.split(" ");

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 pt-24 lg:px-8">
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Content */}
          <div className="flex flex-col gap-8">


            {/* Heading */}
            <h1
              ref={headingRef}
              className="font-heading text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-[1.05] tracking-tight"
            >
              {words.map((word, i) => (
                <span
                  key={i}
                  className="word mr-[0.3em] inline-block transition-all duration-700 ease-out"
                  style={{
                    opacity: 0,
                    transform: "translateY(30px)",
                  }}
                >
                  {word === "works." ? (
                    <span className="font-bold text-accent">{word}</span>
                  ) : (
                    word
                  )}
                </span>
              ))}
            </h1>

            {/* Subtext */}
            <p className="max-w-lg text-lg leading-relaxed text-muted-foreground opacity-0 animate-[reveal-up_0.8s_ease_1.6s_forwards]">
              End-to-end development, testing automation, and maintenance - 
              we handle the entire lifecycle so you can focus on growth.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 opacity-0 animate-[reveal-up_0.8s_ease_1.8s_forwards]">
              <a
                href="#work"
                className="brutal-btn group inline-flex items-center gap-2 rounded-none bg-text px-8 py-3.5 text-sm font-semibold text-bg transition-all"
              >
                Explore Our Work
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="brutal-btn group inline-flex items-center gap-2 rounded-none border-2 border-text bg-bg px-8 py-3.5 text-sm font-semibold text-text transition-all hover:bg-text/5"
              >
                Book a Call
              </a>
            </div>
          </div>

          {/* Right Side - Abstract Visual */}
          <div className="relative hidden lg:flex lg:items-center lg:justify-center">
            <div className="relative h-[500px] w-[500px]">
              {/* Rotating ring */}
              <div className="absolute inset-0 animate-spin-slow rounded-full border-2 border-dashed border-text/20" />
              <div className="absolute inset-8 animate-spin-slow rounded-full border-2 border-text/10" style={{ animationDirection: "reverse", animationDuration: "30s" }} />
              
              {/* Floating cards */}
              <div className="brutal-shadow bg-surface border-2 border-text animate-float absolute left-8 top-12 rounded-none p-4" style={{ animationDelay: "0s" }}>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-none bg-text" />
                  <span className="text-xs font-bold uppercase tracking-widest text-text">Tests Passing</span>
                  <span className="text-xs font-bold text-accent">100%</span>
                </div>
              </div>
              
              <div className="brutal-shadow bg-bg2 border-2 border-text animate-float absolute bottom-24 right-4 rounded-none p-4" style={{ animationDelay: "2s" }}>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-none bg-text" />
                  <span className="text-xs font-bold uppercase tracking-widest text-text">Build Status</span>
                  <span className="text-xs font-bold text-accent">Deployed</span>
                </div>
              </div>
              
              <div className="brutal-shadow bg-surface border-2 border-text animate-float absolute right-16 top-32 rounded-none p-4" style={{ animationDelay: "4s" }}>
                <div className="flex items-center gap-3">
                  <div className="h-3 w-3 rounded-none bg-text" />
                  <span className="text-xs font-bold uppercase tracking-widest text-text">Uptime</span>
                  <span className="text-xs font-bold text-accent">99.99%</span>
                </div>
              </div>

              <div className="brutal-shadow bg-bg2 border-2 border-text animate-float absolute bottom-32 left-16 rounded-none p-4" style={{ animationDelay: "1s" }}>
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-text2">Pipeline</span>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="h-1.5 w-6 rounded-none bg-text" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Code snippet floating */}
              <div className="brutal-shadow bg-text border-2 border-text animate-float absolute bottom-8 left-1/2 -translate-x-1/2 rounded-none p-4 font-mono text-[10px]" style={{ animationDelay: "3s" }}>
                <span className="text-bg3">await </span>
                <span className="text-bg">page</span>
                <span className="text-bg3">.</span>
                <span className="text-accent-bg">click</span>
                <span className="text-bg3">(</span>
                <span className="text-accent-bg">&apos;#submit&apos;</span>
                <span className="text-bg3">)</span>
              </div>
            </div>
          </div>
        </div>


      </div>

      {/* Tech Marquee */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-white/5 bg-background/50 py-4 backdrop-blur-sm">
        <div className="animate-marquee flex w-max items-center gap-12">
          {[...techStack, ...techStack].map((tech, i) => (
            <span
              key={i}
              className="whitespace-nowrap text-sm font-medium text-muted-foreground/50"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
