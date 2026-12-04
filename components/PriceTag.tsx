import { siteConfig } from "@/lib/site-config";

/**
 * Shows siteConfig.price next to a purchase button. Renders nothing
 * while the price is unset, so the page never shows a guessed price.
 */
export function PriceTag({
  tone = "light",
  align = "left",
  className = "",
}: {
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}) {
  if (!siteConfig.price) return null;
  const dark = tone === "dark";
  const includes = siteConfig.bonusesIncluded
    ? "Main guide + all 6 bonus resources"
    : "Complete 486-page guide";
  return (
    <div
      className={`flex items-center gap-3.5 ${align === "center" ? "justify-center" : ""} ${className}`}
    >
      <p
        className={`text-[2.4rem] font-extrabold leading-none tracking-[-0.04em] sm:text-[2.75rem] ${dark ? "text-white" : "text-navy"}`}
      >
        <span className="sr-only">Price: </span>
        {siteConfig.price}
      </p>
      <div className={`border-l pl-3.5 text-left leading-snug ${dark ? "border-white/20" : "border-line"}`}>
        <p className={`text-[0.8rem] font-bold uppercase tracking-[0.1em] ${dark ? "text-gold" : "text-royal"}`}>
          Complete package
        </p>
        <p className={`text-[0.9rem] font-medium ${dark ? "text-white/70" : "text-slate"}`}>{includes}</p>
      </div>
    </div>
  );
}
