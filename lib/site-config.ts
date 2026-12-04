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
export const CHECKOUT_URL = "#checkout-link-not-added";

export const isCheckoutConfigured = !CHECKOUT_URL.startsWith("#");

export const siteConfig = {
  /** Brand/store name shown in the header and footer. TODO(owner): confirm. */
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
    checkoutNote: "Continue to checkout to complete your purchase.",
    // checkoutNote: "Secure checkout and product access are handled on the checkout page.",
  },

  /**
   * Optional real assets. Leave `null` to use the built-in CSS mockups.
   * Put files in /public/images and set e.g. "/images/product-cover.png".
   */
  images: {
    /** Front cover, portrait, ideally ~1200×1600. Replaces the CSS book cover. */
    productCover: null as string | null,
    productCoverAlt:
      "Front cover of 50 Memory Techniques Every Student Should Know — The Student’s Memory Mastery Guide",
  },

  /**
   * Selling price shown in the hero, package summary, final CTA and mobile bar.
   * Keep it identical to the price on the checkout page. Set to null to hide it everywhere.
   */
  price: "₹299" as string | null,

  /** e.g. "English", "Hindi", "Bilingual (English + Hindi)". TODO(owner): confirm. */
  language: null as string | null,

  /** e.g. "Your files are delivered by email right after purchase." TODO(owner): confirm. */
  deliveryDetails: null as string | null,

  /** e.g. "Yes — download once and keep the files." TODO(owner): confirm, or leave null. */
  accessDetails: null as string | null,

  /** TODO(owner): confirm all six bonuses are part of the current offer. */
  bonusesIncluded: true,

  /**
   * Hide FAQ items whose answers are still unconfirmed (instead of showing
   * a bracketed owner placeholder). Set to true if you launch before confirming.
   */
  hideUnconfirmedFaqs: false,

  /** Technical delivery info from the current product listing. Set to null to hide. */
  fileSummary: null as string | null, // e.g. "4 digital files · 16.09 MB total"

  /** Policy/contact links — only rendered when provided. TODO(owner): supply. */
  links: {
    privacy: null as string | null,
    terms: null as string | null,
    refund: null as string | null,
    contact: null as string | null,
  },

  copyrightYear: new Date().getFullYear(),
};
