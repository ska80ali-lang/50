import { Logo } from "./Logo";
import { siteConfig } from "@/lib/site-config";

const anchors = [
  { href: "#system", label: "The 7-Step System" },
  { href: "#inside", label: "What’s Inside" },
  { href: "#bonuses", label: "Bonuses" },
  { href: "#package", label: "What You Get" },
  { href: "#faq", label: "FAQs" },
];

export function Footer() {
  const policy = [
    { href: siteConfig.links.privacy, label: "Privacy Policy" },
    { href: siteConfig.links.terms, label: "Terms" },
    { href: siteConfig.links.refund, label: "Refund Policy" },
    { href: siteConfig.links.contact, label: "Contact" },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href));

  return (
    <footer className="border-t border-line bg-white pb-12 pt-12">
      <div className="container-x">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Logo compactOnTiny={false} />
            <p className="mt-3 text-sm leading-relaxed text-slate">
              {siteConfig.productTitle} — {siteConfig.productSubtitle}.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 text-sm font-semibold sm:flex sm:flex-wrap sm:gap-x-6">
              {anchors.map((a) => (
                <li key={a.href}>
                  <a href={a.href} className="inline-flex min-h-10 items-center text-slate transition-colors hover:text-royal">
                    {a.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.brandName}. All rights reserved.
          </p>
          {policy.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {policy.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="hover:text-royal">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
