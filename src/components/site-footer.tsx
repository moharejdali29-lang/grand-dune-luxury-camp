import Link from "next/link";
import { businessContact, getPagePath, localeNames, locales, pageNames, type Locale } from "@/lib/site";
import { Icon } from "@/components/icons";

export function SiteFooter({ locale, text }: { locale: Locale; text: string }) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <Link href={`/${locale}`} className="brand brand-light"><span className="brand-mark">GD</span><span><strong>Grand Dune</strong><em>Luxury Camp</em></span></Link>
          <p>{text}</p>
          <div className="footer-socials"><a href={businessContact.phoneHref} aria-label={`Call ${businessContact.phoneDisplay}`}><Icon name="phone" size={18} /></a><a href={businessContact.whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp concierge"><Icon name="whatsapp" size={18} /></a><a href={businessContact.emailHref} aria-label={`Email ${businessContact.email}`}><Icon name="mail" size={18} /></a><a href={businessContact.mapUrl} target="_blank" rel="noreferrer" aria-label="Open Grand Dune on Google Maps"><Icon name="pin" size={18} /></a></div>
        </div>
        <div className="footer-column"><h2>Stay</h2><Link href={getPagePath(locale, "accommodation")}>{pageNames[locale].accommodation}</Link><Link href={getPagePath(locale, "luxury-tents")}>{pageNames[locale]["luxury-tents"]}</Link><Link href={getPagePath(locale, "royal-suites")}>{pageNames[locale]["royal-suites"]}</Link><Link href={getPagePath(locale, "amenities")}>{pageNames[locale].amenities}</Link></div>
        <div className="footer-column"><h2>Experience</h2><Link href={getPagePath(locale, "desert-activities")}>{pageNames[locale]["desert-activities"]}</Link><Link href={getPagePath(locale, "camel-trekking")}>{pageNames[locale]["camel-trekking"]}</Link><Link href={getPagePath(locale, "dining-experience")}>{pageNames[locale]["dining-experience"]}</Link><Link href={getPagePath(locale, "travel-guide")}>{pageNames[locale]["travel-guide"]}</Link></div>
        <div className="footer-column"><h2>Plan</h2><Link href={getPagePath(locale, "faq")}>{pageNames[locale].faq}</Link><Link href={getPagePath(locale, "reviews")}>{pageNames[locale].reviews}</Link><Link href={getPagePath(locale, "contact")}>{pageNames[locale].contact}</Link><Link href={getPagePath(locale, "site-map")}>{pageNames[locale]["site-map"]}</Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Grand Dune Luxury Camp · Merzouga, Erg Chebbi, Morocco</span><div><Link href={getPagePath(locale, "privacy-policy")}>{pageNames[locale]["privacy-policy"]}</Link><Link href={getPagePath(locale, "terms")}>{pageNames[locale].terms}</Link><Link href={getPagePath(locale, "cancellation-policy")}>{pageNames[locale]["cancellation-policy"]}</Link></div><span className="footer-language">{locales.map((item) => <Link href={`/${item}`} key={item} aria-label={`Grand Dune ${localeNames[item]}`}>{item.toUpperCase()}</Link>)}</span></div>
    </footer>
  );
}
