import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl.replace(/\/$/, "");
  const legal = [siteConfig.links.privacy, siteConfig.links.terms, siteConfig.links.refund].filter(
    (p): p is string => Boolean(p && p.startsWith("/")),
  );
  return [
    { url: base, changeFrequency: "monthly", priority: 1 },
    ...legal.map((p) => ({ url: `${base}${p}`, changeFrequency: "yearly" as const, priority: 0.3 })),
  ];
}
