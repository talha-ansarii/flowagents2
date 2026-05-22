"use client";

import { useEffect, useRef, useState } from "react";

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const duration = 2000;
    const steps = 100;
    const interval = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += 1;
      setCount(current);
      if (current >= 100) {
        clearInterval(timer);
        // Wipe out animation
        setTimeout(() => {
          if (containerRef.current) {
            containerRef.current.style.transform = "translateY(-100%)";
            containerRef.current.style.transition =
              "transform 0.8s cubic-bezier(0.76, 0, 0.24, 1)";
          }
          setTimeout(() => {
            onComplete();
          }, 800);
        }, 300);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div ref={containerRef} className="preloader">
      {/* Logo */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <span className="font-heading text-6xl font-black tracking-tighter text-foreground">
            F
            <span className="gradient-text">A</span>
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-emerald" />
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Flow Agents
          </span>
          <div className="h-px w-12 bg-gradient-to-r from-emerald to-transparent" />
        </div>
      </div>

      {/* Counter */}
      <div className="flex items-baseline gap-1">
        <span className="font-heading text-7xl font-black tabular-nums text-foreground">
          {count}
        </span>
        <span className="text-lg text-muted-foreground">%</span>
      </div>

      {/* Progress bar */}
      <div className="h-px w-48 overflow-hidden rounded-full bg-white/5">
        <div
          className="h-full rounded-full bg-gradient-to-r from-emerald to-cyan transition-all duration-100"
          style={{ width: `${count}%` }}
        />
      </div>
    </div>
  );
}
