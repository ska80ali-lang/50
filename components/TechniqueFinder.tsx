"use client";

import { useId, useRef, useState } from "react";
import { ArrowRight, Wrench } from "lucide-react";
import { problemToolMap } from "@/lib/content";

export function TechniqueFinder() {
  const [active, setActive] = useState(0);
  const current = problemToolMap[active];
  const resultId = useId();
  const resultRef = useRef<HTMLDivElement>(null);

  const choose = (i: number) => {
    setActive(i);
    // On phones the answer card can be off-screen: bring it into view.
    const el = resultRef.current;
    if (!el || window.innerWidth >= 1024) return;
    const r = el.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
    }
  };

  return (
    <section aria-labelledby="finder-title" className="bg-sky-2 py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow" data-reveal>Your memory toolkit</p>
          <h2 id="finder-title" className="section-title mt-3" data-reveal>
            No single “magic trick”. The right tool for each problem.
          </h2>
          <p className="section-lead" data-reveal>
            Tap a study problem to see which technique from the guide is built for it.
          </p>
        </div>

        <div data-reveal className="mt-12 grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-8">
          <div role="group" aria-label="Study problems" className="order-2 flex flex-wrap gap-2 sm:gap-2.5 lg:order-none">
            {problemToolMap.map((p, i) => {
              const on = i === active;
              return (
                <button
                  key={p.problem}
                  type="button"
                  aria-pressed={on}
                  aria-controls={resultId}
                  onClick={() => choose(i)}
                  className={`min-h-10 rounded-full border px-3.5 py-1.5 text-left text-[0.86rem] font-semibold sm:min-h-11 sm:px-4 sm:py-2 sm:text-[0.92rem] transition-all duration-200 ${
                    on
                      ? "border-royal bg-royal text-white shadow-[var(--shadow-cta)]"
                      : "border-line bg-white text-ink hover:border-royal/40 hover:text-royal"
                  }`}
                >
                  “{p.problem}”
                </button>
              );
            })}
          </div>

          <div
            id={resultId}
            ref={resultRef}
            aria-live="polite"
            className="relative order-1 scroll-my-4 overflow-hidden rounded-3xl bg-navy p-6 text-white shadow-[var(--shadow-lift)] sm:p-8 lg:sticky lg:top-24 lg:order-none"
          >
            <div aria-hidden className="absolute -right-16 -top-16 size-48 rounded-full bg-royal/40 blur-3xl" />
            <p className="relative text-sm font-semibold text-white/60">When the problem is…</p>
            <p className="relative mt-1 text-lg font-bold">“{current.problem}”</p>
            <div className="relative my-5 flex items-center gap-3 text-gold" aria-hidden>
              <span className="h-px flex-1 bg-white/15" />
              <ArrowRight className="size-5" />
              <span className="h-px flex-1 bg-white/15" />
            </div>
            <p className="relative inline-flex items-center gap-2 text-sm font-semibold text-white/60">
              <Wrench className="size-4" aria-hidden /> Reach for
            </p>
            <p key={current.tool} className="relative mt-1 text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-gold motion-safe:animate-[rise_0.4s_ease]">
              {current.tool}
            </p>
            <p className="relative mt-3 text-[0.98rem] leading-relaxed text-white/75">{current.why}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
