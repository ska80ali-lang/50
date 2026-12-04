import { Eye, PenLine } from "lucide-react";

const sequence = [
  "You read the chapter.",
  "You highlighted the key points.",
  "You watched the lecture.",
  "You revised it once.",
];

export function ProblemSection() {
  return (
    <section aria-labelledby="problem-title" className="bg-sky py-16 sm:py-24 lg:py-28">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow" data-reveal>The real problem</p>
          <h2 id="problem-title" className="section-title mt-3" data-reveal>
            You studied it… but can you <span className="text-royal">recall</span> it?
          </h2>
          <ol className="mt-8 space-y-0" aria-label="A familiar study routine">
            {sequence.map((s, i) => (
              <li key={s} data-reveal style={{ ["--d" as string]: i }} className="relative flex items-center gap-4 pb-4">
                <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full border-2 border-royal/30 bg-white text-xs font-extrabold text-royal">
                  {i + 1}
                </span>
                <span aria-hidden className="absolute left-[13px] top-7 h-[calc(100%-1.75rem)] w-0.5 bg-royal/15" />
                <span className="text-[1.05rem] font-medium text-ink">{s}</span>
              </li>
            ))}
            <li data-reveal style={{ ["--d" as string]: 4 }} className="flex items-start gap-4">
              <span className="relative z-10 grid size-7 shrink-0 place-items-center rounded-full bg-navy text-xs font-extrabold text-gold">
                ?
              </span>
              <p className="-mt-1 rounded-2xl bg-navy px-5 py-4 text-[1.05rem] font-semibold leading-snug text-white shadow-[var(--shadow-lift)]">
                Then the question appears… <span className="text-gold">and your mind goes blank.</span>
              </p>
            </li>
          </ol>
        </div>

        <div>
          <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <figure data-reveal className="card relative p-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-slate">
                <Eye className="size-3.5" aria-hidden /> Familiarity
              </span>
              <blockquote className="mt-4 text-xl font-bold leading-snug text-slate">
                “This looks familiar.”
              </blockquote>
              <figcaption className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                You recognise it while the book is open — re-reading feels productive.
              </figcaption>
              <div className="mt-5" aria-hidden>
                <div className="h-2 rounded-full bg-line">
                  <div className="h-2 w-[85%] rounded-full bg-slate/30" />
                </div>
                <p className="mt-2 text-xs font-semibold text-slate/80">Feels like you know it</p>
              </div>
            </figure>
            <figure data-reveal style={{ ["--d" as string]: 1 }} className="relative rounded-2xl border-2 border-royal bg-white p-6 shadow-[var(--shadow-lift)]">
              <span className="inline-flex items-center gap-2 rounded-full bg-royal px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-white">
                <PenLine className="size-3.5" aria-hidden /> Recall
              </span>
              <blockquote className="mt-4 text-xl font-bold leading-snug text-navy">
                “I can explain or write it without looking.”
              </blockquote>
              <figcaption className="mt-3 text-[0.95rem] leading-relaxed text-slate">
                The book is closed. This is what a test actually asks you to do.
              </figcaption>
              <div className="mt-5" aria-hidden>
                <div className="h-2 rounded-full bg-sky">
                  <div className="h-2 w-[85%] rounded-full bg-royal" />
                </div>
                <p className="mt-2 text-xs font-semibold text-royal">Proves you know it</p>
              </div>
            </figure>
          </div>
          <div data-reveal className="mt-6 rounded-2xl border border-royal/15 bg-white/70 p-6">
            <p className="text-[1.05rem] leading-relaxed text-ink">
              <strong className="font-bold text-navy">
                Recognising information while reading is not the same as retrieving it without looking.
              </strong>{" "}
              If this sounds familiar, the issue may not be a “bad memory” — it may be study methods
              that create familiarity instead of reliable recall.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
