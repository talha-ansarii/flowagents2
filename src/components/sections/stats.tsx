"use client";

import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 150, suffix: "+", label: "Projects Delivered" },
  { value: 99.9, suffix: "%", label: "Uptime Maintained", decimals: 1 },
  { value: 50, suffix: "+", label: "Automation Suites Built" },
  { value: 3, suffix: "x", label: "Faster Release Cycles" },
];

function Counter({ value, suffix, label, decimals = 0 }: { value: number; suffix: string; label: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 2000;
          const start = performance.now();

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(parseFloat((eased * value).toFixed(decimals)));
            if (progress < 1) requestAnimationFrame(animate);
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-3 text-center">
      <div className="flex items-baseline">
        <span className="font-heading text-[clamp(3rem,8vw,5rem)] font-black tabular-nums text-foreground">
          {decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}
        </span>
        <span className="font-heading text-[clamp(1.5rem,4vw,2.5rem)] font-black text-accent">{suffix}</span>
      </div>
      <div className="h-[2px] w-12 bg-text" />
      <span className="text-sm font-bold uppercase tracking-widest text-text2">{label}</span>
    </div>
  );
}

export function StatsSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-bg2 px-6 py-32 lg:px-8 border-y-2 border-text">
      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-2 gap-12 lg:grid-cols-4">
          {stats.map((stat) => (
            <Counter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} decimals={stat.decimals} />
          ))}
        </div>
      </div>
    </section>
  );
}
