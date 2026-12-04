import { Logo } from "./Logo";
import { CTAButton } from "./CTAButton";

const links = [
  { href: "#system", label: "The System" },
  { href: "#inside", label: "What’s Inside" },
  { href: "#bonuses", label: "Bonuses" },
  { href: "#faq", label: "FAQs" },
];

export function Header() {
  return (
    <>
      <div className="bg-navy text-white">
        <p className="container-x flex h-9 items-center justify-center gap-2 text-center text-[0.8rem] font-semibold sm:text-sm">
          <span className="size-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
          <span>
            486-page<span className="max-[400px]:hidden"> practical</span> guide{" "}
            <span className="text-white/50">+</span> 6 bonus study tools
          </span>
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-line/80 bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/75">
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
    </>
  );
}
