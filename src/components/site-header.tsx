"use client";

import Link from "next/link";
import { useState } from "react";
import { businessContact, getPagePath, localeFlags, localeNames, locales, navigation, uiCopy, type Locale, type PageKey } from "@/lib/site";
import { Icon } from "@/components/icons";

export function SiteHeader({ locale, currentPage }: { locale: Locale; currentPage?: PageKey }) {
  const [open, setOpen] = useState(false);
  const homePath = `/${locale}`;
  const navigateToLocale = (nextLocale: Locale) => {
    const nextPath = currentPage ? getPagePath(nextLocale, currentPage) : `/${nextLocale}`;
    window.location.assign(nextPath);
  };

  return (
    <header className="site-header" data-open={open}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="topline">
        <span>Private luxury desert camp · Merzouga, Morocco</span>
        <div className="topline-actions"><a href={businessContact.phoneHref}><Icon name="phone" size={14} /> Call · {businessContact.phoneDisplay}</a><a href={businessContact.whatsappHref} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={14} /> WhatsApp · {businessContact.phoneDisplay}</a></div>
      </div>
      <div className="nav-wrap container">
        <Link href={homePath} className="brand" aria-label="Grand Dune Luxury Camp home" onClick={() => setOpen(false)}>
          <span className="brand-mark">GD</span>
          <span><strong>Grand Dune</strong><em>Luxury Camp</em></span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? "Close navigation" : "Open navigation"} onClick={() => setOpen((value) => !value)}>
          <Icon name={open ? "x" : "menu"} size={22} />
        </button>
        <nav id="primary-navigation" className="primary-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link key={item.key} href={getPagePath(locale, item.key)} className={currentPage === item.key ? "active" : ""} onClick={() => setOpen(false)}>{item.en}</Link>
          ))}
          <Link href={getPagePath(locale, "about")} onClick={() => setOpen(false)}>Our story</Link>
          <Link href={getPagePath(locale, "contact")} className="nav-book" onClick={() => setOpen(false)}>Book your stay <Icon name="arrow" size={15} /></Link>
          <label className="language-select">
            <span className="sr-only">Choose language</span>
            <span className="language-code">{localeFlags[locale]}</span>
            <select value={locale} onChange={(event) => navigateToLocale(event.target.value as Locale)} aria-label="Choose language">
              {locales.map((item) => <option value={item} key={item}>{localeFlags[item]} · {localeNames[item]}</option>)}
            </select>
            <Icon name="chevron" size={13} />
          </label>
        </nav>
      </div>
    </header>
  );
}
