import { BookOpen, Check, Gift } from "lucide-react";
import { bonuses, facts, guideIncludes } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { BookMockup } from "./BookMockup";
import { CTAButton } from "./CTAButton";
import { PriceTag } from "./PriceTag";

export function PackageSummary() {
  return (
    <section id="package" aria-labelledby="package-title" className="py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow" data-reveal>What you get</p>
          <h2 id="package-title" className="section-title mt-3" data-reveal>
            The complete package, at a glance
          </h2>
          <p className="section-lead" data-reveal>
            One main guide with its built-in memory system{siteConfig.bonusesIncluded ? ", plus six separate bonus resources" : ""}.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:gap-6">
          {/* Main guide */}
          <article data-reveal className="card relative overflow-hidden p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              <div className="mx-auto shrink-0 pt-2 sm:mx-0">
                <BookMockup className="w-[150px] sm:w-[160px]" float={false} />
              </div>
              <div className="min-w-0">
                <p className="inline-flex items-center gap-2 text-[0.8rem] font-extrabold uppercase tracking-[0.1em] text-royal">
                  <BookOpen className="size-4" aria-hidden /> The main guide
                </p>
                <h3 className="mt-2 text-[1.35rem] font-extrabold leading-tight tracking-[-0.01em] text-navy sm:text-2xl">
                  {siteConfig.productTitle}
                </h3>
                <p className="mt-2 text-[0.95rem] text-slate">
                  {facts.pages}-page practical memory mastery guide · {facts.chapters} chapters across{" "}
                  {facts.parts} parts
                </p>
              </div>
            </div>
            <div className="mt-7 border-t border-line pt-6">
              <p className="text-sm font-bold text-ink">Built into the guide:</p>
              <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {guideIncludes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.95rem] font-medium text-ink">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sky text-royal">
                      <Check className="size-3" strokeWidth={3} aria-hidden />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Bonuses + CTA */}
          {siteConfig.bonusesIncluded ? (
            <article
              data-reveal
              style={{ ["--d" as string]: 1 }}
              className="on-dark relative flex flex-col overflow-hidden rounded-2xl bg-navy p-6 text-white shadow-[var(--shadow-lift)] sm:p-8"
            >
              <div aria-hidden className="absolute -right-20 -top-20 size-56 rounded-full bg-royal/40 blur-3xl" />
              <p className="relative inline-flex items-center gap-2 text-[0.8rem] font-extrabold uppercase tracking-[0.1em] text-gold">
                <Gift className="size-4" aria-hidden /> Plus 6 bonus resources
              </p>
              <ol className="relative mt-5 space-y-2.5">
                {bonuses.map((b) => (
                  <li key={b.n} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-3.5 py-3 text-[0.95rem] font-semibold">
                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gold text-[0.8rem] font-extrabold text-navy">
                      {b.n}
                    </span>
                    {b.title}
                  </li>
                ))}
              </ol>
              <div className="relative mt-7 pt-1">
                <PriceTag tone="dark" className="mb-5 border-t border-white/10 pt-6" />
                <CTAButton location="package" variant="gold" className="w-full" />
                {siteConfig.fileSummary && (
                  <p className="mt-3 text-center text-[0.82rem] font-medium text-white/55">
                    Delivered as {siteConfig.fileSummary}
                  </p>
                )}
              </div>
            </article>
          ) : (
            <div className="flex flex-col items-center justify-center gap-5">
              <PriceTag align="center" />
              <CTAButton location="package" className="w-full sm:w-auto" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
