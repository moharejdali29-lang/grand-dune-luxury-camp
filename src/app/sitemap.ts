import type { MetadataRoute } from "next";
import { getPagePath, locales, pageKeys, siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const homeEntries = locales.map((locale) => ({ url: `${siteUrl}/${locale}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 1 }));
  const pages = locales.flatMap((locale) => pageKeys.map((key) => ({ url: `${siteUrl}${getPagePath(locale, key)}`, lastModified: new Date(), changeFrequency: key.includes("policy") || key === "terms" ? "yearly" as const : "monthly" as const, priority: ["accommodation", "luxury-tents", "royal-suites", "desert-activities", "contact"].includes(key) ? .9 : .7 })));
  return [...homeEntries, ...pages];
}
