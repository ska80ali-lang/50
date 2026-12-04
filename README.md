# 50 Memory Techniques Every Student Should Know — Landing Page

A mobile-first, conversion-focused product landing page for **“50 Memory Techniques Every Student Should Know — The Student’s Memory Mastery Guide”**.

- Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · lucide-react icons
- Statically generated: a single fast HTML page, ready for Vercel
- **No checkout, payment, cart, login or customer forms.** Every “Get the Guide” button links to one configurable URL.

---

## 1. Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Quality checks:

```bash
npm run lint         # ESLint (next/core-web-vitals + TypeScript rules)
npm run typecheck    # tsc --noEmit
npm run build        # production build
npm start            # serve the production build
```

---

## 2. Add the checkout link (one place)

Open **`lib/site-config.ts`** and replace:

```ts
export const CHECKOUT_URL = "#checkout-link-not-added";
```

with your SuperProfile checkout URL, e.g.

```ts
export const CHECKOUT_URL = "https://superprofile.bio/vp/your-product";
```

All five CTA placements (header, hero, package summary, final CTA, mobile sticky bar) read from this constant. Nothing else needs changing.

---

## 3. Pre-launch owner checklist

Everything unconfirmed lives in `lib/site-config.ts` (`siteConfig`). Nothing is guessed.

| # | Item | Where | Current state |
|---|------|-------|---------------|
| 1 | SuperProfile checkout URL | `CHECKOUT_URL` | Placeholder anchor |
| 2 | Product language | `siteConfig.language` | FAQ shows **[Confirm product language]** |
| 3 | Selling price | `siteConfig.price` | **₹299** — shown in hero, package summary, final CTA and mobile bar; `null` hides it |
| 4 | All 6 bonuses in current offer? | `siteConfig.bonusesIncluded` | `true` — set `false` to hide bonus section/claims |
| 5 | Delivery method & timing | `siteConfig.deliveryDetails` | FAQ shows **[Add confirmed delivery instructions]** |
| 6 | Lifetime / limited access | `siteConfig.accessDetails` | FAQ shows **[Confirm access duration]** |
| 7 | Refund policy | `siteConfig.links.refund` | Hidden |
| 8 | Contact / support | `siteConfig.links.contact` | Hidden |
| 9 | Privacy Policy & Terms URLs | `siteConfig.links.privacy / terms` | Hidden |
| 10 | Real cover & preview images | `siteConfig.images.productCover`, `bonuses[].image` | CSS mockups |
| 11 | Brand/store name | `siteConfig.brandName` | “Memory Mastery” |
| 12 | Approved testimonials | — | None included (intentionally) |
| — | Final CTA note | `siteConfig.cta.checkoutNote` | Neutral wording; alternative commented out |
| — | Site URL (canonical/OG/sitemap) | `NEXT_PUBLIC_SITE_URL` env var | `https://example.com` |

If you need to launch before confirming items 2, 5 or 6, set `hideUnconfirmedFaqs: true` to hide those FAQ entries instead of showing bracketed placeholders.

Technical delivery note (`fileSummary`) is hidden; set it to a string (e.g. "4 digital files · 16.09 MB total") to show it under the package CTA.

---

## 4. Replace images (optional)

The page is complete without images — the book cover and the six bonus previews are designed in HTML/CSS.

1. Put files in `public/images/` (see `public/images/README.txt` for suggested names and sizes).
2. Cover: set `siteConfig.images.productCover = "/images/product-cover.png"` (portrait 3:4). Every book mockup on the page switches to the real cover.
3. Bonus previews: in `lib/content.ts`, set `image: "/images/<file>.png"` on the matching bonus.

Images are served through `next/image` (automatic AVIF/WebP, responsive sizes, no layout shift). Use only genuine product imagery — no stock photos of students or fake results.

---

## 5. Deploy to Vercel

**Option A — Git (recommended)**

1. Push this repository to GitHub.
2. In Vercel: **Add New… → Project → Import** the repository.
3. Framework preset is detected as **Next.js**; keep the default build (`next build`) and output settings.
4. Under **Environment Variables** add `NEXT_PUBLIC_SITE_URL` = your final domain (e.g. `https://memorymastery.in`).
5. Click **Deploy**. Every push to the production branch redeploys automatically.

**Option B — CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

Add a custom domain in **Project → Settings → Domains**, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

---

## 6. Project structure

```
app/
  layout.tsx            Fonts, SEO metadata, Open Graph/Twitter tags
  page.tsx              Section order
  globals.css           Tailwind theme tokens, animations, CSS book mockup
  opengraph-image.tsx   Generated 1200×630 social preview image
  icon.svg              Favicon
  robots.ts, sitemap.ts
components/
  Header.tsx            Announcement strip + sticky header
  Hero.tsx              Headline, book mockup, benefits, primary CTA
  ValueStrip.tsx        486 pages · 50 techniques · 7 steps · 6 bonuses
  ProblemSection.tsx    Familiarity vs recall
  MemoryFramework.tsx   The 7-step system (timeline)
  GuideModules.tsx      8 technique categories
  TechniqueFinder.tsx   Interactive “study problem → right tool” (client)
  SubjectCoverage.tsx   Subjects grouped by information type
  BonusResources.tsx    Six bonus cards (+ BonusPreview.tsx CSS previews)
  PackageSummary.tsx    Main guide vs six bonuses, CTA
  AudienceSection.tsx   CBSE / ICSE / JEE / NEET / UPSC / any student
  StudyComparison.tsx   Old loop vs systematic loop + mindset shifts
  FAQ.tsx               FAQ content (+ FAQAccordion.tsx, client)
  FinalCTA.tsx          Closing CTA
  Footer.tsx
  StickyCTA.tsx         Mobile bottom CTA bar (client)
  CTAButton.tsx         The only purchase-button component
  BookMockup.tsx, Logo.tsx, RevealObserver.tsx
lib/
  site-config.ts        ← CHECKOUT_URL and all owner-confirmed settings
  content.ts            Page copy and lists (techniques, bonuses, audiences…)
public/images/          Optional real assets (see README.txt)
```

---

## 7. Notes on behaviour

- **Animations** are CSS + one small IntersectionObserver. With `prefers-reduced-motion`, non-essential motion is removed; without JavaScript, all content is visible.
- **Mobile sticky CTA** appears only after the hero button scrolls away, hides at the final CTA and footer, respects the iOS/Android safe area, and can be dismissed.
- **FAQ** uses real buttons with `aria-expanded`/`aria-controls`, works with keyboard (Tab, Enter, Space) and touch.
- **SEO**: title/description, canonical, Open Graph + Twitter card, generated OG image, robots.txt and sitemap.xml. No Product/Review structured data is emitted (price, availability and reviews are unconfirmed).
- **Analytics**: none installed. Every CTA carries a `data-cta="<location>"` attribute so click tracking can be added later without markup changes.
