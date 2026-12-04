import { Check, ChevronDown, Layers, RotateCcw } from "lucide-react";
import { BookMockup } from "./BookMockup";
import { CTAButton } from "./CTAButton";
import { PriceTag } from "./PriceTag";
import { siteConfig } from "@/lib/site-config";

const benefits = [
  "Practical ways to remember concepts, facts, dates and formulas",
  "Active recall and smarter, spaced revision — step by step",
  "A repeatable 7-step memory system you can use for any subject",
];

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* soft backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 85% 30%, #dbe8ff 0%, transparent 70%), radial-gradient(40% 40% at 0% 0%, #f1f6ff 0%, transparent 70%), #fff",
        }}
      />
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-1/2 opacity-60 [mask-image:linear-gradient(to_left,black,transparent)] lg:block" />

      <div className="container-x grid grid-cols-1 gap-x-10 pb-14 pt-8 [grid-template-areas:'copy''visual''actions'] sm:pt-12 lg:grid-cols-[1.08fr_0.92fr] lg:pb-20 lg:pt-16 lg:[grid-template-areas:'copy_visual''actions_visual']">
        <div className="hero-in [grid-area:copy]">
          <p className="eyebrow">
            <span className="h-px w-6 bg-royal" aria-hidden />
            {siteConfig.productSubtitle}
          </p>
          <h1
            id="hero-title"
            className="mt-4 text-[2.3rem] font-extrabold leading-[1.02] tracking-[-0.035em] text-navy min-[360px]:text-[2.55rem] min-[400px]:text-[2.9rem] sm:text-6xl lg:text-[3.3rem] xl:text-[4.1rem]"
          >
            Stop re‑reading.
            <br />
            Start{" "}
            <span className="scribble relative z-0 text-royal">
              remembering.
              <svg viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden>
                <path
                  d="M4 16 C 60 6, 120 6, 170 12 S 260 20, 296 8"
                  fill="none"
                  stroke="#FFC857"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-base leading-relaxed text-slate sm:text-lg">
            <strong className="font-semibold text-ink">{siteConfig.productTitle}</strong> is a
            practical 486-page guide to help you understand, organise, recall and revise what you
            study — with 50 memory techniques and 6 bonus study tools.
          </p>
        </div>

        <div className="relative mx-auto mt-6 flex w-full max-w-[460px] items-center justify-center py-5 [grid-area:visual] lg:mt-0 lg:max-w-none lg:py-0">
          <div aria-hidden className="absolute inset-x-6 top-1/2 aspect-square -translate-y-1/2 rounded-full bg-gradient-to-br from-royal/15 to-sky sm:inset-x-10 lg:inset-x-4" />
          <BookMockup className="relative w-[190px] min-[400px]:w-[210px] sm:w-[280px] lg:w-[330px]" priority />

          <div className="absolute bottom-16 left-0 flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-3 py-2.5 shadow-[var(--shadow-lift)] backdrop-blur sm:left-2 lg:-left-2 lg:bottom-auto lg:top-12">
            <span className="grid size-8 place-items-center rounded-xl bg-sky text-royal">
              <RotateCcw className="size-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.72rem] font-semibold text-slate">Revision cycle</span>
              <span className="block text-[0.8rem] font-extrabold text-navy sm:text-sm">1 · 3 · 7 · 15 · 30</span>
            </span>
          </div>
          <div className="absolute bottom-0 right-0 flex items-center gap-2.5 rounded-2xl bg-navy px-3 py-2.5 text-white shadow-[var(--shadow-lift)] sm:right-2 lg:-right-2 lg:bottom-14">
            <span className="grid size-8 place-items-center rounded-xl bg-gold text-navy">
              <Layers className="size-4" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.72rem] font-semibold text-white/65">Included</span>
              <span className="block text-[0.8rem] font-extrabold sm:text-sm">6 bonus study tools</span>
            </span>
          </div>
        </div>

        <div className="hero-in mt-7 [grid-area:actions] lg:mt-8">
          <ul className="space-y-3">
            {benefits.map((b) => (
              <li key={b} className="flex gap-3 text-[0.98rem] font-medium text-ink sm:text-[1.05rem]">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-royal text-white">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <PriceTag className="mt-8" />
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <CTAButton id="hero-cta" location="hero" className="w-full sm:w-auto" />
            <a
              href="#inside"
              className="inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-[0.98rem] font-bold text-navy underline decoration-royal/30 decoration-2 underline-offset-[6px] transition-colors hover:decoration-royal"
            >
              {siteConfig.cta.secondary}
              <ChevronDown className="size-4" aria-hidden />
            </a>
          </div>
          <p className="mt-5 text-center text-sm font-medium text-slate sm:text-left">
            Digital study guide · 486 pages{siteConfig.bonusesIncluded ? " · 6 bonus resources" : ""}
          </p>
        </div>
      </div>
    </section>
  );
}
