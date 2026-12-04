import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "./Logo";
import { Footer } from "./Footer";
import { siteConfig } from "@/lib/site-config";

export type LegalSection = { heading: string; body: React.ReactNode };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label={`${siteConfig.brandName} — home`}>
            <Logo compactOnTiny={false} />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-slate hover:text-royal"
          >
            <ArrowLeft className="size-4" aria-hidden /> Back<span className="max-sm:sr-only">&nbsp;to guide</span>
          </Link>
        </div>
      </header>
      <main id="main" className="bg-sky-2 py-12 sm:py-16">
        <article className="container-x max-w-3xl">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-3 text-[2rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.5rem]">
            {title}
          </h1>
          <p className="mt-3 text-sm text-slate">Last updated: {siteConfig.policiesUpdated}</p>
          <p className="mt-6 text-[1.02rem] leading-relaxed text-ink/90">{intro}</p>
          <div className="mt-8 space-y-8 rounded-3xl border border-line bg-white p-6 sm:p-10">
            {sections.map((s, i) => (
              <section key={s.heading}>
                <h2 className="text-lg font-bold text-navy">
                  {i + 1}. {s.heading}
                </h2>
                <div className="legal-body mt-2.5 space-y-3 text-[0.97rem] leading-relaxed text-slate">{s.body}</div>
              </section>
            ))}
          </div>
          <p className="mt-8 text-sm text-slate">
            Questions about this policy? Email{" "}
            <a
              href={`mailto:${siteConfig.support.email}`}
              className="font-semibold text-royal underline underline-offset-4"
            >
              {siteConfig.support.email}
            </a>{" "}
            — we reply {siteConfig.support.responseTime}.
          </p>
        </article>
      </main>
      <Footer />
    </>
  );
}

/** Support email as a link, for use inside policy text. */
export function SupportEmail() {
  return (
    <a href={`mailto:${siteConfig.support.email}`} className="font-semibold text-royal underline underline-offset-4">
      {siteConfig.support.email}
    </a>
  );
}
