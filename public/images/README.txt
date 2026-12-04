PRODUCT IMAGES — OPTIONAL
=========================

The page ships with designed CSS mockups, so it looks complete with NO images.
Add real assets here when you have them, then point the config at them.

Recommended files (PNG or WebP; WebP/AVIF are generated automatically by Next.js):

  product-cover.png            Front cover, portrait 3:4, ~1200x1600.
                               -> set siteConfig.images.productCover = "/images/product-cover.png"
                                  in lib/site-config.ts. Replaces the CSS cover on every book mockup.

  memory-cheat-sheet.png       Bonus 1 preview  \
  formula-memory-sheet.png     Bonus 2 preview   |
  date-fact-memory-sheet.png   Bonus 3 preview   |  -> set `image: "/images/<file>"` on the
  active-recall-questions.png  Bonus 4 preview   |     matching bonus in lib/content.ts
  30-day-calendar.png          Bonus 5 preview   |     (landscape ~1200x800, transparent or light bg)
  emergency-revision-plan.png  Bonus 6 preview  /

Rules
- Use genuine product pages/covers only. No stock photos of students, no fake reviews or results.
- Keep text on the cover readable; the mockup shows the full cover without cropping (3:4).
