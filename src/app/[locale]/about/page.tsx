import type { Metadata } from "next";
import Link from "next/link";
import type { Locale } from "@/types";
import { buildLocalizedMetadata } from "@/lib/seo";

// About / Editorial Standards. Honest operator disclosure: the site is run
// by a sole trader (tmi Tonin autopalvelu, Salo), not by a destination
// marketing organisation. Booking always happens with the local provider.
const copy = {
  fi: {
    title: "Tietoa sivustosta ja toimitukselliset periaatteet | Finland Experience",
    description: "Kuka Finland Experience -sivustoa ylläpitää, miten tiedot ja hinnat tarkistetaan, miten kuvat merkitään ja miten korjauspyynnöt tehdään.",
    eyebrow: "Finland Experience",
    heading: "Tietoa sivustosta ja toimitukselliset periaatteet",
    intro: "Finland Experience on monikielinen matkailuopas ja hakemisto, joka esittelee kohteita, majoituksia, elämyksiä ja tapahtumia erityisesti Varsinais-Suomessa ja rannikolla. Sivuston tarkoitus on auttaa matkailijaa löytämään paikalliset palvelut ja siirtymään varaamaan suoraan palveluntarjoajalta.",
    whoTitle: "Kuka sivustoa ylläpitää?",
    who: "Sivustoa ylläpitää toiminimi tmi Tonin autopalvelu (Toni Jukka), Salo, Suomi. Kyseessä on yhden yrittäjän ylläpitämä palvelu, ei alueellinen matkailuorganisaatio eikä viranomainen. Sama toimija on sivuston rekisterinpitäjä; tietosuojasta kerrotaan tietosuojasivulla.",
    checkTitle: "Miten tiedot tarkistetaan?",
    check: "Kohteet ja palveluntarjoajat kootaan palveluntarjoajien omilta sivuilta ja virallisista alueellisista hakemistoista. Tietoja tarkistetaan ennen julkaisua ja päivitetään, kun muutoksia havaitaan; tapahtumat tarkistetaan järjestäjien sivuilta. Aukiolo, saatavuus ja ohjelmat voivat silti muuttua, joten ne vahvistetaan aina palveluntarjoajan tai järjestäjän omalta sivulta ennen matkaa. Reitit merkitään kuratoiduiksi tai suuntaa-antaviksi sen mukaan, ovatko pysähdykset tarkistetun katalogin piirissä.",
    priceTitle: "Hinnat ja lähteet",
    price: "Numeerinen hinta näytetään vain, kun se on tarkistettu palveluntarjoajan omalta sivulta; silloin hinnan yhteydessä näkyvät tarkistuspäivä ja lähde. Muuten sivusto kehottaa tarkistamaan hinnan palveluntarjoajalta sen sijaan, että näyttäisi varmistamattoman luvun. Hinnat voivat muuttua tarkistuksen jälkeen, ja sitova hinta on aina palveluntarjoajan oma.",
    imageTitle: "Kuvat",
    image: "Palveluntarjoajan oma kuva merkitään hänen kuvakseen ja kuvan lähde kirjataan kuvatietosivulle. Jos kohteesta ei ole varmistettua omaa kuvaa, käytetään neutraalia yleiskuvaa, joka merkitään yleiskuvaksi – toisen paikan kuvaa ei esitetä kohteen omana.",
    salesTitle: "Ei matkapakettimyyntiä",
    sales: "Finland Experience ei myy matkapaketteja eikä ota varauksia tai maksuja vastaan. Sivusto on hakemisto- ja ohjauspalvelu: varaus, maksu ja sopimus tehdään aina suoraan paikallisen palveluntarjoajan kanssa hänen omassa palvelussaan ja ehdoillaan. Sponsoroitu sisältö merkitään aina mainokseksi.",
    fixTitle: "Korjauspyynnöt",
    fix: "Jos huomaat virheen, vanhentuneen tiedon tai kuvan, joka ei kuulu kohteeseen, lähetä korjauspyyntö yhteydenottolomakkeella. Kerro sivun osoite ja mikä tieto pitäisi korjata; palveluntarjoajat voivat pyytää omien tietojensa päivitystä samalla lomakkeella.",
    contact: "Yhteydenottolomake",
    credits: "Kuvatiedot",
    privacy: "Tietosuoja",
    terms: "Käyttöehdot",
  },
  en: {
    title: "About and Editorial Standards | Finland Experience",
    description: "Who runs Finland Experience, how listings and prices are checked, how images are labelled and how to request a correction.",
    eyebrow: "Finland Experience",
    heading: "About and Editorial Standards",
    intro: "Finland Experience is a multilingual travel guide and directory presenting destinations, stays, experiences and events, especially in Southwest Finland and on the coast. Its purpose is to help travellers find local services and book directly with the provider.",
    whoTitle: "Who runs this site?",
    who: "The site is run by the sole trader tmi Tonin autopalvelu (Toni Jukka), Salo, Finland. It is a service maintained by one entrepreneur, not a regional tourism organisation or a public authority. The same operator is the site's data controller; see the privacy page for details.",
    checkTitle: "How is information checked?",
    check: "Destinations and providers are gathered from providers' own pages and official regional directories. Details are checked before publication and updated when changes are noticed; events are checked on organisers' pages. Opening hours, availability and programmes can still change, so always confirm them on the provider's or organiser's own page before travelling. Routes are labelled curated or indicative depending on whether their stops are covered by the checked catalogue.",
    priceTitle: "Prices and sources",
    price: "A numeric price is shown only when it has been checked on the provider's own page; the check date and source are then shown with the price. Otherwise the site asks you to check the price with the provider instead of showing an unverified figure. Prices may change after checking, and the binding price is always the provider's own.",
    imageTitle: "Images",
    image: "A provider's own photo is labelled as theirs and its source is recorded on the photo credits page. If no verified own photo exists for a place, a neutral generic illustration is used and labelled as generic – another place's photo is never presented as the place's own.",
    salesTitle: "No package travel sales",
    sales: "Finland Experience does not sell package travel and takes no bookings or payments. The site is a directory and referral service: booking, payment and the contract are always made directly with the local provider in their own service and on their terms. Sponsored content is always labelled as advertising.",
    fixTitle: "Correction requests",
    fix: "If you spot an error, outdated information or a photo that does not belong to a place, send a correction request via the contact form. Include the page address and what should be corrected; providers can request updates to their own details through the same form.",
    contact: "Contact form",
    credits: "Photo credits",
    privacy: "Privacy",
    terms: "Terms",
  },
  es: {
    title: "Acerca de y criterios editoriales | Finland Experience",
    description: "Quién mantiene Finland Experience, cómo se comprueban datos y precios, cómo se etiquetan las imágenes y cómo pedir una corrección.",
    eyebrow: "Finland Experience",
    heading: "Acerca de y criterios editoriales",
    intro: "Finland Experience es una guía y directorio multilingüe de destinos, alojamientos, experiencias y eventos, sobre todo en el suroeste de Finlandia y la costa. Su objetivo es ayudar a encontrar servicios locales y reservar directamente con el proveedor.",
    whoTitle: "¿Quién mantiene el sitio?",
    who: "El sitio lo mantiene el empresario individual tmi Tonin autopalvelu (Toni Jukka), Salo, Finlandia. Es un servicio mantenido por un solo emprendedor, no una organización turística regional ni una autoridad pública. El mismo operador es el responsable del tratamiento; ver la página de privacidad.",
    checkTitle: "¿Cómo se comprueba la información?",
    check: "Los destinos y proveedores se recopilan de sus propias páginas y de directorios regionales oficiales. Los datos se comprueban antes de publicarse y se actualizan al detectarse cambios; los eventos se comprueban en las páginas de los organizadores. Horarios, disponibilidad y programas pueden cambiar: confírmalos siempre en la página del proveedor u organizador antes de viajar. Las rutas se etiquetan como seleccionadas u orientativas según estén cubiertas por el catálogo comprobado.",
    priceTitle: "Precios y fuentes",
    price: "Un precio numérico solo se muestra cuando se ha comprobado en la página del proveedor; entonces se indican la fecha de comprobación y la fuente. En caso contrario, el sitio pide consultar el precio con el proveedor en lugar de mostrar una cifra no verificada. Los precios pueden cambiar y el precio vinculante es siempre el del proveedor.",
    imageTitle: "Imágenes",
    image: "La foto propia de un proveedor se etiqueta como suya y su fuente consta en la página de créditos fotográficos. Si no hay foto propia verificada, se usa una ilustración genérica neutra etiquetada como genérica: nunca se presenta la foto de otro lugar como propia.",
    salesTitle: "Sin venta de paquetes turísticos",
    sales: "Finland Experience no vende paquetes turísticos ni acepta reservas o pagos. Es un directorio y servicio de orientación: la reserva, el pago y el contrato se realizan siempre directamente con el proveedor local, en su propio servicio y condiciones. El contenido patrocinado se etiqueta siempre como publicidad.",
    fixTitle: "Solicitudes de corrección",
    fix: "Si detectas un error, información desactualizada o una foto que no pertenece a un lugar, envía una solicitud de corrección mediante el formulario de contacto. Indica la dirección de la página y qué debe corregirse; los proveedores pueden pedir actualizar sus datos por el mismo formulario.",
    contact: "Formulario de contacto",
    credits: "Créditos fotográficos",
    privacy: "Privacidad",
    terms: "Condiciones",
  },
  de: {
    title: "Über uns und redaktionelle Standards | Finland Experience",
    description: "Wer Finland Experience betreibt, wie Angaben und Preise geprüft, Bilder gekennzeichnet und Korrekturen angefordert werden.",
    eyebrow: "Finland Experience",
    heading: "Über uns und redaktionelle Standards",
    intro: "Finland Experience ist ein mehrsprachiger Reiseführer und ein Verzeichnis für Reiseziele, Unterkünfte, Erlebnisse und Veranstaltungen, vor allem in Südwestfinnland und an der Küste. Ziel ist, lokale Leistungen zu finden und direkt beim Anbieter zu buchen.",
    whoTitle: "Wer betreibt diese Website?",
    who: "Die Website wird vom Einzelunternehmen tmi Tonin autopalvelu (Toni Jukka), Salo, Finnland, betrieben. Es ist ein von einem Unternehmer gepflegter Dienst, keine regionale Tourismusorganisation und keine Behörde. Derselbe Betreiber ist Verantwortlicher für den Datenschutz; siehe Datenschutzseite.",
    checkTitle: "Wie werden Informationen geprüft?",
    check: "Reiseziele und Anbieter werden von deren eigenen Seiten und aus offiziellen regionalen Verzeichnissen zusammengestellt. Angaben werden vor der Veröffentlichung geprüft und bei Änderungen aktualisiert; Veranstaltungen werden auf den Seiten der Veranstalter geprüft. Öffnungszeiten, Verfügbarkeit und Programme können sich dennoch ändern – vor der Reise immer auf der Seite des Anbieters oder Veranstalters bestätigen. Routen werden als kuratiert oder orientierend gekennzeichnet, je nachdem, ob ihre Stopps vom geprüften Katalog abgedeckt sind.",
    priceTitle: "Preise und Quellen",
    price: "Ein numerischer Preis wird nur gezeigt, wenn er auf der eigenen Seite des Anbieters geprüft wurde; dann stehen Prüfdatum und Quelle beim Preis. Sonst bittet die Website, den Preis beim Anbieter zu prüfen, statt eine ungeprüfte Zahl zu zeigen. Preise können sich ändern; verbindlich ist immer der Preis des Anbieters.",
    imageTitle: "Bilder",
    image: "Ein eigenes Foto eines Anbieters wird als solches gekennzeichnet, die Quelle steht auf der Seite der Bildnachweise. Gibt es kein geprüftes eigenes Foto, wird eine neutrale Symbolillustration verwendet und als solche gekennzeichnet – das Foto eines anderen Ortes wird nie als eigenes ausgegeben.",
    salesTitle: "Kein Verkauf von Pauschalreisen",
    sales: "Finland Experience verkauft keine Pauschalreisen und nimmt keine Buchungen oder Zahlungen entgegen. Die Website ist ein Verzeichnis- und Vermittlungsangebot: Buchung, Zahlung und Vertrag erfolgen immer direkt beim lokalen Anbieter in dessen eigenem Dienst und zu dessen Bedingungen. Gesponserte Inhalte werden immer als Werbung gekennzeichnet.",
    fixTitle: "Korrekturanfragen",
    fix: "Wenn Sie einen Fehler, veraltete Angaben oder ein nicht zugehöriges Foto bemerken, senden Sie eine Korrekturanfrage über das Kontaktformular. Nennen Sie die Seitenadresse und was korrigiert werden soll; Anbieter können Aktualisierungen ihrer Daten über dasselbe Formular anfragen.",
    contact: "Kontaktformular",
    credits: "Bildnachweise",
    privacy: "Datenschutz",
    terms: "Nutzungsbedingungen",
  },
} as const;

function safeLocale(raw: string): Locale {
  return raw === "es" ? "es" : raw === "en" ? "en" : raw === "de" ? "de" : "fi";
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = safeLocale((await params).locale);
  const t = copy[locale];
  return buildLocalizedMetadata({ locale, title: t.title, description: t.description, path: "about" });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = safeLocale((await params).locale);
  const t = copy[locale];
  const sections = [
    [t.whoTitle, t.who],
    [t.checkTitle, t.check],
    [t.priceTitle, t.price],
    [t.imageTitle, t.image],
    [t.salesTitle, t.sales],
    [t.fixTitle, t.fix],
  ] as const;
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">{t.eyebrow}</p>
      <h1 className="mt-2 text-4xl font-bold text-brand-950">{t.heading}</h1>
      <div className="mt-8 space-y-6 text-base leading-8 text-slate-700">
        <p>{t.intro}</p>
        {sections.map(([title, body]) => (
          <section key={title}>
            <h2 className="text-xl font-bold text-brand-950">{title}</h2>
            <p className="mt-2">{body}</p>
          </section>
        ))}
        <nav className="flex flex-wrap gap-3 pt-2">
          <Link href={`/${locale}/contact`} className="rounded-full bg-brand-950 px-4 py-2 text-sm font-bold text-white hover:bg-brand-800">{t.contact}</Link>
          <Link href={`/${locale}/photo-credits`} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-brand-950 hover:bg-slate-50">{t.credits}</Link>
          <Link href={`/${locale}/privacy`} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-brand-950 hover:bg-slate-50">{t.privacy}</Link>
          <Link href={`/${locale}/terms`} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-bold text-brand-950 hover:bg-slate-50">{t.terms}</Link>
        </nav>
      </div>
    </div>
  );
}
