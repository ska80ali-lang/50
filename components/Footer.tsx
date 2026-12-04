import { Mail } from "lucide-react";
import Link from "next/link";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/site-config";

const anchors = [
  { href: "/#system", label: "The 7-Step System" },
  { href: "/#inside", label: "What’s Inside" },
  { href: "/#bonuses", label: "Bonuses" },
  { href: "/#package", label: "What You Get" },
  { href: "/#faq", label: "FAQs" },
];

export function Footer() {
  const policy = [
    { href: siteConfig.links.privacy, label: "Privacy Policy" },
    { href: siteConfig.links.terms, label: "Terms & Conditions" },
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
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate">
              <Mail className="size-4 shrink-0 text-royal" aria-hidden />
              <span>Support:</span>
              <a
                href={`mailto:${siteConfig.support.email}`}
                className="font-semibold text-navy underline decoration-line underline-offset-4 hover:text-royal"
              >
                {siteConfig.support.email}
              </a>
              <span className="w-full pl-6 text-[0.82rem]">We reply {siteConfig.support.responseTime}.</span>
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-8 text-sm font-semibold sm:flex sm:flex-wrap sm:gap-x-6">
              {anchors.map((a) => (
                <li key={a.href}>
                  <Link href={a.href} className="inline-flex min-h-10 items-center text-slate transition-colors hover:text-royal">
                    {a.label}
                  </Link>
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
                  {l.href.startsWith("/") ? (
                    <Link href={l.href} className="inline-flex min-h-8 items-center hover:text-royal">
                      {l.label}
                    </Link>
                  ) : (
                    <a href={l.href} className="inline-flex min-h-8 items-center hover:text-royal">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </footer>
  );
}
