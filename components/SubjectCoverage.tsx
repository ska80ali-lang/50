import {
  Atom,
  Calculator,
  Dna,
  FlaskConical,
  Globe2,
  Scale,
  ScrollText,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { subjectGroups } from "@/lib/content";

const subjectIcons: Record<string, LucideIcon> = {
  Mathematics: Calculator,
  Physics: Atom,
  Chemistry: FlaskConical,
  Biology: Dna,
  History: ScrollText,
  Geography: Globe2,
  Polity: Scale,
  Economics: TrendingUp,
};

const accents = ["bg-royal", "bg-gold", "bg-navy"];

export function SubjectCoverage() {
  return (
    <section aria-labelledby="subjects-title" className="py-20 sm:py-24 lg:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <p className="eyebrow" data-reveal>Subject-wise memory mastery</p>
          <h2 id="subjects-title" className="section-title mt-3" data-reveal>
            Memory strategies across the subjects you study
          </h2>
          <p className="section-lead" data-reveal>
            A formula, a date and a biological process aren’t remembered the same way. The guide’s
            subject-wise section helps you match the technique to the <em>type</em> of information
            you’re working with.
          </p>
        </div>

        <ul className="grid gap-4">
          {subjectGroups.map((g, i) => (
            <li
              key={g.label}
              data-reveal
              style={{ ["--d" as string]: i }}
              className="card relative overflow-hidden p-5 sm:p-6"
            >
              <span aria-hidden className={`absolute inset-y-0 left-0 w-1.5 ${accents[i]}`} />
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-slate">Information type</p>
              <h3 className="mt-1 text-lg font-bold text-navy">{g.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {g.subjects.map((s) => {
                  const Icon = subjectIcons[s];
                  return (
                    <li
                      key={s}
                      className="flex items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-sky-2 px-3 py-2.5 text-[0.92rem] font-semibold text-ink"
                    >
                      <Icon className="size-[18px] shrink-0 text-royal" aria-hidden />
                      {s}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
