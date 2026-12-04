import Image from "next/image";
import { Gift } from "lucide-react";
import { bonuses } from "@/lib/content";
import { BonusPreview } from "./BonusPreview";

export function BonusResources() {
  return (
    <section
      id="bonuses"
      aria-labelledby="bonuses-title"
      className="relative overflow-hidden bg-sky py-16 sm:py-24 lg:py-28"
    >
      <div aria-hidden className="bg-dots absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_60%)]" />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <p data-reveal className="inline-flex items-center gap-2 rounded-full bg-gold px-3.5 py-1.5 text-[0.8rem] font-extrabold uppercase tracking-[0.1em] text-navy">
            <Gift className="size-4" aria-hidden /> 6 bonus resources included
          </p>
          <h2 id="bonuses-title" className="section-title mt-5" data-reveal>
            Your memory toolkit — 6 practical bonus resources
          </h2>
          <p className="section-lead" data-reveal>
            Tools designed to help you apply the techniques while studying, revising and preparing
            for exams — made to be filled in and kept beside your study table.
          </p>
        </div>

        <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {bonuses.map((b, i) => (
            <li
              key={b.n}
              data-reveal
              style={{ ["--d" as string]: i % 3 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white bg-white shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]"
            >
              <div className="relative h-60 bg-gradient-to-br from-sky to-[#dce9ff]">
                <span className="absolute left-4 top-4 z-10 rounded-full bg-navy px-2.5 py-1 text-[0.72rem] font-extrabold uppercase tracking-[0.08em] text-gold">
                  Bonus {b.n}
                </span>
                {b.image ? (
                  <Image
                    src={b.image}
                    alt={`Preview of ${b.title}`}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-contain p-6"
                  />
                ) : (
                  <div className="absolute inset-x-0 bottom-6 top-14" aria-hidden>
                    <BonusPreview kind={b.preview} />
                  </div>
                )}
                {!b.image && (
                  <span className="absolute right-4 top-5 text-[0.68rem] font-semibold text-slate/75">
                    Illustrative preview
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-[0.8rem] font-bold uppercase tracking-[0.08em] text-royal">{b.tagline}</p>
                <h3 className="mt-1.5 text-[1.15rem] font-bold leading-snug text-navy">{b.title}</h3>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-slate">{b.desc}</p>
                <ul className="mt-auto space-y-1.5 pt-4">
                  {b.points.map((p) => (
                    <li
                      key={p}
                      className="rounded-lg bg-sky-2 px-3 py-2 text-[0.84rem] font-semibold leading-snug text-ink/85"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
