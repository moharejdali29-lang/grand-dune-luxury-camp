import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Grand Dune Luxury Camp | Merzouga, Morocco", template: "%s | Grand Dune Luxury Camp" },
  description: "Grand Dune Luxury Camp is a private luxury desert camp in Merzouga, Morocco. Stay in luxury tents and Royal Suites, ride camels across Erg Chebbi and dine beneath the Sahara stars.",
  keywords: ["Grand Dune Luxury Camp", "luxury desert camp Merzouga", "luxury camp Morocco", "luxury Sahara camp", "luxury glamping Morocco", "luxury desert camp Erg Chebbi", "camel trek Merzouga", "romantic desert Morocco"],
  authors: [{ name: "Grand Dune Luxury Camp" }],
  creator: "Grand Dune Luxury Camp",
  category: "travel and hospitality",
  alternates: { canonical: "/en", languages: { "en-US": "/en", "fr-FR": "/fr", "es-ES": "/es", "de-DE": "/de", "it-IT": "/it", "pt-PT": "/pt", "nl-NL": "/nl", "ar-MA": "/ar", "ja-JP": "/ja", "x-default": "/en" } },
  openGraph: { type: "website", url: `${siteUrl}/en`, siteName: "Grand Dune Luxury Camp", title: "Your desert, beautifully lived | Grand Dune Luxury Camp", description: "A private luxury desert camp in Merzouga, Morocco, on the edge of Erg Chebbi.", images: [{ url: "/images/original/camp-night.jpeg", width: 1600, height: 1067, alt: "Grand Dune Luxury Camp beneath the Sahara sky" }], locale: "en_US" },
  twitter: { card: "summary_large_image", title: "Grand Dune Luxury Camp | Merzouga", description: "Private luxury tents, Royal Suites and unforgettable Sahara experiences in Morocco.", images: ["/images/original/camp-night.jpeg"] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#17211e" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
