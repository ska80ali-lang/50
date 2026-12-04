"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { CHECKOUT_URL, siteConfig } from "@/lib/site-config";

/**
 * Mobile-only floating purchase bar.
 * - Appears once the hero "Get the Guide" button has scrolled above the screen.
 * - Steps aside whenever another purchase button (package card, final CTA)
 *   or the footer is on screen, so two buttons never compete.
 */
export function StickyCTA() {
  const [heroGone, setHeroGone] = useState(false);
  const [otherCtaVisible, setOtherCtaVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero-cta");
    if (!hero || !("IntersectionObserver" in window)) return;

    const heroIo = new IntersectionObserver(([e]) =>
      setHeroGone(!e.isIntersecting && e.boundingClientRect.top < 0),
    );
    heroIo.observe(hero);

    const watched = [
      ...document.querySelectorAll('a[data-cta="package"], a[data-cta="final"]'),
      document.querySelector("footer"),
    ].filter((el): el is Element => Boolean(el));
    const onScreen = new Set<Element>();
    const ctaIo = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
        setOtherCtaVisible(onScreen.size > 0);
      },
      // treat the bottom area the bar occupies as "not visible"
      { rootMargin: "0px 0px -96px 0px" },
    );
    watched.forEach((el) => ctaIo.observe(el));

    return () => {
      heroIo.disconnect();
      ctaIo.disconnect();
    };
  }, []);

  const show = heroGone && !otherCtaVisible;

  return (
    <div
      aria-hidden={!show}
      inert={!show}
      className={`fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-all duration-300 ease-out md:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[120%] opacity-0"
      }`}
    >
      <a
        href={CHECKOUT_URL}
        data-cta="sticky-mobile"
        className="group relative mx-auto flex max-w-md items-center gap-3 overflow-hidden rounded-2xl border border-white/15 bg-navy p-2 pl-2.5 text-white shadow-[0_18px_40px_-12px_rgb(16_26_44_/_0.6),0_0_0_1px_rgb(255_255_255_/_0.06)_inset] active:scale-[0.99]"
      >
        <span aria-hidden className="pointer-events-none absolute -left-10 -top-12 size-32 rounded-full bg-royal/45 blur-2xl" />

        {/* mini cover */}
        <span
          aria-hidden
          className="relative grid h-12 w-9 shrink-0 place-items-center rounded-[5px] bg-gradient-to-br from-royal to-navy-3 text-[0.95rem] font-extrabold tracking-[-0.04em] text-gold shadow-[2px_3px_8px_rgb(0_0_0_/_0.4)] ring-1 ring-white/15 max-[359px]:hidden"
        >
          50
        </span>

        <span className="relative min-w-0 flex-1 leading-tight">
          {siteConfig.price ? (
            <>
              <span className="block text-[1.3rem] font-extrabold leading-none tracking-[-0.03em]">
                <span className="sr-only">Price: </span>
                {siteConfig.price}
              </span>
              <span className="mt-1 block truncate text-[0.72rem] font-semibold text-white/65">
                <span className="max-[359px]:hidden">Guide </span>+ 6 bonus tools
              </span>
            </>
          ) : (
            <>
              <span className="block truncate text-[0.9rem] font-extrabold">50 Memory Techniques</span>
              <span className="mt-0.5 block truncate text-[0.72rem] font-semibold text-white/65">
                486 pages · 6 bonus tools
              </span>
            </>
          )}
        </span>

        <span className="relative inline-flex h-12 shrink-0 items-center gap-1.5 rounded-xl bg-gold px-4 text-[0.92rem] font-extrabold text-navy transition-colors group-hover:bg-[#ffd47a] min-[380px]:px-5">
          {siteConfig.cta.primary}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.75} aria-hidden />
        </span>
      </a>
    </div>
  );
}
