import { CalendarDays, Eye, Layers, Lightbulb, Link2, PenLine, Timer, type LucideIcon } from "lucide-react";
import { framework, facts } from "@/lib/content";

const icons: LucideIcon[] = [Lightbulb, Layers, Link2, Eye, PenLine, CalendarDays, Timer];

export function MemoryFramework() {
  return (
    <section
      id="system"
      aria-labelledby="system-title"
      className="on-dark relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28"
    >
      <div aria-hidden className="bg-dots-dark absolute inset-0" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-royal/25 blur-[120px]"
      />
      <div className="container-x relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow !text-gold" data-reveal>The 7-step memory system</p>
          <h2 id="system-title" className="section-title mt-3 !text-white" data-reveal>
            A better system for learning, remembering &amp; revising
          </h2>
          <p className="section-lead !text-white/70" data-reveal>
            This isn’t a random list of memory tricks. All {facts.techniques} techniques are organised
            around one framework you can repeat for any chapter, in any subject.
          </p>
        </div>

        <ol className="relative mt-14 grid gap-0 lg:mt-16 lg:grid-cols-7 lg:gap-4">
          {/* desktop connector line */}
          <span
            aria-hidden
            className="absolute left-[7%] right-[7%] top-7 hidden h-0.5 bg-gradient-to-r from-royal-light/20 via-royal-light/70 to-gold/70 lg:block"
          />
          {framework.map((step, i) => {
            const Icon = icons[i];
            const last = i === framework.length - 1;
            return (
              <li
                key={step.name}
                data-reveal
                style={{ ["--d" as string]: i }}
                className="relative flex gap-5 pb-8 last:pb-0 lg:flex-col lg:items-center lg:gap-0 lg:pb-0 lg:text-center"
              >
                {/* mobile connector */}
                {!last && (
                  <span aria-hidden className="absolute left-7 top-14 h-[calc(100%-3.5rem)] w-0.5 bg-white/12 lg:hidden" />
                )}
                <span
                  className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl border ${
                    last
                      ? "border-gold/60 bg-gold text-navy"
                      : "border-white/15 bg-navy-3 text-white"
                  } shadow-[0_8px_24px_-8px_rgb(0_0_0_/_0.6)]`}
                >
                  <Icon className="size-6" aria-hidden />
                  <span
                    className={`absolute -right-2 -top-2 grid size-6 place-items-center rounded-full text-[0.72rem] font-extrabold ${
                      last ? "bg-white text-navy" : "bg-royal text-white"
                    }`}
                  >
                    {i + 1}
                  </span>
                </span>
                <div className="pt-1 lg:pt-5">
                  <h3 className="text-lg font-bold leading-tight lg:text-[1.02rem]">{step.name}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-white/65 lg:text-[0.88rem]">
                    {step.desc}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <p
          data-reveal
          className="mx-auto mt-14 max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-5 text-center text-[0.98rem] leading-relaxed text-white/75"
        >
          The goal isn’t a “perfect memory” — you will still forget things, and that’s normal. The
          goal is a better system, and knowing <strong className="text-white">what to do when you forget</strong>.
        </p>
      </div>
    </section>
  );
}
