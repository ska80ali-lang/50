import { Check } from "lucide-react";
import { facts } from "@/lib/content";
import { siteConfig } from "@/lib/site-config";
import { BookMockup } from "./BookMockup";
import { CTAButton } from "./CTAButton";

export function FinalCTA() {
  const reminders = [
    `${facts.pages}-page practical guide`,
    `${facts.techniques} memory techniques`,
    ...(siteConfig.bonusesIncluded ? [`${facts.bonuses} bonus study resources`] : []),
  ];
  return (
    <section
      id="get-the-guide"
      aria-labelledby="final-title"
      className="on-dark relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28"
    >
      <div aria-hidden className="bg-dots-dark absolute inset-0" />
      <div aria-hidden className="absolute -bottom-40 -right-20 size-[520px] rounded-full bg-royal/30 blur-[120px]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="text-center lg:text-left">
          <p className="eyebrow !text-gold" data-reveal>Your memory is a skill you can train</p>
          <h2
            id="final-title"
            data-reveal
            className="mt-4 text-[2.1rem] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[3.3rem]"
            style={{ textWrap: "balance" }}
          >
            Start building a better memory system
          </h2>
          <p data-reveal className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/70 lg:mx-0">
            Learn practical techniques to understand, retrieve and revise what you study. Start with
            one technique, practise it today, and build from there.
          </p>
          <ul data-reveal className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            {reminders.map((r) => (
              <li key={r} className="flex items-center gap-2 rounded-full bg-white/[0.07] px-4 py-2 text-[0.95rem] font-semibold">
                <Check className="size-4 text-gold" strokeWidth={3} aria-hidden />
                {r}
              </li>
            ))}
          </ul>
          <div data-reveal className="mt-10">
            {siteConfig.price && (
              <p className="mb-4 text-3xl font-extrabold tracking-[-0.02em]">{siteConfig.price}</p>
            )}
            <CTAButton location="final" variant="gold" className="w-full sm:w-auto sm:min-w-[260px]" />
            <p className="mt-4 text-sm text-white/55">{siteConfig.cta.checkoutNote}</p>
          </div>
        </div>
        <div className="order-first flex justify-center lg:order-none" data-reveal>
          <BookMockup className="w-[170px] sm:w-[240px] lg:w-[320px]" />
        </div>
      </div>
    </section>
  );
}
