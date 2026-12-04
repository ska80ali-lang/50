import { facts } from "@/lib/content";

const items = [
  { value: facts.pages, label: "Page practical guide" },
  { value: facts.techniques, label: "Memory techniques" },
  { value: facts.steps, label: "Step memory framework" },
  { value: facts.bonuses, label: "Bonus study resources" },
];

export function ValueStrip() {
  return (
    <section aria-label="Product at a glance" className="relative z-10 -mt-4 pb-4 lg:-mt-6">
      <div className="container-x">
        <ul
          data-reveal
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[var(--shadow-soft)] lg:grid-cols-4"
        >
          {items.map((it) => (
            <li
              key={it.label}
              className="flex flex-col items-center bg-white px-3 py-5 text-center sm:py-6 lg:flex-row lg:justify-center lg:gap-3.5 lg:text-left"
            >
              <strong className="block text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-royal sm:text-[2.4rem]">
                {it.value}
              </strong>
              <span className="mt-1.5 block max-w-[9rem] text-[0.86rem] font-semibold leading-snug text-ink sm:text-[0.92rem] lg:mt-0">
                {it.label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
