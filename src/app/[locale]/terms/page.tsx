import type { Metadata } from "next";
import type { Locale } from "@/types";
import { buildLocalizedMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const safeLocale: Locale = locale === "es" ? "es" : locale === "en" ? "en" : locale === "de" ? "de" : "fi";
  return buildLocalizedMetadata({
    locale: safeLocale,
    title: safeLocale === "es" ? "Términos de uso | Finland Experience" : safeLocale === "en" ? "Terms of Use | Finland Experience" : safeLocale === "de" ? "Nutzungsbedingungen | Finland Experience" : "Käyttöehdot | Finland Experience",
    description: safeLocale === "es" ? "Condiciones generales de uso de Finland Experience y su modelo de servicio." : safeLocale === "en" ? "Finland Experience terms of use and service model." : safeLocale === "de" ? "Nutzungsbedingungen und Servicemodell von Finland Experience." : "Finland Experience -sivuston käyttöehdot ja palvelumalli.",
    path: "terms",
  });
}

const copy = {
  fi: {
    eyebrow: "Finland Experience",
    title: "Käyttöehdot",
    purposeTitle: "Palvelun tarkoitus",
    purpose: "Finland Experience on inspiraatio-, kohde- ja palveluhakemisto. Sivusto esittelee matkakohteita, majoituksia ja elämyksiä sekä ohjaa käyttäjän tarvittaessa ulkoisen palveluntarjoajan omalle sivulle.",
    bookingTitle: "Varaukset ja maksut",
    booking: "Sivusto ei myy tässä palvelussa valmiita matkapaketteja eikä käsittele palveluntarjoajan varauksen maksua omassa checkout-järjestelmässä. Kun käyttäjä siirtyy palveluntarjoajalle, varaus, maksu, peruutukset ja sopimusasiat määräytyvät palveluntarjoajan omien järjestelmien ja ehtojen mukaan.",
    infoTitle: "Tiedot ja hinnat",
    info: "Kohteiden kuvaukset, hinnat, aukioloajat ja saatavuustiedot voivat muuttua. Käyttäjän tulee tarkistaa ajantasaiset tiedot palveluntarjoajalta ennen varausta.",
    linksTitle: "Ulkoiset linkit",
    links: "Sivustolla voi olla linkkejä kolmansien osapuolten verkkosivuille. Näiden sivujen sisältö, saatavuus ja ehdot kuuluvat kyseisten palveluntarjoajien vastuulle.",
    contentTitle: "Sisältö",
    content: "Sivuston tekstejä, kuvia, tunnuksia ja muuta sisältöä saa käyttää vain voimassa olevien oikeuksien ja käyttöehtojen mukaisesti. Kuvien ja palveluntarjoajien materiaalien oikeudet kuuluvat niiden oikeudenhaltijoille.",
    note: "Palvelun tarjoaa tmi Tonin autopalvelu, Salo. Sivusto on hakemisto- ja ohjauspalvelu, ei matkanjärjestäjä: emme myy matkapaketteja emmekä vastaa palveluntarjoajien palveluista, hinnoista tai saatavuudesta. Sponsoroitu sisältö merkitään aina mainokseksi. Näihin ehtoihin sovelletaan Suomen lakia. Yhteydenotot yhteydenottolomakkeella. Laittoman sisällön voi ilmoittaa samalla lomakkeella (DSA-ilmoituskanava).",
  },
  es: {
    eyebrow: "Finland Experience",
    title: "Términos de uso",
    purposeTitle: "Finalidad del servicio",
    purpose: "Finland Experience es una plataforma de inspiración, destinos y servicios. Presenta destinos, alojamientos y experiencias y, cuando corresponde, dirige al usuario al sitio del proveedor externo.",
    bookingTitle: "Reservas y pagos",
    booking: "El sitio no vende paquetes turísticos ni procesa el pago de una reserva del proveedor mediante un checkout propio. Al pasar al proveedor, la reserva, el pago, las cancelaciones y el contrato se rigen por los sistemas y condiciones del propio proveedor.",
    infoTitle: "Información y precios",
    info: "Las descripciones, precios, horarios y disponibilidad pueden cambiar. El usuario debe comprobar la información actual directamente con el proveedor antes de reservar.",
    linksTitle: "Enlaces externos",
    links: "El sitio puede enlazar con páginas de terceros. El contenido, la disponibilidad y las condiciones de esas páginas corresponden a sus respectivos proveedores.",
    contentTitle: "Contenido",
    content: "Los textos, imágenes, marcas y demás contenidos del sitio solo pueden utilizarse de acuerdo con los derechos y condiciones aplicables. Los derechos sobre imágenes y materiales de proveedores pertenecen a sus respectivos titulares.",
    note: "El servicio lo ofrece tmi Tonin autopalvelu, Salo, Finlandia. Es un directorio y servicio de orientación, no un organizador de viajes: no vendemos paquetes ni respondemos de los servicios, precios o disponibilidad de los proveedores. El contenido patrocinado se marca siempre como publicidad. Se aplica la legislación finlandesa. Contacto mediante el formulario; el contenido ilícito puede notificarse por el mismo canal (DSA).",
  },
  en: {
    eyebrow: "Finland Experience",
    title: "Terms of Use",
    purposeTitle: "Purpose of the service",
    purpose: "Finland Experience is an inspiration, destination and services platform. It presents destinations, accommodation and experiences and, where applicable, directs users to an external provider website.",
    bookingTitle: "Bookings and payments",
    booking: "The site does not sell package tours or process payment for a provider booking through its own checkout. Once a user moves to the provider, booking, payment, cancellations and contractual matters are governed by the provider's own systems and terms.",
    infoTitle: "Information and prices",
    info: "Descriptions, prices, opening hours and availability may change. Users should confirm current information directly with the provider before booking.",
    linksTitle: "External links",
    links: "The site may link to third-party websites. The content, availability and terms of those websites are the responsibility of their respective providers.",
    contentTitle: "Content",
    content: "Site text, images, branding and other content may only be used in accordance with applicable rights and terms. Rights in images and provider materials remain with their respective rights holders.",
    note: "The service is provided by tmi Tonin autopalvelu, Salo, Finland. It is a directory and referral service, not a tour operator: we do not sell package travel and are not responsible for providers’ services, prices or availability. Sponsored content is always labelled as advertising. Finnish law applies. Contact us via the contact form; illegal content can be reported through the same channel (DSA notice mechanism).",
  },
  de: {
    eyebrow: "Finland Experience",
    title: "Nutzungsbedingungen",
    purposeTitle: "Zweck des Dienstes",
    purpose: "Finland Experience ist eine Plattform für Inspiration, Reiseziele und Angebote. Sie stellt Reiseziele, Unterkünfte und Erlebnisse vor und leitet Nutzer gegebenenfalls zur Website eines externen Anbieters weiter.",
    bookingTitle: "Buchungen und Zahlungen",
    booking: "Die Website verkauft keine Pauschalreisen und wickelt die Zahlung für eine Anbieterbuchung nicht über eine eigene Kaufabwicklung ab. Sobald ein Nutzer zum Anbieter wechselt, gelten für Buchung, Zahlung, Stornierungen und Vertragsangelegenheiten die eigenen Systeme und Bedingungen des Anbieters.",
    infoTitle: "Informationen und Preise",
    info: "Beschreibungen, Preise, Öffnungszeiten und Verfügbarkeiten können sich ändern. Nutzer sollten aktuelle Informationen vor der Buchung direkt beim Anbieter bestätigen.",
    linksTitle: "Externe Links",
    links: "Die Website kann auf Websites Dritter verlinken. Inhalt, Verfügbarkeit und Bedingungen dieser Websites liegen in der Verantwortung der jeweiligen Anbieter.",
    contentTitle: "Inhalte",
    content: "Texte, Bilder, Marken und andere Inhalte der Website dürfen nur im Einklang mit den geltenden Rechten und Bedingungen verwendet werden. Rechte an Bildern und Anbietermaterialien verbleiben bei den jeweiligen Rechteinhabern.",
    note: "Der Dienst wird von tmi Tonin autopalvelu, Salo, Finnland, angeboten. Es handelt sich um ein Verzeichnis- und Vermittlungsangebot, keinen Reiseveranstalter: Wir verkaufen keine Pauschalreisen und haften nicht für Leistungen, Preise oder Verfügbarkeit der Anbieter. Gesponserte Inhalte werden immer als Werbung gekennzeichnet. Es gilt finnisches Recht. Kontakt über das Kontaktformular; rechtswidrige Inhalte können über denselben Kanal gemeldet werden (DSA).",
  },
} as const;

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale === "es" ? "es" : rawLocale === "en" ? "en" : rawLocale === "de" ? "de" : "fi";
  const t = copy[locale];
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">{t.eyebrow}</p>
      <h1 className="mt-2 text-4xl font-bold text-brand-950">{t.title}</h1>
      <div className="mt-8 space-y-6 text-base leading-8 text-slate-700">
        <section><h2 className="text-xl font-bold text-brand-950">{t.purposeTitle}</h2><p className="mt-2">{t.purpose}</p></section>
        <section><h2 className="text-xl font-bold text-brand-950">{t.bookingTitle}</h2><p className="mt-2">{t.booking}</p></section>
        <section><h2 className="text-xl font-bold text-brand-950">{t.infoTitle}</h2><p className="mt-2">{t.info}</p></section>
        <section><h2 className="text-xl font-bold text-brand-950">{t.linksTitle}</h2><p className="mt-2">{t.links}</p></section>
        <section><h2 className="text-xl font-bold text-brand-950">{t.contentTitle}</h2><p className="mt-2">{t.content}</p></section>
        <p className="rounded-2xl bg-amber-50 p-5 text-sm leading-7 text-amber-900">{t.note}</p>
      </div>
    </div>
  );
}
