import { siteConfig } from "@/lib/site-config";

/**
 * Shows siteConfig.price next to a purchase button. Renders nothing
 * while the price is unset, so the page never shows a guessed price.
 */
export function PriceTag({
  tone = "light",
  align = "left",
  stackOnMobile = false,
  className = "",
}: {
  tone?: "light" | "dark";
  align?: "left" | "center";
  /** Centered, stacked layout below lg (for centered sections such as the final CTA). */
  stackOnMobile?: boolean;
  className?: string;
}) {
  if (!siteConfig.price) return null;
  const dark = tone === "dark";
  const includes = siteConfig.bonusesIncluded
    ? "Main guide + all 6 bonus resources"
    : "Complete 486-page guide";
  return (
    <div
      className={`flex items-center ${
        stackOnMobile ? "flex-col gap-2 lg:flex-row lg:gap-3.5" : "gap-3.5"
      } ${align === "center" ? "justify-center" : ""} ${className}`}
    >
      <p
        className={`text-[2.4rem] font-extrabold leading-none tracking-[-0.04em] sm:text-[2.75rem] ${dark ? "text-white" : "text-navy"}`}
      >
        <span className="sr-only">Price: </span>
        {siteConfig.price}
      </p>
      <div
        className={`max-w-[16rem] leading-snug ${
          stackOnMobile ? "text-center lg:border-l lg:pl-3.5 lg:text-left" : "border-l pl-3.5 text-left"
        } ${dark ? "border-white/20" : "border-line"}`}
      >
        <p className={`text-[0.8rem] font-bold uppercase tracking-[0.1em] ${dark ? "text-gold" : "text-royal"}`}>
          Complete package
        </p>
        <p className={`text-[0.9rem] font-medium ${dark ? "text-white/70" : "text-slate"}`}>{includes}</p>
      </div>
    </div>
  );
}
