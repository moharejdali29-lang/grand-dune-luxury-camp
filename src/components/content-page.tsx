import Image from "next/image";
import Link from "next/link";
import { BookingForm } from "@/components/booking-form";
import { Icon, type IconName } from "@/components/icons";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { businessContact, experiences, faqs, getPagePath, getLocalizedDescription, getLocalizedPageName, pageKeys, pageSections, reviews, rooms, uiCopy, type Locale, type PageKey } from "@/lib/site";
import { blogIdeas } from "@/lib/blog";

function PageSchema({ locale, pageKey, title, description }: { locale: Locale; pageKey: PageKey; title: string; description: string }) {
  const baseUrl = "https://grandduneluxurycampcom.lovable.app";
  const breadcrumb = [{ "@type": "ListItem", position: 1, name: "Grand Dune Luxury Camp", item: `${baseUrl}/${locale}` }, { "@type": "ListItem", position: 2, name: title, item: `${baseUrl}${getPagePath(locale, pageKey)}` }];
  const data: Record<string, unknown>[] = [
    { "@context": "https://schema.org", "@type": "WebPage", name: title, description, url: `${baseUrl}${getPagePath(locale, pageKey)}`, inLanguage: locale, isPartOf: { "@type": "WebSite", name: "Grand Dune Luxury Camp", url: baseUrl }, breadcrumb: { "@type": "BreadcrumbList", itemListElement: breadcrumb } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: breadcrumb },
  ];
  if (pageKey === "faq") data.push({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) });
  if (["luxury-tents", "royal-suites", "accommodation"].includes(pageKey)) data.push({ "@context": "https://schema.org", "@type": "ItemList", name: "Luxury accommodation at Grand Dune Luxury Camp", itemListElement: rooms.map((room, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Room", name: room.name, description: room.description, image: `https://grandduneluxurycampcom.lovable.app${room.image}`, occupancy: { "@type": "QuantitativeValue", maxValue: room.guests }, amenityFeature: room.features.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })) } })) });
  return <JsonLd data={data} />;
}

function RoomCards({ locale }: { locale: Locale }) {
  const ui = uiCopy[locale];
  return <div className="page-rooms-grid">{rooms.map((room) => <article className="room-card" id={room.key} key={room.key}><div className="room-image"><Image src={room.image} alt={`${room.name} at Grand Dune Luxury Camp in Merzouga`} fill sizes="(max-width: 780px) 100vw, 40vw" /><span className="room-capacity"><Icon name="bed" size={14} /> {room.guests} {ui.guests}</span></div><div className="room-body"><p className="eyebrow">{room.key === "royal" ? "Signature stay" : "Private tent"}</p><h3>{room.name}</h3><p>{room.description}</p><ul className="feature-list">{room.features.map((feature) => <li key={feature}><Icon name="check" size={14} /> {feature}</li>)}</ul><div className="room-footer"><span><small>{ui.from}</small><strong>€{room.price}</strong><small>{ui.perNight}</small></span><Link className="button button-outline" href={`${getPagePath(locale, "contact")}#booking-title`}>Book Now</Link></div></div></article>)}</div>;
}

function SpecialBody({ locale, pageKey }: { locale: Locale; pageKey: PageKey }) {
  if (["luxury-tents", "royal-suites", "accommodation"].includes(pageKey)) return <><section className="page-rooms"><RoomCards locale={locale} /></section><PageCallout locale={locale} title="Your tent is waiting in the dunes" text="Share your dates and we will confirm availability, current rates and the details of your arrival." /></>;
  if (pageKey === "desert-activities") return <><section className="page-experiences">{experiences.map((experience) => <Link className="experience-card" href={getPagePath(locale, experience.key)} key={experience.key}><span className="experience-icon"><Icon name={experience.icon as IconName} size={23} /></span><h3>{experience.title}</h3><p>{experience.text}</p><span className="card-arrow"><Icon name="arrow" size={16} /></span></Link>)}</section><PageCallout locale={locale} title="Build your desert day" text="Our local team will combine the right pace, light and landscape for your stay." /></>;
  if (pageKey === "gallery") return <><section className="page-gallery"><div className="gallery-image"><Image src="/images/original/camp-night.jpeg" alt="Grand Dune Luxury Camp glowing beneath the Sahara night sky" fill sizes="(max-width: 780px) 100vw, 60vw" /></div><div className="gallery-image"><Image src="/images/original/tent-double-view.jpeg" alt="Royal luxury desert suite with a king bed and a view of the dunes" fill sizes="(max-width: 780px) 100vw, 40vw" /></div><div className="gallery-image"><Image src="/images/original/dunes-terrace.jpeg" alt="Morning tea served under Moorish arches facing the Erg Chebbi dunes" fill sizes="(max-width: 780px) 100vw, 40vw" /></div><div className="gallery-image"><Image src="/images/original/tent-family-beds.jpeg" alt="Warmly lit family luxury tent interior at Grand Dune Luxury Camp" fill sizes="(max-width: 780px) 100vw, 40vw" /></div></section><PageCallout locale={locale} title="See it in person" text="The light is different every day. Ask our concierge about the best season for your desert story." /></>;
  if (pageKey === "reviews") return <><section className="review-grid">{reviews.map((review) => <figure className="review-card" key={review.name}><Icon name="quote" size={28} /><blockquote>“{review.quote}”</blockquote><figcaption><strong>{review.name}</strong><span>{review.origin} · {review.stay}</span></figcaption></figure>)}</section><PageCallout locale={locale} title="Make your own memory" text="Tell us what brings you to Morocco and we will make the desert part of the story." /></>;
  if (pageKey === "faq") return <><section className="faq-list">{faqs.map((faq) => <details key={faq.question}><summary>{faq.question}<Icon name="chevron" size={18} /></summary><p>{faq.answer}</p></details>)}</section><PageCallout locale={locale} title="Still wondering?" text="Our WhatsApp concierge is here to answer practical questions before you arrive." /></>;
  if (pageKey === "contact") return <><section className="page-contact-grid"><div className="page-contact-info"><a href={businessContact.phoneHref}><Icon name="phone" size={21} /><span><strong>Call</strong><small>{businessContact.phoneDisplay}</small></span></a><a href={businessContact.whatsappHref} target="_blank" rel="noreferrer"><Icon name="whatsapp" size={21} /><span><strong>WhatsApp</strong><small>{businessContact.phoneDisplay}</small></span></a><a href={businessContact.emailHref}><Icon name="mail" size={21} /><span><strong>Email</strong><small>{businessContact.email}</small></span></a><a href={businessContact.mapUrl} target="_blank" rel="noreferrer"><Icon name="pin" size={21} /><span><strong>Google Maps</strong><small>{businessContact.mapLabel}</small></span></a><div><strong>Arrivals</strong><small>We coordinate the final desert transfer from the meeting point.</small></div><div className="contact-map"><iframe title="Map of Merzouga, Erg Chebbi Desert, Morocco" src={businessContact.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></div><div className="booking-card"><BookingForm /></div></section></>;
  if (pageKey === "site-map") return <section className="site-map-grid">{pageKeys.filter((key) => key !== "site-map").map((key) => <Link href={getPagePath(locale, key)} key={key}>{getLocalizedPageName(locale, key)} <Icon name="arrow" size={14} /></Link>)}</section>;
  return <>{pageSections[pageKey].map((section, index) => <section key={section.heading}><p className="section-kicker">{String(index + 1).padStart(2, "0")} · Grand Dune</p><h2>{section.heading}</h2><p>{section.text}</p></section>)}<RelatedLinks locale={locale} pageKey={pageKey} /><PageCallout locale={locale} title="Let the desert take its time" text="Check your dates and let our concierge shape a stay around the moments you want to remember." /></>;
}

function RelatedLinks({ locale, pageKey }: { locale: Locale; pageKey: PageKey }) {
  const links = pageKey.includes("camel") || pageKey.includes("quad") || pageKey.includes("sand") || pageKey.includes("four") ? ["desert-activities", "travel-guide", "contact"] as PageKey[] : pageKey.includes("romantic") || pageKey.includes("family") ? ["accommodation", "dining-experience", "contact"] as PageKey[] : ["accommodation", "desert-activities", "dining-experience"] as PageKey[];
  return <div className="related-links"><p className="section-kicker">Continue exploring</p><div className="site-map-grid">{links.map((key) => <Link href={getPagePath(locale, key)} key={key}>{getLocalizedPageName(locale, key)} <Icon name="arrow" size={14} /></Link>)}</div></div>;
}

function PageCallout({ locale, title, text }: { locale: Locale; title: string; text: string }) {
  return <div className="page-cta"><div><h2>{title}</h2><p>{text}</p></div><Link className="button button-light" href={getPagePath(locale, "contact")}>{uiCopy[locale].inquire} <Icon name="arrow" size={16} /></Link></div>;
}

export function ContentPage({ locale, pageKey }: { locale: Locale; pageKey: PageKey }) {
  const title = getLocalizedPageName(locale, pageKey);
  const description = getLocalizedDescription(locale, pageKey);
  const ui = uiCopy[locale];
  return <>
    <PageSchema locale={locale} pageKey={pageKey} title={title} description={description} />
    <SiteHeader locale={locale} currentPage={pageKey} />
    <main id="main-content">
      <header className="page-hero"><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href={`/${locale}`}>Grand Dune</Link><span>/</span><span aria-current="page">{title}</span></nav><p className="eyebrow">{pageKey === "travel-guide" || pageKey === "things-to-do-in-merzouga" ? "Merzouga · Morocco" : "Grand Dune Luxury Camp"}</p><h1>{title}</h1><p>{description}</p></div></header>
      <div className="section"><div className="container content-layout"><article className="content-main"><SpecialBody locale={locale} pageKey={pageKey} /></article><aside className="content-sidebar"><h2>Explore the camp</h2><Link href={getPagePath(locale, "accommodation")}>{ui.stay}<Icon name="arrow" size={14} /></Link><Link href={getPagePath(locale, "desert-activities")}>{ui.experiences}<Icon name="arrow" size={14} /></Link><Link href={getPagePath(locale, "dining-experience")}>{ui.dining}<Icon name="arrow" size={14} /></Link><Link href={getPagePath(locale, "travel-guide")}>{ui.discover}<Icon name="arrow" size={14} /></Link><Link href={getPagePath(locale, "contact")}>{ui.inquire}<Icon name="arrow" size={14} /></Link></aside></div></div>
    </main>
    <SiteFooter locale={locale} text={ui.footerText} />
  </>;
}
