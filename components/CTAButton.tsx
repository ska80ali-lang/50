import { ArrowRight } from "lucide-react";
import { CHECKOUT_URL, siteConfig } from "@/lib/site-config";

type Variant = "primary" | "gold" | "outline-light";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-royal text-white shadow-[var(--shadow-cta)] hover:bg-royal-dark active:bg-royal-dark",
  gold: "bg-gold text-navy shadow-[0_10px_28px_-10px_rgb(255_200_87_/_0.7)] hover:bg-[#ffd47a]",
  "outline-light": "border border-white/25 text-white hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-14 px-7 text-base sm:text-[1.05rem]",
};

/**
 * Every purchase button on the page renders through this component,
 * so the destination always comes from CHECKOUT_URL in lib/site-config.ts.
 */
export function CTAButton({
  label = siteConfig.cta.primary,
  variant = "primary",
  size = "lg",
  className = "",
  location,
  id,
  compact = false,
}: {
  label?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  /** Identifies the button for future analytics (no tracking is enabled). */
  location: string;
  id?: string;
  /** Hide the arrow on small screens (used in the tight mobile header). */
  compact?: boolean;
}) {
  return (
    <a
      id={id}
      href={CHECKOUT_URL}
      data-cta={location}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-bold tracking-[-0.01em] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {label}
      <ArrowRight
        aria-hidden
        className={`size-[1.1em] transition-transform duration-200 group-hover:translate-x-1 ${compact ? "max-sm:hidden" : ""}`}
        strokeWidth={2.5}
      />
    </a>
  );
}
