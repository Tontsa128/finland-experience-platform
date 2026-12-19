import type { Metadata } from "next";
import Link from "next/link";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";

const copy = {
  es: {
    title: "Guía práctica para viajar a Finlandia desde España – Finland Experience",
    description:
      "Documentación, moneda, idioma, clima, sauna y cómo llegar a la costa suroeste de Finlandia: lo esencial para preparar tu viaje desde España.",
    eyebrow: "Guía práctica",
    heading: "Viajar a Finlandia desde España",
    intro:
      "Finlandia está más cerca de lo que parece: es un país de la Unión Europea, usa el euro y comparte el espacio Schengen con España. Esta guía reúne lo esencial para preparar el viaje con calma, sin paquetes cerrados: tú eliges el ritmo y reservas directamente con cada proveedor local.",
    sections: [
      [
        "Documentación y moneda",
        "Al ser ambos países miembros de la UE y del espacio Schengen, para viajar desde España basta con el DNI o el pasaporte en vigor; no necesitas visado. La moneda es el euro, así que no tienes que cambiar dinero. Comprueba siempre los requisitos vigentes antes de viajar, por ejemplo en la web oficial de tu aerolínea o de las autoridades.",
      ],
      [
        "Cómo llegar",
        "La puerta de entrada habitual es Helsinki, con vuelos desde varias ciudades españolas según la temporada; consulta rutas y horarios actualizados directamente con las aerolíneas. Desde Helsinki, la costa suroeste de esta guía (Salo, Mathildedal, Teijo, Naantali, Turku y Kimitoön) queda a unas 1–2 horas en coche o autobús. Turku también tiene aeropuerto y conexiones en ferry con Suecia.",
      ],
      [
        "Idioma",
        "Los idiomas oficiales son el finés y el sueco, pero el inglés se habla muy bien en casi todas partes, también en pueblos pequeños. Esta guía está en español, y muchos proveedores responden en inglés sin problema. Aprender dos palabras ayuda: «kiitos» significa gracias y «hei» es hola.",
      ],
      [
        "Clima y luz: qué meter en la maleta",
        "El verano finlandés es suave y luminoso: días muy largos, noches casi claras en junio y temperaturas agradables para pasear, nadar y navegar, aunque conviene llevar una chaqueta ligera y algo de abrigo para la tarde. En invierno hace frío y hay nieve: ropa térmica, buen calzado y capas son imprescindibles. En cualquier época, un bañador es casi obligatorio: la sauna forma parte de la vida diaria.",
      ],
      [
        "La sauna, sin prisas",
        "La sauna no es un lujo, es una costumbre cotidiana. Se entra sin bañador en las saunas públicas separadas por sexo, se echa agua sobre las piedras poco a poco y se alterna con un baño en el lago o el mar. Si te invitan a una sauna, es un gesto de confianza: acepta, relájate y sigue el ritmo de tus anfitriones.",
      ],
      [
        "Moverse por la costa y el archipiélago",
        "El coche da la mayor libertad para recorrer pueblos, puertos y parques nacionales. También hay autobuses entre las ciudades principales y ferris para llegar a las islas exteriores según la temporada. Kimitoön está unida al continente por un puente. En verano, la bicicleta es una forma preciosa de moverse por el archipiélago.",
      ],
      [
        "Reservar directamente con los proveedores",
        "Finland Experience no vende paquetes de viaje: presenta a los proveedores locales y enlaza a sus propias páginas. La reserva, el pago y las condiciones se acuerdan directamente con cada proveedor, así que confirma siempre precio, disponibilidad y horarios en su canal oficial antes de viajar. Muchos servicios son de temporada, sobre todo fuera del verano.",
      ],
      [
        "Un ritmo distinto",
        "La Finlandia de esta guía no se visita corriendo: una cabaña junto al agua, una sauna al atardecer, un puerto pequeño, pescado ahumado y una noche luminosa. Deja espacio en el calendario; el viaje funciona mejor cuando no intentas verlo todo.",
      ],
    ],
    cta: "Ver destinos",
    faqCta: "Preguntas frecuentes",
  },
  fi: {
    title: "Käytännön matkaopas Suomeen – Finland Experience",
    description:
      "Asiakirjat, valuutta, kieli, sää, sauna ja saapuminen Lounais-Suomen rannikolle: olennaiset asiat matkan valmisteluun.",
    eyebrow: "Käytännön opas",
    heading: "Matkustaminen Suomeen",
    intro:
      "Suomi on EU-maa, käyttää euroa ja kuuluu Schengen-alueeseen. Tämä opas kokoaa olennaiset asiat rauhalliseen matkan valmisteluun ilman valmiita paketteja: valitset itse tahdin ja varaat suoraan paikallisilta palveluntarjoajilta.",
    sections: [
      [
        "Asiakirjat ja valuutta",
        "EU- ja Schengen-maiden kansalaisille riittää voimassa oleva henkilökortti tai passi; viisumia ei tarvita. Valuutta on euro. Tarkista aina voimassa olevat vaatimukset ennen matkaa esimerkiksi lentoyhtiön tai viranomaisten sivuilta.",
      ],
      [
        "Saapuminen",
        "Tavallisin portti on Helsinki, josta on lentoja useisiin Euroopan kaupunkeihin kauden mukaan; tarkista reitit ja aikataulut suoraan lentoyhtiöiltä. Helsingistä tämän oppaan Lounais-Suomen rannikolle (Salo, Mathildedal, Teijo, Naantali, Turku ja Kemiönsaari) on noin 1–2 tunnin matka autolla tai bussilla. Myös Turussa on lentoasema ja laivayhteydet Ruotsiin.",
      ],
      [
        "Kieli",
        "Viralliset kielet ovat suomi ja ruotsi, mutta englantia puhutaan hyvin lähes kaikkialla, myös pienissä kylissä. Tämä opas toimii suomeksi, englanniksi, espanjaksi ja saksaksi, ja moni palveluntarjoaja palvelee myös englanniksi.",
      ],
      [
        "Sää ja valo: mitä pakata mukaan",
        "Suomen kesä on leuto ja valoisa: päivät ovat pitkiä, kesäkuussa yöt lähes valoisia ja sää sopii kävelyyn, uintiin ja veneilyyn, mutta kevyt takki ja lämmintä iltaa varten kannattaa ottaa mukaan. Talvella on kylmää ja lunta: lämpövaatteet, hyvät kengät ja kerrospukeutuminen ovat välttämättömiä. Uimapuku kannattaa pakata aina: sauna kuuluu arkeen.",
      ],
      [
        "Sauna ilman kiirettä",
        "Sauna ei ole ylellisyyttä vaan arjen tapa. Julkisissa, sukupuolen mukaan erotelluissa saunoissa saunotaan ilman uimapukua, löylyä heitetään vähitellen ja välillä käydään järvessä tai meressä. Saunakutsu on luottamuksen osoitus: ota se vastaan, rentoudu ja seuraa isäntien rytmiä.",
      ],
      [
        "Liikkuminen rannikolla ja saaristossa",
        "Auto antaa eniten vapautta kylien, satamien ja kansallispuistojen kiertämiseen. Pääkaupunkien välillä kulkee myös busseja ja ulompiin saariin yhteysaluksia kauden mukaan. Kemiönsaarelle pääsee siltaa pitkin mantereelta. Kesällä polkupyörä on hieno tapa liikkua saaristossa.",
      ],
      [
        "Varaaminen suoraan palveluntarjoajalta",
        "Finland Experience ei myy matkapaketteja: se esittelee paikalliset palveluntarjoajat ja linkittää heidän omille sivuilleen. Varaus, maksu ja ehdot sovitaan suoraan kunkin tarjoajan kanssa, joten vahvista aina hinta, saatavuus ja aukiolo tarjoajan omasta kanavasta ennen matkaa. Monet palvelut ovat kausiluonteisia, varsinkin kesän ulkopuolella.",
      ],
      [
        "Erilainen rytmi",
        "Tämän oppaan Suomea ei kierretä juosten: mökki veden äärellä, sauna auringonlaskussa, pieni satama, savukala ja valoisa yö. Jätä kalenteriin tilaa; matka toimii parhaiten, kun et yritä nähdä kaikkea.",
      ],
    ],
    cta: "Selaa kohteita",
    faqCta: "Usein kysytyt kysymykset",
  },
  en: {
    title: "Practical guide to travelling to Finland – Finland Experience",
    description:
      "Documents, currency, language, weather, sauna and getting to Finland's southwest coast: the essentials for planning your trip.",
    eyebrow: "Practical guide",
    heading: "Travelling to Finland",
    intro:
      "Finland is an EU country, uses the euro and is part of the Schengen area. This guide gathers the essentials for planning at an unhurried pace, without package tours: you choose the rhythm and book directly with each local provider.",
    sections: [
      [
        "Documents and currency",
        "Citizens of EU and Schengen countries only need a valid ID card or passport; no visa is required. The currency is the euro. Always check the current requirements before travelling, for example on your airline's or the authorities' official websites.",
      ],
      [
        "Getting here",
        "The usual gateway is Helsinki, with flights from many European cities depending on the season; check routes and schedules directly with the airlines. From Helsinki, this guide's southwest coast (Salo, Mathildedal, Teijo, Naantali, Turku and Kimitoön) is about 1–2 hours away by car or bus. Turku also has an airport and ferry connections to Sweden.",
      ],
      [
        "Language",
        "The official languages are Finnish and Swedish, but English is spoken very well almost everywhere, including small villages. This guide works in Finnish, English, Spanish and German, and many providers are happy to serve customers in English.",
      ],
      [
        "Weather and light: what to pack",
        "Finnish summer is mild and bright: very long days, almost light nights in June and pleasant temperatures for walking, swimming and boating, though a light jacket and something warm for the evening are worth packing. Winter is cold and snowy: thermal clothing, good footwear and layers are essential. In any season, swimwear is almost mandatory: sauna is part of everyday life.",
      ],
      [
        "Sauna, without hurry",
        "Sauna is not a luxury but an everyday custom. In public saunas separated by gender, people sauna without swimwear, throw water on the stones little by little and alternate with a dip in the lake or sea. An invitation to sauna is a sign of trust: accept, relax and follow your hosts' rhythm.",
      ],
      [
        "Getting around the coast and archipelago",
        "A car gives the most freedom for villages, harbours and national parks. There are also buses between the main towns and ferries to the outer islands depending on the season. Kimitoön is connected to the mainland by a bridge. In summer, a bicycle is a lovely way to move around the archipelago.",
      ],
      [
        "Booking directly with providers",
        "Finland Experience does not sell travel packages: it introduces local providers and links to their own pages. Booking, payment and terms are agreed directly with each provider, so always confirm price, availability and opening hours in the provider's own channel before travelling. Many services are seasonal, especially outside summer.",
      ],
      [
        "A different rhythm",
        "The Finland in this guide is not visited in a rush: a cottage by the water, sauna at sunset, a small harbour, smoked fish and a bright night. Leave space in the calendar; the trip works best when you do not try to see everything.",
      ],
    ],
    cta: "Browse destinations",
    faqCta: "Frequently asked questions",
  },
  de: {
    title: "Praktischer Reiseführer für Finnland – Finland Experience",
    description:
      "Dokumente, Währung, Sprache, Wetter, Sauna und Anreise an Finnlands Südwestküste: das Wichtigste für Ihre Reiseplanung.",
    eyebrow: "Praktischer Führer",
    heading: "Reisen nach Finnland",
    intro:
      "Finnland ist ein EU-Land, verwendet den Euro und gehört zum Schengen-Raum. Dieser Führer sammelt das Wichtigste für eine entspannte Reiseplanung ohne Pauschalpakete: Sie wählen das Tempo und buchen direkt bei jedem lokalen Anbieter.",
    sections: [
      [
        "Dokumente und Währung",
        "Bürgerinnen und Bürger von EU- und Schengen-Ländern brauchen nur einen gültigen Personalausweis oder Reisepass; ein Visum ist nicht erforderlich. Die Währung ist der Euro. Prüfen Sie vor der Reise immer die aktuellen Anforderungen, zum Beispiel auf den offiziellen Seiten Ihrer Fluggesellschaft oder der Behörden.",
      ],
      [
        "Anreise",
        "Das übliche Tor ist Helsinki, mit Flügen aus vielen europäischen Städten je nach Saison; Routen und Flugpläne prüfen Sie direkt bei den Fluggesellschaften. Von Helsinki ist die Südwestküste dieses Führers (Salo, Mathildedal, Teijo, Naantali, Turku und Kimitoön) etwa 1–2 Stunden mit Auto oder Bus entfernt. Auch Turku hat einen Flughafen und Fährverbindungen nach Schweden.",
      ],
      [
        "Sprache",
        "Die Amtssprachen sind Finnisch und Schwedisch, aber Englisch wird fast überall sehr gut gesprochen, auch in kleinen Dörfern. Dieser Führer funktioniert auf Finnisch, Englisch, Spanisch und Deutsch, und viele Anbieter bedienen Gäste gern auf Englisch.",
      ],
      [
        "Wetter und Licht: was einpacken",
        "Der finnische Sommer ist mild und hell: sehr lange Tage, im Juni fast helle Nächte und angenehme Temperaturen zum Wandern, Schwimmen und Bootfahren, wobei eine leichte Jacke und etwas Warmes für den Abend sinnvoll sind. Der Winter ist kalt und schneereich: Thermokleidung, gutes Schuhwerk und Schichten sind unverzichtbar. In jeder Jahreszeit ist Badebekleidung fast Pflicht: Sauna gehört zum Alltag.",
      ],
      [
        "Sauna, ohne Eile",
        "Sauna ist kein Luxus, sondern Alltagskultur. In öffentlichen, nach Geschlechtern getrennten Saunen sauniert man ohne Badebekleidung, gießt nach und nach Wasser auf die Steine und wechselt mit einem Bad im See oder Meer. Eine Einladung in die Sauna ist ein Zeichen von Vertrauen: Nehmen Sie an, entspannen Sie sich und folgen Sie dem Rhythmus Ihrer Gastgeber.",
      ],
      [
        "Unterwegs an Küste und Schären",
        "Ein Auto gibt die größte Freiheit für Dörfer, Häfen und Nationalparks. Es gibt auch Busse zwischen den Hauptorten und Fähren zu den äußeren Inseln je nach Saison. Kimitoön ist durch eine Brücke mit dem Festland verbunden. Im Sommer ist das Fahrrad eine schöne Art, sich in den Schären zu bewegen.",
      ],
      [
        "Direkt bei Anbietern buchen",
        "Finland Experience verkauft keine Reisepakete: Es stellt lokale Anbieter vor und verlinkt auf deren eigene Seiten. Buchung, Zahlung und Bedingungen werden direkt mit jedem Anbieter vereinbart; bestätigen Sie Preis, Verfügbarkeit und Öffnungszeiten vor der Reise daher immer im eigenen Kanal des Anbieters. Viele Angebote sind saisonal, besonders außerhalb des Sommers.",
      ],
      [
        "Ein anderer Rhythmus",
        "Das Finnland dieses Führers besucht man nicht in Eile: ein Ferienhaus am Wasser, Sauna bei Sonnenuntergang, ein kleiner Hafen, Räucherfisch und eine helle Nacht. Lassen Sie Raum im Kalender; die Reise wirkt am besten, wenn Sie nicht versuchen, alles zu sehen.",
      ],
    ],
    cta: "Reiseziele ansehen",
    faqCta: "Häufige Fragen",
  },
} as const;

function resolveLocale(raw: string): Locale {
  return (["fi", "en", "es", "de"].includes(raw) ? raw : "en") as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const c = copy[locale];
  return buildLocalizedMetadata({
    locale,
    title: c.title,
    description: c.description,
    path: "travel-guide",
  });
}

export default async function TravelGuidePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);
  const c = copy[locale];
  return (
    <div className="bg-snow py-16 sm:py-24">
      <div className="container-narrow">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-brand-600">{c.eyebrow}</p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl font-bold text-brand-950 sm:text-6xl">
          {c.heading}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{c.intro}</p>
        <div className="mt-10 grid max-w-4xl gap-8">
          {c.sections.map(([title, text]) => (
            <section key={title}>
              <h2 className="font-display text-2xl font-bold text-brand-950">{title}</h2>
              <p className="mt-2 leading-8 text-slate-700">{text}</p>
            </section>
          ))}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            href={`/${locale}/destinations`}
            className="inline-flex items-center gap-2 rounded-full bg-brand-900 px-6 py-3.5 text-sm font-bold text-white hover:bg-brand-800"
          >
            {c.cta}
          </Link>
          <Link
            href={`/${locale}/faq`}
            className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-6 py-3.5 text-sm font-bold text-brand-900 hover:bg-brand-50"
          >
            {c.faqCta}
          </Link>
        </div>
      </div>
    </div>
  );
}
