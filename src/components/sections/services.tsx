"use client";

import { Globe, Wrench, TestTube, Blocks, Rocket, FileText } from "lucide-react";

const services = [
  { num: "01", icon: Globe, title: "End-to-End Website Development", description: "From blank canvas to production. We architect, design, and ship complete web experiences that convert.", size: "large" },
  { num: "02", icon: Wrench, title: "Website Maintenance & Support", description: "Your site never sleeps, and neither does our vigilance. Monitoring, updates, and performance optimization.", size: "small" },
  { num: "03", icon: TestTube, title: "E2E Automation & Testing", description: "Playwright, Cypress, Selenium - we automate your regression suites and integrate them into CI/CD pipelines.", size: "small" },
  { num: "04", icon: Blocks, title: "Feature Engineering", description: "New capabilities, zero downtime. We scope, build, and deploy features into your existing codebase seamlessly.", size: "large" },
  { num: "05", icon: Rocket, title: "Startup POC & MVP", description: "Validate fast. We build proof-of-concepts in weeks, not months - designed to attract investors and users.", size: "small" },
];

export function ServicesSection() {
  return (
    <section id="services" className="relative px-6 pt-32 pb-0 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <div className="h-[2px] w-8 bg-text" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-text">What We Do</span>
          </div>
          <h2 className="max-w-3xl font-heading text-[clamp(1.8rem,4vw,3rem)] font-black leading-tight text-foreground">
            From first deploy to final test, we cover <span className="text-accent">every pixel</span> and <span className="text-accent">every path.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.num} className={`service-card group relative overflow-hidden rounded-none border-2 border-text bg-surface p-8 brutal-shadow ${s.size === "large" ? "lg:col-span-2" : ""}`} data-cursor="pointer">
                <span className="absolute -right-4 -top-6 font-heading text-[8rem] font-black leading-none text-text/5 transition-colors duration-500 group-hover:text-text/10">{s.num}</span>
                <div className="relative flex flex-col gap-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-none border-2 border-text bg-bg transition-all duration-300 group-hover:bg-accent">
                    <Icon size={22} className="text-text transition-colors group-hover:text-bg" />
                  </div>
                  <h3 className="font-heading text-xl font-bold text-foreground">{s.title}</h3>
                  <p className="text-sm font-medium leading-relaxed text-text2">{s.description}</p>
                  <div className="mt-2 flex items-center gap-2 text-xs font-bold text-text3 transition-colors group-hover:text-accent">
                    <span>Learn more</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
