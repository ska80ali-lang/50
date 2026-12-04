import type { Metadata } from "next";
import { LegalPage, SupportEmail } from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Refund Policy — ${siteConfig.brandName}`,
  description: `Refund policy for ${siteConfig.productTitle}.`,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      intro={`${siteConfig.productTitle} is a digital product. You get access to the guide and bonus resources immediately after payment, by email and WhatsApp. Because digital files cannot be “returned”, please read this policy before you buy.`}
      sections={[
        {
          heading: "All sales are final",
          body: (
            <p>
              Once access has been delivered, the purchase cannot be cancelled and is not refundable. This includes
              change of mind, not having time to use the guide, or buying it by mistake when access has already been
              delivered.
            </p>
          ),
        },
        {
          heading: "When you will get a full refund",
          body: (
            <>
              <p>We will refund the full amount you paid if:</p>
              <ul className="list-disc space-y-1.5 pl-5">
                <li>you were charged more than once for the same purchase (the duplicate payment is refunded), or</li>
                <li>
                  you did not receive access, you contacted us, and we could not deliver your files within 7 days of
                  your email.
                </li>
              </ul>
            </>
          ),
        },
        {
          heading: "Problems with your files",
          body: (
            <p>
              If a file does not open, a link has expired or something is missing, email us and we will send working
              files again. These issues are fixed by re-delivery rather than a refund.
            </p>
          ),
        },
        {
          heading: "How to ask for help or a refund",
          body: (
            <p>
              Email <SupportEmail /> within 7 days of your purchase. Include the name, email address and phone number
              used at checkout, the date of payment and, if possible, the payment reference or a screenshot. We reply{" "}
              {siteConfig.support.responseTime}.
            </p>
          ),
        },
        {
          heading: "How refunds are paid",
          body: (
            <p>
              Approved refunds are made to the original payment method. Depending on your bank or payment provider, it
              usually takes 5–10 working days to show in your account.
            </p>
          ),
        },
      ]}
    />
  );
}
