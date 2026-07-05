"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { StarMedallion } from "@/components/illustrations";
import { stats } from "@/lib/site";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    let raf = 0;
    let start = 0;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.round(eased * value));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-gradient-primary py-16 text-white md:py-24">
      <div className="islamic-pattern-gold absolute inset-0 opacity-60" />
      <StarMedallion className="pointer-events-none absolute left-1/2 top-1/2 size-[26rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.08] md:size-[36rem]" color="#ffffff" />

      <div className="container relative">
        <p className="mx-auto max-w-2xl text-balance text-center font-display text-xl italic text-white/85 md:text-2xl">
          &ldquo;Live as if you were to die tomorrow. Learn as if you were to live forever.&rdquo;
        </p>

        <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-16 md:grid-cols-4 md:gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-4xl font-bold leading-none tabular-nums text-secondary-200 whitespace-nowrap lg:text-5xl xl:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs font-medium uppercase tracking-wide text-white/70 sm:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
