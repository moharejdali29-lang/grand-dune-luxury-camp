import type { Metadata } from "next";
import { HomePage } from "@/components/home-page";
import { locales, siteUrl, uiCopy, type Locale } from "@/lib/site";

export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = (locales.includes(rawLocale as Locale) ? rawLocale : "en") as Locale;
  const ui = uiCopy[locale];
  return {
    title: locale === "en" ? "Grand Dune Luxury Camp | Luxury Desert Camp in Merzouga, Morocco" : `${ui.heroTitle} | Grand Dune Luxury Camp`,
    description: ui.heroText,
    alternates: { canonical: `${siteUrl}/${locale}`, languages: Object.fromEntries(locales.map((item) => [item, `${siteUrl}/${item}`]).concat([["x-default", `${siteUrl}/en`]])) },
    openGraph: { title: `${ui.heroTitle} | Grand Dune Luxury Camp`, description: ui.heroText, url: `${siteUrl}/${locale}`, locale, images: [{ url: "/images/original/camp-night.jpeg", width: 1600, height: 1067, alt: ui.heroTitle }] },
  };
}

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = (locales.includes(rawLocale as Locale) ? rawLocale : "en") as Locale;
  return <HomePage locale={locale} />;
}
