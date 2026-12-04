import { siteConfig } from "@/lib/site-config";
import { facts } from "@/lib/content";
import { FAQAccordion, type FaqItem } from "./FAQAccordion";

function buildFaqs(): FaqItem[] {
  const items: FaqItem[] = [
    {
      q: "What is included in this product?",
      a: `A ${facts.pages}-page practical guide covering ${facts.techniques} memory techniques, with its built-in memory-system components (workbook, planner, trackers and more)${
        siteConfig.bonusesIncluded ? `, plus ${facts.bonuses} bonus study resources` : ""
      }. See “What you get” above for the full list.`,
    },
    {
      q: "Who is this guide for?",
      a: "CBSE, ICSE, JEE, NEET and UPSC students — and any student who wants a more systematic way to learn, remember and revise.",
    },
    {
      q: "Which subjects does it cover?",
      a: "The subject-wise section covers Mathematics, Physics, Chemistry, Biology, History, Geography, Polity and Economics.",
    },
    {
      q: "Is this suitable for beginners?",
      a: "The guide is presented as a step-by-step practical system that starts with understanding and builds up to recall, spaced revision and exam-day practice. You can start with one technique and add more over time.",
    },
    {
      q: "What language is the guide in?",
      a: siteConfig.language ?? "[Confirm product language]",
      pending: !siteConfig.language,
    },
    {
      q: "How will I receive the product?",
      a: siteConfig.deliveryDetails ?? "[Add confirmed delivery instructions]",
      pending: !siteConfig.deliveryDetails,
    },
    {
      q: "Is access lifetime?",
      a: siteConfig.accessDetails ?? "[Confirm access duration]",
      pending: !siteConfig.accessDetails,
    },
  ];

  if (siteConfig.bonusesIncluded) {
    items.push({
      q: "Are the bonus resources included?",
      a: `Yes — all ${facts.bonuses} bonus resources listed on this page are part of the package.`,
    });
  }

  items.push(
    {
      q: "What if I don’t receive my access?",
      a: `Email us at ${siteConfig.support.email} with your payment details and we’ll sort it out — we reply ${siteConfig.support.responseTime}. Please also check your spam/promotions folder and WhatsApp.`,
    },
    {
      q: "Can I get a refund?",
      a: "Because this is a digital product with instant access, all sales are final. If you were charged twice, or didn’t receive access and we can’t fix it, you get a full refund — see the Refund Policy linked below.",
    },
  );

  return siteConfig.hideUnconfirmedFaqs ? items.filter((i) => !i.pending) : items;
}

export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-sky py-16 sm:py-24 lg:py-28">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow" data-reveal>FAQ</p>
          <h2 id="faq-title" className="section-title mt-3" data-reveal>
            Questions, answered
          </h2>
          <p className="section-lead" data-reveal>
            Everything you need to know before you get the guide.
          </p>
        </div>
        <div data-reveal>
          <FAQAccordion items={buildFaqs()} />
        </div>
      </div>
    </section>
  );
}
