"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { CHECKOUT_URL, siteConfig } from "@/lib/site-config";

/**
 * Mobile-only bottom bar. Appears once the hero CTA has scrolled away,
 * hides again while the final CTA section or footer is on screen,
 * and can be dismissed for the rest of the visit.
 */
export function StickyCTA() {
  const [heroGone, setHeroGone] = useState(false);
  const [endVisible, setEndVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    const final = document.getElementById("get-the-guide");
    const footer = document.querySelector("footer");
    if (!hero || !("IntersectionObserver" in window)) return;

    const heroIo = new IntersectionObserver(([e]) =>
      setHeroGone(!e.isIntersecting && e.boundingClientRect.top < 0),
    );
    heroIo.observe(hero);

    const seen = new Set<Element>();
    const endIo = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      setEndVisible(seen.size > 0);
    });
    [final, footer].forEach((el) => el && endIo.observe(el));

    return () => {
      heroIo.disconnect();
      endIo.disconnect();
    };
  }, []);

  const show = heroGone && !endVisible && !dismissed;

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={`safe-bottom fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 px-4 pt-3 shadow-[0_-10px_30px_-12px_rgb(16_26_44_/_0.25)] backdrop-blur transition-transform duration-300 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center gap-3">
        <div className="min-w-0 flex-1 leading-tight">
          {siteConfig.price ? (
            <>
              <p className="text-[1.35rem] font-extrabold leading-none tracking-[-0.03em] text-navy">
                <span className="sr-only">Price: </span>
                {siteConfig.price}
              </p>
              <p className="mt-1 truncate text-xs font-medium text-slate">+ 6 bonus tools</p>
            </>
          ) : (
            <>
              <p className="truncate text-[0.88rem] font-extrabold text-navy">50 Memory Techniques</p>
              <p className="truncate text-xs font-medium text-slate">486 pages · 6 bonus tools</p>
            </>
          )}
        </div>
        <a
          href={CHECKOUT_URL}
          data-cta="sticky-mobile"
          className="inline-flex h-11 shrink-0 items-center rounded-full bg-royal px-5 text-sm font-bold text-white shadow-[var(--shadow-cta)] active:scale-[0.98]"
        >
          {siteConfig.cta.primary}
        </a>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="grid size-9 shrink-0 place-items-center rounded-full text-slate hover:bg-sky"
          aria-label="Hide this bar"
        >
          <X className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
