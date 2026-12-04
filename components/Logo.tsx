import { siteConfig } from "@/lib/site-config";

export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="#2457D6" />
      <path
        d="M9 22.5V10.2c0-.5.5-.9 1-.7l6 2.3 6-2.3c.5-.2 1 .2 1 .7v12.3c0 .3-.2.6-.5.7L16 25.5l-6.5-2.3a.75.75 0 0 1-.5-.7Z"
        fill="#fff"
        opacity=".95"
      />
      <path d="M16 11.8v13.7" stroke="#2457D6" strokeWidth="1.4" />
      <circle cx="16" cy="6.6" r="2.4" fill="#FFC857" />
    </svg>
  );
}

export function Logo({ dark = false, compactOnTiny = true }: { dark?: boolean; compactOnTiny?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span
        className={`whitespace-nowrap text-[0.82rem] font-extrabold uppercase tracking-[0.08em] ${compactOnTiny ? "max-[359px]:sr-only" : ""} sm:text-[0.95rem] sm:tracking-[0.12em] ${dark ? "text-white" : "text-navy"}`}
      >
        {siteConfig.brandName}
      </span>
    </span>
  );
}
