import { Logo } from "./Logo";
import { CTAButton } from "./CTAButton";

const links = [
  { href: "#system", label: "The System" },
  { href: "#inside", label: "What’s Inside" },
  { href: "#bonuses", label: "Bonuses" },
  { href: "#faq", label: "FAQs" },
];

/** Desktop/tablet only: hidden on mobile, where the sticky bottom CTA bar takes its place. */
export function Header() {
  return (
    <header className="sticky top-0 z-40 hidden md:block border-b border-line/80 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
      <div className="container-x flex h-[60px] sm:h-16 items-center justify-between gap-4">
        <a href="#top" className="rounded-lg" aria-label="Memory Mastery — back to top">
          <Logo />
        </a>
        <nav aria-label="Page sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="whitespace-nowrap rounded-full px-3.5 py-2 text-[0.92rem] font-semibold text-slate transition-colors hover:bg-sky hover:text-navy"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <CTAButton location="header" size="md" compact className="!h-10 shrink-0 whitespace-nowrap !px-4 text-sm sm:!px-5" />
      </div>
    </header>
  );
}
