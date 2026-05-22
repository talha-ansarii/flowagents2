"use client";

import { Star } from "lucide-react";

const testimonials = [
  [
    { quote: "Flow Agents transformed our release process. What used to take days now happens in hours with full confidence.", name: "Sarah Chen", title: "CTO, FinVault", rating: 5 },
    { quote: "Their POC was so polished that investors thought we had a 10-person team. We had Flow Agents.", name: "Marcus Rivera", title: "Founder, LaunchPad AI", rating: 5 },
  ],
  [
    { quote: "The automation suite they built catches bugs before our users do. Our support tickets dropped 60%.", name: "James Park", title: "VP Engineering, ShopFlow", rating: 5 },
    { quote: "They don't just write code - they understand business context. That's rare and invaluable.", name: "Priya Sharma", title: "Product Lead, HealthSync", rating: 5 },
    { quote: "Seamless handoff, clear communication, and code quality that makes our internal team look twice.", name: "Alex Thompson", title: "Engineering Manager, DataPipe", rating: 5 },
  ],
  [
    { quote: "We needed a partner who could move fast without cutting corners. Flow Agents delivered beyond expectations.", name: "David Kim", title: "CEO, CloudBase", rating: 5 },
    { quote: "Their maintenance service saved us during a critical outage at 2 AM. Response time under 15 minutes.", name: "Lisa Morgan", title: "Operations Director, MediaPulse", rating: 5 },
  ],
];

export function TestimonialsSection() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-20 flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-3">
            <div className="h-[2px] w-8 bg-text" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-text">Testimonials</span>
            <div className="h-[2px] w-8 bg-text" />
          </div>
          <h2 className="font-heading text-[clamp(1.8rem,4vw,3rem)] font-black text-foreground">
            Trusted by teams that <span className="text-accent">ship fast.</span>
          </h2>
        </div>

        {/* Multi-speed parallax columns */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((column, colIdx) => (
            <div key={colIdx} className={`flex flex-col gap-6 ${colIdx === 1 ? "md:-mt-12" : colIdx === 2 ? "md:-mt-6" : ""}`}>
              {column.map((t) => (
                <div key={t.name} className="brutal-shadow brutal-shadow-hover group rounded-none border-2 border-text bg-surface p-6 transition-all duration-200 hover:bg-bg2">
                  {/* Stars */}
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} size={14} className="fill-text text-text" />
                    ))}
                  </div>
                  <p className="mb-6 text-sm font-medium leading-relaxed text-text2">&ldquo;{t.quote}&rdquo;</p>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-none border-2 border-text bg-bg">
                      <span className="text-sm font-black text-text">{t.name.charAt(0)}</span>
                    </div>
                    <div className="text-left">
                      <p className="text-sm font-black text-foreground">{t.name}</p>
                      <p className="text-xs font-bold text-text3">{t.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
