import type { Metadata } from "next";
import { LegalPage, SupportEmail } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Privacy Policy — ${siteConfig.brandName}`,
  description: `How ${siteConfig.brandName} handles your personal information.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`This policy explains what information ${siteConfig.brandName} receives when you visit this website or buy ${siteConfig.productTitle}, and how it is used. We keep it short because we collect very little.`}
      sections={[
        {
          heading: "This website",
          body: (
            <p>
              This website does not ask you to log in or fill in any form. It does not use analytics, advertising or
              tracking cookies, and we do not run tracking pixels. Our hosting provider may keep standard technical
              logs (such as IP address and browser type) for security and to keep the site working.
            </p>
          ),
        },
        {
          heading: "When you buy",
          body: (
            <>
              <p>
                Payments are handled by a third-party checkout and payment provider, not on this website. When you buy,
                you give your details (such as name, email address and phone number) to that provider, and they are
                shared with us so that we can:
              </p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>send you the guide and bonus resources by email and WhatsApp,</li>
                <li>help you if you have a problem with access, and</li>
                <li>keep a record of the purchase for accounting and legal reasons.</li>
              </ul>
              <p>
                We never see or store your card, UPI or bank details. The checkout provider’s own privacy policy also
                applies to the information you give them.
              </p>
            </>
          ),
        },
        {
          heading: "When you email us",
          body: <p>If you write to us, we use your email and what you send only to reply and help you.</p>,
        },
        {
          heading: "What we don’t do",
          body: (
            <p>
              We do not sell, rent or trade your personal information. We do not share it with anyone except the
              services needed to take payment and deliver your purchase, or where the law requires it.
            </p>
          ),
        },
        {
          heading: "How long we keep it",
          body: (
            <p>
              We keep purchase details for as long as you have access to the product and as long as needed for tax and
              legal records. Support emails are deleted when they are no longer needed.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              You can ask us to show you, correct or delete the personal information we hold about you, or ask us to
              stop sending you messages, by emailing <SupportEmail />. Some purchase records may have to be kept by
              law.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: <p>If this policy changes, the new version will be posted on this page with a new date.</p>,
        },
      ]}
    />
  );
}
