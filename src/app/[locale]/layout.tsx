import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { locales, localeDirection, type Locale } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: { children: ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!locales.includes(locale as Locale)) notFound();
  return <div lang={locale} dir={localeDirection(locale as Locale)}>{children}</div>;
}
