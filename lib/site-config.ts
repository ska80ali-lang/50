/**
 * ============================================================
 *  SITE CONFIGURATION — the ONE place to edit launch details
 * ============================================================
 *
 * Everything the owner still needs to confirm lives here.
 * Values set to `null` are treated as "not confirmed yet":
 * the page either hides the related UI or shows a clearly
 * bracketed placeholder (see README → "Pre-launch checklist").
 */

/**
 * TODO(owner): Replace with the final SuperProfile checkout URL,
 * e.g. "https://superprofile.bio/vp/your-product-id".
 *
 * Every "Get the Guide" button on the page reads from this single
 * constant. While it starts with "#", buttons stay on this page
 * (a harmless placeholder anchor) — no checkout or payment happens here.
 */
export const CHECKOUT_URL =
  "https://superprofile.bio/vp/50-memory-techniques-every-student-should-know---6-bonus-study-tools?checkout=true";

export const isCheckoutConfigured = !CHECKOUT_URL.startsWith("#");

export const siteConfig = {
  /** Brand/store name shown in the header and footer. */
  brandName: "Memory Mastery",

  productTitle: "50 Memory Techniques Every Student Should Know",
  productSubtitle: "The Student’s Memory Mastery Guide",

  /**
   * Public URL of the deployed site. Used for canonical/OG/sitemap.
   * Uses NEXT_PUBLIC_SITE_URL if set, otherwise Vercel's production domain automatically.
   */
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://memorymastery.vercel.app"),

  cta: {
    primary: "Get the Guide",
    secondary: "Explore What’s Inside",
    /** Shown under the final CTA. Switch once SuperProfile is confirmed as checkout + delivery provider. */
    checkoutNote: "Instant access by email & WhatsApp · Lifetime access",
    // checkoutNote: "Secure checkout and product access are handled on the checkout page.",
  },

  /**
   * Optional real assets. Leave `null` to use the built-in CSS mockups.
   * Put files in /public/images and set e.g. "/images/product-cover.png".
   */
  images: {
    /** Front cover, portrait, ideally ~1200×1600. Replaces the CSS book cover. */
    productCover: "/images/product-cover.webp" as string | null,
    /** true when the cover file is already a 3D book mockup (transparent PNG/WebP), so it is shown as-is. */
    coverIsMockup: true,
    /** Pixel size of the cover file (used to keep its shape and avoid layout shift). */
    coverSize: { width: 900, height: 1289 },
    productCoverAlt:
      "Front cover of 50 Memory Techniques Every Student Should Know — The Student’s Memory Mastery Guide",
  },

  /**
   * Selling price shown in the hero, package summary, final CTA and mobile bar.
   * Keep it identical to the price on the checkout page. Set to null to hide it everywhere.
   */
  price: "₹199" as string | null,

  /** Language shown in the FAQ. */
  language: "The guide is available in both English and Hindi." as string | null,

  /** How buyers receive the product (FAQ). */
  deliveryDetails:
    "You get instant access right after payment — the guide and bonus resources are sent to you by email and WhatsApp." as
      | string
      | null,

  /** Access duration (FAQ). */
  accessDetails: "Yes — you get lifetime access." as string | null,

  /** Support contact shown in the FAQ, footer and policy pages. */
  support: {
    email: "ska80ali@gmail.com",
    responseTime: "within 24 hours",
  },

  /** TODO(owner): confirm all six bonuses are part of the current offer. */
  bonusesIncluded: true,

  /**
   * Hide FAQ items whose answers are still unconfirmed (instead of showing
   * a bracketed owner placeholder). Set to true if you launch before confirming.
   */
  hideUnconfirmedFaqs: false,

  /** Technical delivery info from the current product listing. Set to null to hide. */
  fileSummary: null as string | null, // e.g. "4 digital files · 16.09 MB total"

  /** Policy/contact links shown in the footer. Set any to null to hide it. */
  links: {
    privacy: "/privacy-policy" as string | null,
    terms: "/terms" as string | null,
    refund: "/refund-policy" as string | null,
    contact: "mailto:ska80ali@gmail.com" as string | null,
  },

  /** Shown as "Last updated" on the policy pages. */
  policiesUpdated: "4 December 2026",

  copyrightYear: new Date().getFullYear(),
};
