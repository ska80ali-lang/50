import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, SupportEmail } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Terms & Conditions — ${siteConfig.brandName}`,
  description: `Terms for buying and using ${siteConfig.productTitle}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro={`These terms apply when you use this website or buy ${siteConfig.productTitle} (“the guide”) from ${siteConfig.brandName}. By buying, you agree to them.`}
      sections={[
        {
          heading: "The product",
          body: (
            <p>
              The guide and its bonus resources are digital files. Nothing is shipped. The content is available in
              English and Hindi.
            </p>
          ),
        },
        {
          heading: "Payment and delivery",
          body: (
            <p>
              The price shown on the website is the amount you pay at checkout. Payment is taken by a third-party
              checkout provider. After payment, you get instant access by email and WhatsApp. If you don’t receive it,
              check your spam/promotions folder and then email <SupportEmail />.
            </p>
          ),
        },
        {
          heading: "Lifetime access",
          body: (
            <p>
              Your purchase gives you lifetime access to the files you received. We recommend downloading and keeping a
              copy. If you lose your files, email us and we will help you get them again.
            </p>
          ),
        },
        {
          heading: "Personal use only",
          body: (
            <>
              <p>You are buying a licence for your own personal study. You may print copies for yourself. You may not:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>share, resell, upload or give the files to anyone else,</li>
                <li>post the content online or in groups, or</li>
                <li>copy the content into your own products or courses.</li>
              </ul>
              <p>All content remains the property of {siteConfig.brandName}. Breaking these rules may end your access.</p>
            </>
          ),
        },
        {
          heading: "Results",
          body: (
            <p>
              The guide is educational material that explains study and memory techniques. How much it helps depends on
              how you use it. We do not promise any particular marks, rank, exam result or admission.
            </p>
          ),
        },
        {
          heading: "Refunds",
          body: (
            <p>
              Refunds are covered by our{" "}
              <Link href="/refund-policy" className="font-semibold text-royal underline underline-offset-4">
                Refund Policy
              </Link>
              .
            </p>
          ),
        },
        {
          heading: "Liability",
          body: (
            <p>
              The guide is provided as it is. To the extent the law allows, our total responsibility for any claim about
              a purchase is limited to the amount you paid for it.
            </p>
          ),
        },
        {
          heading: "Law and changes",
          body: (
            <p>
              These terms are governed by the laws of India. We may update them; the version on this page on the date
              of your purchase applies to that purchase.
            </p>
          ),
        },
      ]}
    />
  );
}
