import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content-page";
import { getLocalizedDescription, getLocalizedPageName, getPageKey, getPagePath, locales, pageKeys, siteUrl, type Locale } from "@/lib/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return locales.flatMap((locale) => pageKeys.map((key) => ({ locale, slug: getPagePath(locale, key).split("/").pop()! })));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  if (!locales.includes(rawLocale as Locale)) return {};
  const locale = rawLocale as Locale;
  const pageKey = getPageKey(locale, slug);
  if (!pageKey) return {};
  const title = getLocalizedPageName(locale, pageKey);
  const description = getLocalizedDescription(locale, pageKey);
  const languages = Object.fromEntries(locales.map((item) => [item, `${siteUrl}${getPagePath(item, pageKey)}`]));
  return { title: `${title} | Luxury Desert Camp Merzouga`, description, alternates: { canonical: `${siteUrl}${getPagePath(locale, pageKey)}`, languages: { ...languages, "x-default": `${siteUrl}${getPagePath("en", pageKey)}` } }, openGraph: { type: "article", title: `${title} | Grand Dune Luxury Camp`, description, url: `${siteUrl}${getPagePath(locale, pageKey)}`, images: [{ url: "/images/original/camp-night.jpeg", width: 1600, height: 1067, alt: title }] }, twitter: { card: "summary_large_image", title, description, images: ["/images/original/camp-night.jpeg"] } };
}

export default async function LocalizedContentPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  if (!locales.includes(rawLocale as Locale)) notFound();
  const locale = rawLocale as Locale;
  const pageKey = getPageKey(locale, slug);
  if (!pageKey) notFound();
  return <ContentPage locale={locale} pageKey={pageKey} />;
}
