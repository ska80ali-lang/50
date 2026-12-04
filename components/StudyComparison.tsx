import { ArrowRight, Check, X } from "lucide-react";
import { framework, mindsetShifts, oldLoop } from "@/lib/content";

function Loop({ items, tone }: { items: readonly string[]; tone: "old" | "new" }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2.5">
      {items.map((s, i) => (
        <li key={s} className="flex items-center gap-1.5">
          <span
            className={`rounded-lg px-3 py-1.5 text-[0.9rem] font-bold ${
              tone === "old"
                ? "bg-white text-slate line-through decoration-slate/40"
                : "bg-white/12 text-white"
            }`}
          >
            {s}
          </span>
          {i < items.length - 1 && (
            <ArrowRight
              className={`size-3.5 shrink-0 ${tone === "old" ? "text-slate/50" : "text-gold"}`}
              aria-hidden
            />
          )}
        </li>
      ))}
    </ol>
  );
}

export function StudyComparison() {
  return (
    <section aria-labelledby="compare-title" className="py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow" data-reveal>The shift</p>
          <h2 id="compare-title" className="section-title mt-3" data-reveal>
            From “I think I know it” to “I can recall it.”
          </h2>
          <p className="section-lead" data-reveal>
            The guide teaches you to make studying more active and retrieval-focused — so you find
            out what you’ve forgotten while you study, not the night before the exam.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          <div data-reveal className="rounded-3xl border border-line bg-sky-2 p-6 sm:p-8">
            <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.1em] text-slate">
              <span className="grid size-6 place-items-center rounded-full bg-slate/15">
                <X className="size-3.5" strokeWidth={3} aria-hidden />
              </span>
              The old study loop
            </p>
            <div className="mt-5">
              <Loop items={oldLoop} tone="old" />
            </div>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-slate">
              Passive, repetitive and built on familiarity — which can feel productive right up until
              the book is closed.
            </p>
          </div>
          <div
            data-reveal
            style={{ ["--d" as string]: 1 }}
            className="on-dark rounded-3xl bg-royal p-6 text-white shadow-[var(--shadow-cta)] sm:p-8"
          >
            <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.1em] text-white">
              <span className="grid size-6 place-items-center rounded-full bg-gold text-navy">
                <Check className="size-3.5" strokeWidth={3} aria-hidden />
              </span>
              A more systematic loop
            </p>
            <div className="mt-5">
              <Loop items={framework.map((f) => f.short)} tone="new" />
            </div>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-white/80">
              Active and retrieval-focused: understand first, then practise getting information
              <em> out</em> of your head — and revisit it on a schedule.
            </p>
          </div>
        </div>

        <div data-reveal className="mt-5 overflow-hidden rounded-3xl border border-line">
          <div className="hidden grid-cols-2 bg-navy text-[0.8rem] font-extrabold uppercase tracking-[0.1em] sm:grid">
            <p className="px-6 py-3.5 text-white/60">Stop asking</p>
            <p className="px-6 py-3.5 text-gold">Start asking</p>
          </div>
          <ul className="divide-y divide-line">
            {mindsetShifts.map((m) => (
              <li key={m.ask} className="grid sm:grid-cols-2">
                <p className="flex gap-3 px-5 py-4 text-[0.98rem] text-slate sm:px-6">
                  <X className="mt-1 size-4 shrink-0 text-slate/60" aria-hidden />
                  <span className="sr-only">Stop asking:</span>
                  “{m.stop}”
                </p>
                <p className="flex gap-3 bg-sky-2 px-5 py-4 text-[0.98rem] font-bold text-navy sm:px-6">
                  <Check className="mt-1 size-4 shrink-0 text-royal" strokeWidth={3} aria-hidden />
                  <span className="sr-only">Ask instead:</span>
                  “{m.ask}”
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
