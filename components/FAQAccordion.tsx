"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string; pending?: boolean };

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-soft)]">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-q${i}`;
        const panelId = `${baseId}-a${i}`;
        return (
          <div key={item.q}>
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-4 px-5 py-4 text-left text-[1rem] font-bold text-navy transition-colors hover:bg-sky-2 focus-visible:-outline-offset-4 sm:px-6 sm:text-[1.05rem]"
              >
                {item.q}
                <span
                  aria-hidden
                  className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                    isOpen ? "rotate-45 bg-royal text-white" : "bg-sky text-royal"
                  }`}
                >
                  <Plus className="size-4" strokeWidth={2.5} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              data-open={isOpen}
              inert={!isOpen}
              className="faq-panel"
            >
              <div>
                <p
                  className={`px-5 pb-5 text-[0.97rem] leading-relaxed sm:px-6 ${
                    item.pending
                      ? "mx-5 mb-5 rounded-lg border border-dashed border-gold-dark/50 bg-gold/15 px-3 py-2 font-semibold text-gold-dark sm:mx-6 sm:px-3"
                      : "text-slate"
                  }`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
