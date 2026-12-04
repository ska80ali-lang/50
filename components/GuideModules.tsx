import { BookOpen, Brain, CalendarDays, Map, Puzzle, Sigma, Timer, Zap, type LucideIcon } from "lucide-react";
import { modules, facts, type ModuleIcon } from "@/lib/content";

const icons: Record<ModuleIcon, LucideIcon> = {
  brain: Brain,
  zap: Zap,
  calendar: CalendarDays,
  puzzle: Puzzle,
  map: Map,
  sigma: Sigma,
  book: BookOpen,
  timer: Timer,
};

export function GuideModules() {
  return (
    <section id="inside" aria-labelledby="inside-title" className="py-16 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow" data-reveal>Inside the guide</p>
            <h2 id="inside-title" className="section-title mt-3" data-reveal>
              Practical techniques for different study challenges
            </h2>
            <p className="section-lead" data-reveal>
              {facts.techniques} techniques, organised around the problems students actually face —
              from understanding a tough concept to going blank in the exam hall.
            </p>
          </div>
          <p
            data-reveal
            className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-sky-2 px-4 py-2 text-sm font-semibold text-slate"
          >
            <BookOpen className="size-4 text-royal" aria-hidden />
            {facts.chapters} chapters · {facts.parts} parts · {facts.pages} pages
          </p>
        </div>

        <ul className="mt-10 grid gap-3.5 sm:mt-12 sm:gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {modules.map((m, i) => {
            const Icon = icons[m.icon];
            return (
              <li
                key={m.title}
                data-reveal
                style={{ ["--d" as string]: i % 4 }}
                className="card group relative flex flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-[var(--shadow-lift)] sm:p-6"
              >
                <span
                  className="absolute right-6 top-[38px] hidden text-xs font-bold tabular-nums text-slate/60 sm:block"
                  aria-hidden
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* Phones: icon and title share one row. Larger screens: icon above title. */}
                <div className="flex items-center gap-3.5 sm:block">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sky text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="text-[1.08rem] font-bold leading-snug text-navy sm:mt-5">{m.title}</h3>
                </div>
                <p className="mt-3 text-[0.93rem] leading-relaxed text-slate sm:mt-2">{m.desc}</p>
                <ul className="mt-3.5 flex sm:mt-4 flex-wrap gap-1.5 pt-1" aria-label={`Example techniques: ${m.title}`}>
                  {m.items.map((t) => (
                    <li
                      key={t}
                      className="rounded-md border border-line bg-sky-2 px-2 py-1 text-[0.78rem] font-semibold text-ink/80"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <p data-reveal className="mt-6 text-center text-sm text-slate">
          Shown above is a selection of examples — the full guide covers all {facts.techniques} techniques.
        </p>
      </div>
    </section>
  );
}
