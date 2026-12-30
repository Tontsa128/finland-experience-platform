import type { Metadata } from "next";
import Link from "next/link";
import { buildLocalizedMetadata, siteUrl } from "@/lib/seo";
import type { Locale } from "@/types";

const copy = {
  fi: {
    title: "Usein kysytyt kysymykset – Finland Experience",
    description: "Miten varaaminen toimii, miten pääsee Saloon ja Kemiönsaarelle ja milloin kannattaa matkustaa. Vastaukset yleisimpiin kysymyksiin.",
    heading: "Usein kysytyt kysymykset",
    items: [
      ["Miten varaan majoituksen tai elämyksen?", "Finland Experience esittelee paikalliset palveluntarjoajat, mutta ei myy matkapaketteja. Jokaisella kohdesivulla on painike palveluntarjoajan omille sivuille, joilla varaus, maksu ja sopimus tehdään suoraan tarjoajan kanssa."],
      ["Missä sivuston kohteet sijaitsevat?", "Pääkohteet ovat Salo, Perniö, Mathildedal, Teijo, Särkisalo ja Kemiönsaari Lounais-Suomessa, noin tunnin ajomatkan päässä Turusta ja noin 1,5 tunnin päässä Helsingistä."],
      ["Miten Kemiönsaarelle pääsee?", "Kemiönsaarelle ajaa siltaa pitkin mantereelta, joten auto tai bussi Turun suunnasta toimii ympäri vuoden. Ulompiin saariin, kuten Rosalaan ja Bengtskäriin, kuljetaan yhteysaluksilla ja venekuljetuksilla kauden mukaan."],
      ["Milloin on paras aika matkustaa?", "Kesä on satamien, saaristoristeilyjen ja tapahtumien aikaa. Syksyllä korostuvat lähiruoka ja markkinat, talvella sauna ja mahdolliset revontulet, keväällä luontopolut ja lintujen paluu. Monet palvelut ovat kausiluonteisia, joten tarkista aukiolo tarjoajalta."],
      ["Mitä kieliä sivustolla on?", "Opas toimii suomeksi, englanniksi, espanjaksi ja saksaksi. Palveluntarjoajien omat sivut voivat olla vain suomeksi tai ruotsiksi; moni tarjoaja palvelee myös englanniksi."],
      ["Ovatko hinnat ja aukioloajat ajantasalla?", "Tiedot tarkistetaan palveluntarjoajien omilta sivuilta, mutta hinnat, aukiolo ja saatavuus voivat muuttua. Varmista aina ajantasaiset tiedot tarjoajan omasta varauskanavasta ennen matkaa."],
    ],
    cta: "Selaa kohteita",
  },
  en: {
    title: "Frequently asked questions – Finland Experience",
    description: "How booking works, how to reach Salo and Kimitoön, and when to travel. Answers to the most common questions.",
    heading: "Frequently asked questions",
    items: [
      ["How do I book accommodation or an experience?", "Finland Experience introduces local providers but does not sell travel packages. Every place page has a button to the provider's own website, where booking, payment and the contract are handled directly with the provider."],
      ["Where are the destinations?", "The main areas are Salo, Perniö, Mathildedal, Teijo, Särkisalo and Kimitoön in Southwest Finland, about an hour's drive from Turku and around 1.5 hours from Helsinki."],
      ["How do I get to Kimitoön?", "Kimitoön is connected to the mainland by bridge, so car or bus from the Turku direction works year-round. Outer islands such as Rosala and Bengtskär are reached by ferry and boat services depending on the season."],
      ["When is the best time to visit?", "Summer is for harbours, archipelago cruises and events. Autumn highlights local food and markets, winter sauna and a chance of northern lights, spring nature trails and returning birds. Many services are seasonal, so check opening times with the provider."],
      ["Which languages does the guide support?", "The guide works in Finnish, English, Spanish and German. Providers' own websites may be in Finnish or Swedish only; many providers also serve customers in English."],
      ["Are prices and opening hours up to date?", "Details are checked against providers' own websites, but prices, opening hours and availability can change. Always confirm current information in the provider's own booking channel before travelling."],
    ],
    cta: "Browse destinations",
  },
  es: {
    title: "Preguntas frecuentes – Finland Experience",
    description: "Cómo funciona la reserva, cómo llegar a Salo y Kimitoön y cuándo viajar. Respuestas a las preguntas más comunes.",
    heading: "Preguntas frecuentes",
    items: [
      ["¿Cómo reservo alojamiento o una experiencia?", "Finland Experience presenta a los proveedores locales, pero no vende paquetes de viaje. Cada página tiene un botón a la web del proveedor, donde la reserva, el pago y el contrato se hacen directamente con él."],
      ["¿Dónde están los destinos?", "Las zonas principales son Salo, Perniö, Mathildedal, Teijo, Särkisalo y Kimitoön, en el suroeste de Finlandia, a una hora en coche de Turku y a unas 1,5 horas de Helsinki."],
      ["¿Cómo se llega a Kimitoön?", "Kimitoön está unida al continente por un puente, así que el coche o el autobús desde Turku funciona todo el año. A las islas exteriores, como Rosala y Bengtskär, se llega en ferry o barco según la temporada."],
      ["¿Cuál es la mejor época para viajar?", "El verano es para puertos, cruceros por el archipiélago y eventos. En otoño destacan la gastronomía local y los mercados; en invierno, la sauna y la posibilidad de auroras; en primavera, los senderos y el regreso de las aves. Muchos servicios son de temporada: confirma los horarios con el proveedor."],
      ["¿En qué idiomas está la guía?", "La guía funciona en finés, inglés, español y alemán. Las webs de los proveedores pueden estar solo en finés o sueco; muchos atienden también en inglés."],
      ["¿Los precios y horarios están actualizados?", "Los datos se contrastan con las webs de los proveedores, pero precios, horarios y disponibilidad pueden cambiar. Confirma siempre la información actual en el canal de reserva del proveedor antes de viajar."],
    ],
    cta: "Ver destinos",
  },
  de: {
    title: "Häufige Fragen – Finland Experience",
    description: "So funktioniert die Buchung, so erreichen Sie Salo und Kimitoön und das ist die beste Reisezeit. Antworten auf die häufigsten Fragen.",
    heading: "Häufige Fragen",
    items: [
      ["Wie buche ich eine Unterkunft oder ein Erlebnis?", "Finland Experience stellt lokale Anbieter vor, verkauft aber keine Reisepakete. Jede Ortsseite hat eine Schaltfläche zur Website des Anbieters, wo Buchung, Zahlung und Vertrag direkt mit dem Anbieter abgewickelt werden."],
      ["Wo liegen die Reiseziele?", "Die Hauptgebiete sind Salo, Perniö, Mathildedal, Teijo, Särkisalo und Kimitoön im Südwesten Finnlands, etwa eine Autostunde von Turku und rund 1,5 Stunden von Helsinki entfernt."],
      ["Wie komme ich nach Kimitoön?", "Kimitoön ist durch eine Brücke mit dem Festland verbunden, Auto oder Bus aus Richtung Turku funktionieren ganzjährig. Äußere Inseln wie Rosala und Bengtskär erreicht man je nach Saison mit Fähren und Booten."],
      ["Wann ist die beste Reisezeit?", "Der Sommer gehört Häfen, Schärenkreuzfahrten und Veranstaltungen. Im Herbst stehen regionale Küche und Märkte im Mittelpunkt, im Winter Sauna und die Chance auf Nordlichter, im Frühjahr Naturwege und die Rückkehr der Vögel. Viele Angebote sind saisonal – prüfen Sie die Öffnungszeiten beim Anbieter."],
      ["Welche Sprachen unterstützt der Führer?", "Der Führer funktioniert auf Finnisch, Englisch, Spanisch und Deutsch. Die Websites der Anbieter können nur auf Finnisch oder Schwedisch sein; viele Anbieter bedienen auch auf Englisch."],
      ["Sind Preise und Öffnungszeiten aktuell?", "Die Angaben werden mit den Websites der Anbieter abgeglichen, aber Preise, Öffnungszeiten und Verfügbarkeit können sich ändern. Bestätigen Sie die aktuellen Informationen vor der Reise immer im Buchungskanal des Anbieters."],
    ],
    cta: "Reiseziele ansehen",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const c = copy[locale];
  return buildLocalizedMetadata({ locale, title: c.title, description: c.description, path: "faq" });
}

export default async function FaqPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
  const c = copy[locale];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: siteUrl + "/" + locale + "/faq",
    inLanguage: locale,
    mainEntity: c.items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
  return (
    <div className="container-narrow py-10 sm:py-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <h1 className="font-display text-3xl font-bold text-brand-950 sm:text-4xl">{c.heading}</h1>
      <div className="mt-8 grid gap-4">
        {c.items.map(([question, answer]) => (
          <details key={question} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">
            <summary className="cursor-pointer font-display text-lg font-bold text-brand-950">{question}</summary>
            <p className="mt-3 text-sm leading-6 text-slate-600">{answer}</p>
          </details>
        ))}
      </div>
      <Link href={`/${locale}/destinations`} className="mt-8 inline-flex rounded-full bg-brand-950 px-5 py-3 text-sm font-bold text-white hover:bg-brand-800">{c.cta}</Link>
      <Link href={`/${locale}/photo-credits`} className="ml-3 mt-8 inline-flex rounded-full border border-brand-200 bg-white px-5 py-3 text-sm font-bold text-brand-900 hover:border-brand-400">{locale === "fi" ? "Kuvien lähteet" : locale === "es" ? "Fuentes de imágenes" : locale === "de" ? "Bildquellen" : "Image sources"}</Link>
    </div>
  );
}
