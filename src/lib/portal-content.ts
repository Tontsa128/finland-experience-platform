import { photoLibrary } from "@/lib/photo-library";

// Portal sections (themes, seasons, ready-made routes, practical guides).
// Every entry links into the real catalogue search or an existing guide page;
// nothing here invents prices, opening hours or availability. Booking always
// happens directly with the local provider.

export type PortalLocale = "fi" | "en" | "es" | "de";
export type LocalizedText = Record<PortalLocale, string>;
export type LocalizedList = Record<PortalLocale, string[]>;

export function portalLocale(value: string): PortalLocale {
  return (["fi", "en", "es", "de"].includes(value) ? value : "fi") as PortalLocale;
}

export type PortalEntry = {
  slug: string;
  image: string;
  imageAlt: LocalizedText;
  title: LocalizedText;
  intro: LocalizedText;
  highlights: LocalizedList;
  /** Catalogue search query (synonym-aware, see src/lib/search.ts). */
  searchQuery: string;
  /** Optional existing guide page that deepens this entry. */
  guidePath?: string;
};

const alt = (fi: string, en: string, es: string, de: string): LocalizedText => ({ fi, en, es, de });

export const themes: PortalEntry[] = [
  {
    slug: "couples",
    image: photoLibrary.saunaCottage,
    imageAlt: alt("Mökki järven rannalla", "A cottage by a lake", "Una cabaña junto a un lago", "Ein Ferienhaus am See"),
    title: { fi: "Kahdelle – romanttinen Suomi", en: "For two – romantic Finland", es: "Para dos – Finlandia romántica", de: "Für zwei – romantisches Finnland" },
    intro: {
      fi: "Hiljaisuus, sauna ja vesi – suomalaisen romantiikan ydin. Varaa mökki tai majatalo suoraan palveluntarjoajalta.",
      en: "Silence, sauna and water: the heart of Finnish romance. Book a cottage or guesthouse directly with the provider.",
      es: "Silencio, sauna y agua: el corazón del romanticismo finlandés. Reserva directamente con el proveedor.",
      de: "Stille, Sauna und Wasser – das Herz finnischer Romantik. Direkt beim Anbieter buchen.",
    },
    highlights: {
      fi: ["Mökki kahdelle saunalla ja uimarannalla", "Romanttinen viikonloppu saaristossa", "Häämatka ja vuosipäivä rauhassa luonnon keskellä"],
      en: ["A cottage for two with sauna and a swimming shore", "A romantic weekend in the archipelago", "Honeymoon and anniversaries in peaceful nature"],
      es: ["Cabaña para dos con sauna y orilla para nadar", "Fin de semana romántico en el archipiélago", "Luna de miel y aniversarios en plena naturaleza"],
      de: ["Ferienhaus für zwei mit Sauna und Badestrand", "Romantisches Wochenende in den Schären", "Flitterwochen und Jahrestage in ruhiger Natur"],
    },
    searchQuery: "mökki kahdelle sauna",
    guidePath: "luxury-finland",
  },
  {
    slug: "families",
    image: photoLibrary.naantaliOldTown,
    imageAlt: alt("Naantalin vanhakaupunki", "Naantali old town", "Casco antiguo de Naantali", "Altstadt von Naantali"),
    title: { fi: "Lapsiperheille", en: "For families with children", es: "Para familias con niños", de: "Für Familien mit Kindern" },
    intro: {
      fi: "Muumimaailma, uimarannat ja lyhyet etäisyydet tekevät perhelomasta helpon. Tarkista liput ja aukiolo järjestäjältä.",
      en: "Moominworld, swimming beaches and short distances make an easy family holiday. Check tickets and opening times with the organiser.",
      es: "Moominworld, playas y distancias cortas: vacaciones familiares fáciles. Comprueba entradas y horarios con el organizador.",
      de: "Mumins-Welt, Badestrände und kurze Wege machen den Familienurlaub leicht. Tickets und Öffnungszeiten beim Veranstalter prüfen.",
    },
    highlights: {
      fi: ["Muumimaailma ja Naantalin vanhakaupunki", "Perhemökit ja leirintäalueet rannan lähellä", "Luontopolut ja elämyskohteet lapsille"],
      en: ["Moominworld and Naantali old town", "Family cottages and campsites near the shore", "Nature trails and experiences for children"],
      es: ["Moominworld y el casco antiguo de Naantali", "Cabañas familiares y campings cerca de la orilla", "Senderos naturales y experiencias para niños"],
      de: ["Mumins-Welt und Naantalis Altstadt", "Familienhäuser und Campingplätze nahe am Ufer", "Naturwege und Erlebnisse für Kinder"],
    },
    searchQuery: "perhe lapset aktiviteetit",
    guidePath: "naantali",
  },
  {
    slug: "countryside",
    image: photoLibrary.mathildedalVillage,
    imageAlt: alt("Mathildedalin ruukkikylä", "Mathildedal ironworks village", "Pueblo herrero de Mathildedal", "Hüttendorf Mathildedal"),
    title: { fi: "Maaseutu ja ruukkikylät", en: "Countryside and ironworks villages", es: "Campo y pueblos herreros", de: "Land und Hüttendörfer" },
    intro: {
      fi: "Maatilat, tilapuodit ja ruukkikylät isäntäväen tarinoineen. Mathildedal, Teijo ja Särkisalo odottavat.",
      en: "Farms, farm shops and ironworks villages with their hosts' stories. Mathildedal, Teijo and Särkisalo await.",
      es: "Granjas, tiendas de granja y pueblos herreros con sus historias. Te esperan Mathildedal, Teijo y Särkisalo.",
      de: "Bauernhöfe, Hofläden und Hüttendörfer mit den Geschichten der Gastgeber. Mathildedal, Teijo und Särkisalo warten.",
    },
    highlights: {
      fi: ["Maatilamajoitus ja tilapuodit", "Mathildedalin ja Teijon ruukkikylät", "Paikalliset tuotteet suoraan tekijältä"],
      en: ["Farm stays and farm shops", "The ironworks villages of Mathildedal and Teijo", "Local products straight from the maker"],
      es: ["Alojamiento en granjas y tiendas de granja", "Los pueblos herreros de Mathildedal y Teijo", "Productos locales directamente del productor"],
      de: ["Urlaub auf dem Bauernhof und Hofläden", "Die Hüttendörfer Mathildedal und Teijo", "Lokale Produkte direkt vom Erzeuger"],
    },
    searchQuery: "maatila maaseutu ruukki",
    guidePath: "rural-finland",
  },
  {
    slug: "sauna-wellbeing",
    image: photoLibrary.saunaTraditionalSmoke,
    imageAlt: alt("Perinteinen savusauna", "A traditional Finnish smoke sauna", "Una sauna de humo tradicional", "Eine traditionelle Rauchsauna"),
    title: { fi: "Sauna ja hyvinvointi", en: "Sauna and wellbeing", es: "Sauna y bienestar", de: "Sauna und Wohlbefinden" },
    intro: {
      fi: "Savusauna, rantasauna ja hiljaisuus. Varaa oma vuorosi suoraan saunan pitäjältä.",
      en: "Smoke sauna, shore sauna and silence. Book your own session directly with the sauna keeper.",
      es: "Sauna de humo, sauna junto al agua y silencio. Reserva tu turno directamente.",
      de: "Rauchsauna, Strandsauna und Stille. Buchen Sie Ihre Zeit direkt beim Saunabetreiber.",
    },
    highlights: {
      fi: ["Savusaunat ja yleiset saunat", "Saunaelämys kahdelle tai ryhmälle", "Hyvinvointiviikonloput ja jooga luonnossa"],
      en: ["Smoke saunas and public saunas", "A sauna experience for two or a group", "Wellbeing weekends and yoga in nature"],
      es: ["Saunas de humo y saunas públicas", "Experiencia de sauna para dos o en grupo", "Fines de semana de bienestar y yoga en la naturaleza"],
      de: ["Rauchsaunen und öffentliche Saunen", "Saunaerlebnis für zwei oder Gruppen", "Wellness-Wochenenden und Yoga in der Natur"],
    },
    searchQuery: "sauna hyvinvointi",
    guidePath: "sauna",
  },
  {
    slug: "adventure",
    image: photoLibrary.teijoNationalPark,
    imageAlt: alt("Teijon kansallispuiston suo", "A bog in Teijo National Park", "Turbera en el Parque Nacional de Teijo", "Moor im Nationalpark Teijo"),
    title: { fi: "Seikkailu ja luonto", en: "Adventure and nature", es: "Aventura y naturaleza", de: "Abenteuer und Natur" },
    intro: {
      fi: "Kansallispuistot, melonta ja saariston vedet ilman ruuhkia. Teijo ja Saaristomeri tarjoavat seikkailun.",
      en: "National parks, kayaking and archipelago waters without crowds. Teijo and the Archipelago Sea deliver the adventure.",
      es: "Parques nacionales, kayak y aguas del archipiélago sin multitudes. Teijo y el mar del Archipiélago te esperan.",
      de: "Nationalparks, Kajakfahren und Schärengewässer ohne Gedränge. Teijo und das Schärenmeer liefern das Abenteuer.",
    },
    highlights: {
      fi: ["Melonta ja SUP Teijon vesillä", "Vaellus kansallispuistossa", "Veneily ja saaristoseikkailut"],
      en: ["Kayaking and SUP on Teijo waters", "Hiking in a national park", "Boating and archipelago adventures"],
      es: ["Kayak y SUP en aguas de Teijo", "Senderismo en un parque nacional", "Navegación y aventuras en el archipiélago"],
      de: ["Kajak und SUP auf Teijos Gewässern", "Wandern im Nationalpark", "Bootfahren und Schärenabenteuer"],
    },
    searchQuery: "luonto retkeily melonta",
    guidePath: "coastal-finland",
  },
  {
    slug: "cycling",
    image: photoLibrary.archipelagoCycling,
    imageAlt: alt("Pyöräilijä Saariston rengastiellä", "A cyclist on the Archipelago Trail", "Ciclista en la ruta del archipiélago", "Radfahrerin auf der Schärenringstraße"),
    title: { fi: "Pyöräily ja reitit", en: "Cycling and trails", es: "Ciclismo y rutas", de: "Radfahren und Routen" },
    intro: {
      fi: "Saariston rengastie: lautat, kylät ja satamat rytmittävät päivää. Vuokraa pyörä paikallisesti.",
      en: "The Archipelago Trail: ferries, villages and harbours set the day's rhythm. Rent a bike locally.",
      es: "La ruta del archipiélago: ferris, pueblos y puertos marcan el ritmo. Alquila la bici localmente.",
      de: "Die Schärenringstraße: Fähren, Dörfer und Häfen geben den Rhythmus vor. Fahrrad lokal mieten.",
    },
    highlights: {
      fi: ["Saariston rengastie pyörällä", "Pyörävuokraus ja huolto paikallisesti", "Majoitus reitin varrella"],
      en: ["The Archipelago Trail by bike", "Local bike rental and service", "Stays along the route"],
      es: ["La ruta del archipiélago en bici", "Alquiler y servicio local de bicicletas", "Alojamiento en la ruta"],
      de: ["Die Schärenringstraße per Rad", "Lokaler Fahrradverleih und Service", "Unterkünfte entlang der Route"],
    },
    searchQuery: "pyöräily",
  },
  {
    slug: "fishing",
    image: photoLibrary.sarkisaloFishing,
    imageAlt: alt("Vene Särkisalon saaristossa", "A boat in the Särkisalo archipelago", "Un barco en el archipiélago de Särkisalo", "Ein Boot in den Schären von Särkisalo"),
    title: { fi: "Kalastus", en: "Fishing", es: "Pesca", de: "Angeln" },
    intro: {
      fi: "Meri, mökki, vene ja rauhallinen kalastuspäivä. Tarkista luvat ja oppaat palveluntarjoajalta.",
      en: "Sea, cottage, boat and a quiet day of fishing. Check permits and guides with the provider.",
      es: "Mar, cabaña, barco y un día tranquilo de pesca. Comprueba permisos y guías con el proveedor.",
      de: "Meer, Ferienhaus, Boot und ein ruhiger Angeltag. Angelscheine und Guides beim Anbieter prüfen.",
    },
    highlights: {
      fi: ["Kalastusoppaat ja venenvuokraus", "Mökkiloma kalastusvesien äärellä", "Kalastusluvat kuntoon ennen lähtöä"],
      en: ["Fishing guides and boat rental", "A cottage holiday by fishing waters", "Sort out fishing permits before you go"],
      es: ["Guías de pesca y alquiler de barcos", "Cabaña junto a aguas de pesca", "Permisos de pesca antes de salir"],
      de: ["Angelguides und Bootsverleih", "Ferienhaus an Angelgewässern", "Angelscheine vor der Abreise klären"],
    },
    searchQuery: "kalastus",
  },
  {
    slug: "unique-stays",
    image: photoLibrary.bengtskarLighthouse,
    imageAlt: alt("Bengtskärin majakka", "Bengtskär lighthouse", "Faro de Bengtskär", "Leuchtturm Bengtskär"),
    title: { fi: "Erikoismajoitus", en: "Unique stays", es: "Alojamientos únicos", de: "Besondere Unterkünfte" },
    intro: {
      fi: "Majakat, puuteltat, glamping ja historialliset rakennukset. Yöpyminen on elämys jo itsessään.",
      en: "Lighthouses, tree tents, glamping and historic buildings. The stay itself is the experience.",
      es: "Faros, tiendas en los árboles, glamping y edificios históricos. Dormir ya es la experiencia.",
      de: "Leuchttürme, Baumzelte, Glamping und historische Gebäude. Die Übernachtung ist das Erlebnis.",
    },
    highlights: {
      fi: ["Yö majakassa ulkosaaristossa", "Glamping ja puuteltat", "Kartano- ja huvilamajoitus"],
      en: ["A night in an outer-archipelago lighthouse", "Glamping and tree tents", "Manor and villa stays"],
      es: ["Una noche en un faro del archipiélago exterior", "Glamping y tiendas en los árboles", "Mansiones y villas"],
      de: ["Eine Nacht im Leuchtturm der Außenschären", "Glamping und Baumzelte", "Herrenhaus- und Villenaufenthalte"],
    },
    searchQuery: "glamping majakka erikoismajoitus",
    guidePath: "luxury-finland",
  },
  {
    slug: "local-food",
    image: photoLibrary.mathildanMarinaDining,
    imageAlt: alt("Ruokailua meren äärellä Mathildedalissa", "Dining by the sea in Mathildedal", "Comida junto al mar en Mathildedal", "Essen am Meer in Mathildedal"),
    title: { fi: "Lähiruoka ja paikalliset maut", en: "Local food and flavours", es: "Comida local y sabores", de: "Regionale Küche und Aromen" },
    intro: {
      fi: "Kyläpanimo, leipomot, tilapuodit ja satamaravintolat. Lähiruoka maistuu parhaalta siellä, missä se on tehty.",
      en: "Village brewery, bakeries, farm shops and harbour restaurants. Local food tastes best where it was made.",
      es: "Cervecería, panaderías, tiendas de granja y restaurantes del puerto. La comida local sabe mejor donde se hace.",
      de: "Dorfbrauerei, Bäckereien, Hofläden und Hafenrestaurants. Regionalküche schmeckt am besten, wo sie gemacht wird.",
    },
    highlights: {
      fi: ["Ravintolat ja kahvilat paikkakunnittain", "Tilapuodit ja paikalliset tuotteet", "Ruokakurssit ja maistelut"],
      en: ["Restaurants and cafés by locality", "Farm shops and local products", "Food courses and tastings"],
      es: ["Restaurantes y cafeterías por localidad", "Tiendas de granja y productos locales", "Cursos de cocina y catas"],
      de: ["Restaurants und Cafés nach Ort", "Hofläden und lokale Produkte", "Kochkurse und Verkostungen"],
    },
    searchQuery: "ruoka ravintola lähiruoka",
  },
];

export const seasons: PortalEntry[] = [
  {
    slug: "spring",
    image: "/images/hero/cabin.svg",
    imageAlt: alt("Yleiskuva: mökki järven rannalla keväällä", "Generic illustration: a cottage by a lake in spring", "Imagen genérica: cabaña junto a un lago en primavera", "Symbolbild: Ferienhaus am See im Frühling"),
    title: { fi: "Kevät Suomessa", en: "Spring in Finland", es: "Primavera en Finlandia", de: "Frühling in Finnland" },
    intro: {
      fi: "Valo palaa, linnut saapuvat ja luontopolut aukeavat. Kevät on rauhallisin aika tutustua saaristoon ja maaseutuun ilman sesongin ruuhkia.",
      en: "Light returns, birds arrive and trails open. Spring is the calmest time to explore the archipelago and countryside without seasonal crowds.",
      es: "Vuelve la luz, llegan las aves y se abren los senderos. La primavera es la época más tranquila para el archipiélago y el campo sin multitudes.",
      de: "Das Licht kehrt zurück, die Vögel kommen und die Wege öffnen sich. Der Frühling ist die ruhigste Zeit für Schären und Land ohne Saisontrubel.",
    },
    highlights: {
      fi: ["Linturetket ja luontopolut", "Maaseutu herää – tilat ja puodit", "Rauhallinen saaristo ennen sesonkia"],
      en: ["Birdwatching and nature trails", "The countryside wakes – farms and shops", "A peaceful archipelago before the season"],
      es: ["Observación de aves y senderos", "El campo despierta: granjas y tiendas", "Archipiélago tranquilo antes de la temporada"],
      de: ["Vogelbeobachtung und Naturwege", "Das Land erwacht – Höfe und Läden", "Ruhige Schären vor der Saison"],
    },
    searchQuery: "luonto retkeily",
  },
  {
    slug: "summer",
    image: photoLibrary.turkuArchipelago,
    imageAlt: alt("Turun saaristo kesällä", "Turku archipelago in summer", "Archipiélago de Turku en verano", "Turkuer Schären im Sommer"),
    title: { fi: "Kesä Suomessa", en: "Summer in Finland", es: "Verano en Finlandia", de: "Sommer in Finnland" },
    intro: {
      fi: "Yöttömät yöt, saaristo, mökit ja järvet. Kesä on Suomen matkailun sydän – varaa majoitus ja veneet ajoissa suoraan palveluntarjoajalta.",
      en: "White nights, the archipelago, cottages and lakes. Summer is the heart of Finnish travel – book stays and boats early, directly with providers.",
      es: "Noches blancas, archipiélago, cabañas y lagos. El verano es el corazón del viaje a Finlandia: reserva alojamiento y barcos con tiempo, directamente con los proveedores.",
      de: "Weiße Nächte, Schären, Ferienhäuser und Seen. Der Sommer ist das Herz des Finnlandurlaubs – Unterkünfte und Boote früh direkt bei den Anbietern buchen.",
    },
    highlights: {
      fi: ["Saaristo ja Saariston rengastie", "Mökkiloma järven tai meren rannalla", "Kesätapahtumat paikkakunnittain"],
      en: ["The archipelago and the Archipelago Trail", "A cottage holiday by a lake or the sea", "Summer events by locality"],
      es: ["El archipiélago y su ruta circular", "Cabaña junto a un lago o el mar", "Eventos de verano por localidad"],
      de: ["Die Schären und die Schärenringstraße", "Ferienhaus am See oder Meer", "Sommerveranstaltungen nach Ort"],
    },
    searchQuery: "saaristo mökki ranta",
  },
  {
    slug: "autumn",
    image: "/images/hero/food.svg",
    imageAlt: alt("Yleiskuva: lähiruokaa syksyllä", "Generic illustration: local food in autumn", "Imagen genérica: comida local en otoño", "Symbolbild: regionale Küche im Herbst"),
    title: { fi: "Syksy Suomessa", en: "Autumn in Finland", es: "Otoño en Finlandia", de: "Herbst in Finnland" },
    intro: {
      fi: "Ruska, sienet, kalastus ja rauha. Syksyllä Suomi hidastaa – sauna lämpiää, markkinat kokoavat lähiruuan ja metsä kutsuu.",
      en: "Autumn colours, mushrooms, fishing and peace. In autumn Finland slows down – the sauna warms up, markets gather local food and the forest calls.",
      es: "Colores de otoño, setas, pesca y calma. En otoño Finlandia se ralentiza: la sauna se calienta, los mercados reúnen comida local y el bosque llama.",
      de: "Herbstfarben, Pilze, Angeln und Ruhe. Im Herbst wird Finnland langsamer – die Sauna wird warm, Märkte versammeln Regionalküche und der Wald ruft.",
    },
    highlights: {
      fi: ["Ruska ja sieniretket", "Syksyn markkinat ja lähiruoka", "Kalastus ja sauna pimenevissä illoissa"],
      en: ["Autumn colours and mushroom trips", "Autumn markets and local food", "Fishing and sauna in darkening evenings"],
      es: ["Colores de otoño y salidas a por setas", "Mercados de otoño y comida local", "Pesca y sauna en tardes que oscurecen"],
      de: ["Herbstfarben und Pilztouren", "Herbstmärkte und Regionalküche", "Angeln und Sauna in dunkler werdenden Abenden"],
    },
    searchQuery: "ruoka luonto kalastus",
  },
  {
    slug: "winter",
    image: "/images/hero/aurora.svg",
    imageAlt: alt("Yleiskuva: revontulet talviyönä", "Generic illustration: northern lights on a winter night", "Imagen genérica: auroras en una noche de invierno", "Symbolbild: Nordlichter in einer Winternacht"),
    title: { fi: "Talvi Suomessa", en: "Winter in Finland", es: "Invierno en Finlandia", de: "Winter in Finnland" },
    intro: {
      fi: "Sauna, lumi, pimeys ja revontulten mahdollisuus. Talvi-Suomi on hiljainen ja valkoinen – pukeudu lämpimästi ja varaa talvipaikat ajoissa.",
      en: "Sauna, snow, darkness and a chance of northern lights. Winter Finland is quiet and white – dress warmly and book winter places early.",
      es: "Sauna, nieve, oscuridad y posibilidad de auroras. La Finlandia invernal es silenciosa y blanca: abrígate y reserva con tiempo.",
      de: "Sauna, Schnee, Dunkelheit und die Chance auf Nordlichter. Winterfinnland ist still und weiß – warm anziehen und Winterplätze früh buchen.",
    },
    highlights: {
      fi: ["Savusauna ja avantouinti", "Talvipaikat caravaanareille", "Joulun tapahtumat ja markkinat"],
      en: ["Smoke sauna and winter swimming", "Winter pitches for caravan travellers", "Christmas events and markets"],
      es: ["Sauna de humo y baño invernal", "Plazas de invierno para caravanistas", "Eventos y mercados de Navidad"],
      de: ["Rauchsauna und Winterschwimmen", "Winterstellplätze für Wohnmobile", "Weihnachtsveranstaltungen und Märkte"],
    },
    searchQuery: "talvi sauna revontulet",
    guidePath: "sauna",
  },
];

export type RouteCuration = {
  /** curated = stops are covered by this site's checked catalogue/guides;
   *  indicative = direction only, transport and seasonality must be verified. */
  kind: "curated" | "indicative";
  label: LocalizedText;
  note: LocalizedText;
};

export type RouteEntry = PortalEntry & {
  days: LocalizedText;
  stops: LocalizedList;
  curation: RouteCuration;
};

export const routes: RouteEntry[] = [
  {
    slug: "weekend-southwest",
    image: photoLibrary.mathildedalHarbour,
    imageAlt: alt("Mathildedalin satama auringonlaskussa", "Mathildedal harbour at sunset", "Puerto de Mathildedal al atardecer", "Hafen von Mathildedal bei Sonnenuntergang"),
    title: { fi: "Viikonloppu Varsinais-Suomessa", en: "A weekend in Southwest Finland", es: "Un fin de semana en el suroeste de Finlandia", de: "Ein Wochenende in Südwestfinnland" },
    days: { fi: "2–3 päivää", en: "2–3 days", es: "2–3 días", de: "2–3 Tage" },
    curation: {
      kind: "curated",
      label: { fi: "Kuratoitu reitti", en: "Curated route", es: "Ruta seleccionada", de: "Kuratierte Route" },
      note: {
        fi: "Pysähdykset ovat sivuston tarkistetun katalogin ja alueoppaiden piirissä. Aukiolo, hinnat ja saatavuus vahvistetaan silti aina palveluntarjoajalta.",
        en: "The stops are covered by this site's checked catalogue and area guides. Opening hours, prices and availability are still always confirmed with the provider.",
        es: "Las paradas están cubiertas por el catálogo comprobado y las guías de zona de este sitio. Horarios, precios y disponibilidad se confirman siempre con el proveedor.",
        de: "Die Stopps sind durch den geprüften Katalog und die Regionsführer dieser Website abgedeckt. Öffnungszeiten, Preise und Verfügbarkeit werden trotzdem immer beim Anbieter bestätigt.",
      },
    },
    intro: {
      fi: "Turun vanhakaupunki, Naantalin satama ja Mathildedalin ruukkikylä mahtuvat yhteen viikonloppuun. Yövy paikallisesti ja varaa jokainen palvelu suoraan tekijältä.",
      en: "Turku old town, Naantali harbour and the Mathildedal ironworks village fit into one weekend. Stay locally and book each service directly with its provider.",
      es: "El casco antiguo de Turku, el puerto de Naantali y el pueblo herrero de Mathildedal caben en un fin de semana. Duerme localmente y reserva cada servicio directamente.",
      de: "Turkuer Altstadt, Naantalis Hafen und das Hüttendorf Mathildedal passen in ein Wochenende. Lokal übernachten und jede Leistung direkt beim Anbieter buchen.",
    },
    highlights: {
      fi: ["Lyhyet etäisyydet, helppo ilman kiirettä", "Sopii myös ilman autoa junalla ja bussilla", "Sauna ja lähiruoka joka päivä"],
      en: ["Short distances, easy without rushing", "Works without a car by train and bus", "Sauna and local food every day"],
      es: ["Distancias cortas, sin prisas", "Funciona sin coche, en tren y autobús", "Sauna y comida local cada día"],
      de: ["Kurze Wege, entspannt ohne Eile", "Auch ohne Auto mit Zug und Bus möglich", "Sauna und Regionalküche jeden Tag"],
    },
    stops: {
      fi: ["Päivä 1: Turku – Aurajoki, linna ja vanhakaupunki", "Päivä 2: Naantali – satama, vanhakaupunki ja sauna", "Päivä 3: Mathildedal ja Teijon kansallispuisto"],
      en: ["Day 1: Turku – Aura river, castle and old town", "Day 2: Naantali – harbour, old town and sauna", "Day 3: Mathildedal and Teijo National Park"],
      es: ["Día 1: Turku – río Aura, castillo y casco antiguo", "Día 2: Naantali – puerto, casco antiguo y sauna", "Día 3: Mathildedal y Parque Nacional de Teijo"],
      de: ["Tag 1: Turku – Aura-Fluss, Burg und Altstadt", "Tag 2: Naantali – Hafen, Altstadt und Sauna", "Tag 3: Mathildedal und Nationalpark Teijo"],
    },
    searchQuery: "Turku Naantali Mathildedal",
    guidePath: "turku",
  },
  {
    slug: "seven-days-archipelago",
    image: photoLibrary.turkuArchipelagoHouse,
    imageAlt: alt("Talo Turun saaristossa", "A house in the Turku archipelago", "Una casa en el archipiélago de Turku", "Ein Haus in den Turkuer Schären"),
    title: { fi: "7 päivää rannikolla ja saaristossa", en: "7 days on the coast and in the archipelago", es: "7 días en la costa y el archipiélago", de: "7 Tage an Küste und in den Schären" },
    days: { fi: "7 päivää", en: "7 days", es: "7 días", de: "7 Tage" },
    curation: {
      kind: "indicative",
      label: { fi: "Suuntaa-antava reittiehdotus", en: "Indicative route idea", es: "Idea de ruta orientativa", de: "Orientierende Routenidee" },
      note: {
        fi: "Suuntaa-antava kokonaisuus: lauttojen ja yhteysalusten aikataulut sekä majakkaretken kausi määräävät toteutuksen. Tarkista kuljetukset liikennöitsijöiltä ennen varauksia.",
        en: "An indicative whole: ferry and connection-boat timetables and the lighthouse-trip season decide how it works in practice. Check transport with operators before booking.",
        es: "Un conjunto orientativo: los horarios de ferris y la temporada de la excursión al faro deciden la realización. Comprueba el transporte con los operadores antes de reservar.",
        de: "Ein orientierendes Ganzes: Fähr- und Verbindungsfahrpläne sowie die Saison der Leuchtturmfahrt entscheiden über die Umsetzung. Transport vor der Buchung bei den Betreibern prüfen.",
      },
    },
    intro: {
      fi: "Viikko Turusta saariston kautta Hankoon: lautat, kylät, majakat ja satamaravintolat. Reitti toimii autolla, pyörällä tai caravaanilla – tarkista lauttojen aikataulut järjestäjiltä.",
      en: "A week from Turku through the archipelago to Hanko: ferries, villages, lighthouses and harbour restaurants. The route works by car, bike or caravan – check ferry timetables with operators.",
      es: "Una semana de Turku a Hanko por el archipiélago: ferris, pueblos, faros y restaurantes del puerto. Funciona en coche, bici o caravana: comprueba los horarios de los ferris.",
      de: "Eine Woche von Turku durch die Schären nach Hanko: Fähren, Dörfer, Leuchttürme und Hafenrestaurants. Die Route geht mit Auto, Rad oder Wohnmobil – Fährzeiten bei den Betreibern prüfen.",
    },
    highlights: {
      fi: ["Saariston rengastie ja Kemiönsaari", "Rosala ja Bengtskärin majakka", "Hanko ja Regattanrannan hiekkaranta"],
      en: ["The Archipelago Trail and Kimitoön", "Rosala and the Bengtskär lighthouse", "Hanko and the Regatta beach"],
      es: ["La ruta del archipiélago y Kimitoön", "Rosala y el faro de Bengtskär", "Hanko y la playa de Regatta"],
      de: ["Schärenringstraße und Kimitoön", "Rosala und Leuchtturm Bengtskär", "Hanko und der Regatta-Strand"],
    },
    stops: {
      fi: ["Päivät 1–2: Turku ja Naantali", "Päivät 3–4: Parainen ja Kemiönsaari – Taalintehdas, Kasnäs, Rosala", "Päivä 5: Bengtskär tai Särkisalo", "Päivät 6–7: Mathildedal, Teijo ja Hanko"],
      en: ["Days 1–2: Turku and Naantali", "Days 3–4: Parainen and Kimitoön – Dalsbruk, Kasnäs, Rosala", "Day 5: Bengtskär or Särkisalo", "Days 6–7: Mathildedal, Teijo and Hanko"],
      es: ["Días 1–2: Turku y Naantali", "Días 3–4: Parainen y Kimitoön – Dalsbruk, Kasnäs, Rosala", "Día 5: Bengtskär o Särkisalo", "Días 6–7: Mathildedal, Teijo y Hanko"],
      de: ["Tage 1–2: Turku und Naantali", "Tage 3–4: Parainen und Kimitoön – Dalsbruk, Kasnäs, Rosala", "Tag 5: Bengtskär oder Särkisalo", "Tage 6–7: Mathildedal, Teijo und Hanko"],
    },
    searchQuery: "saaristo Kemiönsaari Hanko",
    guidePath: "coastal-finland",
  },
  {
    slug: "fourteen-days-finland",
    image: photoLibrary.helsinkiHarbour,
    imageAlt: alt("Helsingin satama", "Helsinki harbour", "Puerto de Helsinki", "Hafen von Helsinki"),
    title: { fi: "14 päivää: Helsinki, saaristo ja järvet", en: "14 days: Helsinki, archipelago and lakes", es: "14 días: Helsinki, archipiélago y lagos", de: "14 Tage: Helsinki, Schären und Seen" },
    curation: {
      kind: "indicative",
      label: { fi: "Suuntaa-antava reittiehdotus", en: "Indicative route idea", es: "Idea de ruta orientativa", de: "Orientierende Routenidee" },
      note: {
        fi: "Suuntaa-antava kokonaisuus, joka ulottuu sivuston tarkistetun alueen ulkopuolelle järviseudulle. Kuljetukset, majoitukset ja kausipalvelut tarkistetaan jokaiselta palveluntarjoajalta erikseen.",
        en: "An indicative whole that extends beyond this site's checked area into Lakeland. Transport, stays and seasonal services are checked separately with each provider.",
        es: "Un conjunto orientativo que va más allá de la zona comprobada de este sitio, hacia la región de los lagos. Transporte, alojamientos y servicios de temporada se comprueban con cada proveedor.",
        de: "Ein orientierendes Ganzes, das über das geprüfte Gebiet dieser Website hinaus in die Seenregion reicht. Transport, Unterkünfte und Saisonleistungen werden bei jedem Anbieter einzeln geprüft.",
      },
    },
    days: { fi: "14 päivää", en: "14 days", es: "14 días", de: "14 Tage" },
    intro: {
      fi: "Kahden viikon matka eurooppalaiselle: saavu Helsinkiin, kierrä rannikko ja saaristo, jatka järvimaisemiin ja palaa rauhassa. Jokainen yö varataan suoraan paikalliselta palveluntarjoajalta.",
      en: "A two-week journey for European visitors: arrive in Helsinki, tour the coast and archipelago, continue to lake landscapes and return in peace. Every night is booked directly with a local provider.",
      es: "Un viaje de dos semanas para visitantes europeos: llega a Helsinki, recorre la costa y el archipiélago, sigue hacia los lagos y vuelve con calma. Cada noche se reserva directamente con un proveedor local.",
      de: "Eine zweiwöchige Reise für europäische Gäste: Ankunft in Helsinki, Küste und Schären, weiter in Seenlandschaften und entspannt zurück. Jede Nacht wird direkt bei einem lokalen Anbieter gebucht.",
    },
    highlights: {
      fi: ["Helsinki ja Porvoo alkuun", "Varsinais-Suomen saaristo viikoksi", "Järvi-Suomi ja mökkielämä loppuun"],
      en: ["Helsinki and Porvoo to start", "A week in the Southwest archipelago", "Lakeland cottage life to finish"],
      es: ["Helsinki y Porvoo para empezar", "Una semana en el archipiélago del suroeste", "Vida de cabaña en la región de los lagos para terminar"],
      de: ["Helsinki und Porvoo zum Start", "Eine Woche in den Südwest-Schären", "Ferienhausleben in der Seenregion zum Abschluss"],
    },
    stops: {
      fi: ["Päivät 1–3: Helsinki ja Porvoo", "Päivät 4–6: Hanko, Mathildedal ja Teijo", "Päivät 7–10: Turku, Naantali, Parainen ja Kemiönsaari", "Päivät 11–14: Järvimaisemat ja mökkiloma, paluu Helsinkiin"],
      en: ["Days 1–3: Helsinki and Porvoo", "Days 4–6: Hanko, Mathildedal and Teijo", "Days 7–10: Turku, Naantali, Parainen and Kimitoön", "Days 11–14: Lake landscapes and cottage life, return to Helsinki"],
      es: ["Días 1–3: Helsinki y Porvoo", "Días 4–6: Hanko, Mathildedal y Teijo", "Días 7–10: Turku, Naantali, Parainen y Kimitoön", "Días 11–14: Paisajes de lagos y cabaña, regreso a Helsinki"],
      de: ["Tage 1–3: Helsinki und Porvoo", "Tage 4–6: Hanko, Mathildedal und Teijo", "Tage 7–10: Turku, Naantali, Parainen und Kimitoön", "Tage 11–14: Seenlandschaften und Ferienhaus, Rückkehr nach Helsinki"],
    },
    searchQuery: "Helsinki Porvoo saaristo mökki",
    guidePath: "plan",
  },
];

export const guides: PortalEntry[] = [
  {
    slug: "arriving-in-finland",
    image: photoLibrary.helsinkiHarbour,
    imageAlt: alt("Helsingin satama", "Helsinki harbour", "Puerto de Helsinki", "Hafen von Helsinki"),
    title: { fi: "Saapuminen Suomeen", en: "Arriving in Finland", es: "Llegar a Finlandia", de: "Ankunft in Finnland" },
    intro: {
      fi: "Lennot Helsinki-Vantaalle, laivat Tallinnasta ja Tukholmasta sekä junat ja bussit rannikolle. Tarkista aina ajantasaiset aikataulut liikennöitsijältä ennen matkaa.",
      en: "Flights to Helsinki Airport, ferries from Tallinn and Stockholm, and trains and buses to the coast. Always check current timetables with the operator before travelling.",
      es: "Vuelos al aeropuerto de Helsinki, ferris desde Tallin y Estocolmo, y trenes y autobuses a la costa. Comprueba siempre los horarios actuales con el operador.",
      de: "Flüge zum Flughafen Helsinki, Fähren aus Tallinn und Stockholm sowie Züge und Busse an die Küste. Aktuelle Fahrpläne immer beim Betreiber prüfen.",
    },
    highlights: {
      fi: ["Helsinki-Vantaan lentokentältä junalla kaupunkiin", "Laivat Virosta ja Ruotsista satamiin", "Juna Turkuun ja bussi saaristoon"],
      en: ["Train from Helsinki Airport to the city", "Ferries from Estonia and Sweden to the harbours", "Train to Turku and bus to the archipelago"],
      es: ["Tren del aeropuerto de Helsinki a la ciudad", "Ferris de Estonia y Suecia a los puertos", "Tren a Turku y autobús al archipiélago"],
      de: ["Zug vom Flughafen Helsinki in die Stadt", "Fähren aus Estland und Schweden in die Häfen", "Zug nach Turku und Bus in die Schären"],
    },
    searchQuery: "satama kuljetukset",
    guidePath: "travel-guide",
  },
  {
    slug: "finland-without-a-car",
    image: photoLibrary.turkuAura,
    imageAlt: alt("Aurajoki Turussa", "Aura river in Turku", "Río Aura en Turku", "Aura-Fluss in Turku"),
    title: { fi: "Suomi ilman autoa", en: "Finland without a car", es: "Finlandia sin coche", de: "Finnland ohne Auto" },
    intro: {
      fi: "Junat, bussit, lautat ja pyörä riittävät pitkälle. Kaupungit ja satamat ovat käveltäviä, ja moni kohde tarjoaa noudon tai vuokrapyörän – kysy palveluntarjoajalta.",
      en: "Trains, buses, ferries and a bike go a long way. Towns and harbours are walkable, and many providers offer pickups or rental bikes – ask the provider.",
      es: "Trenes, autobuses, ferris y una bici llegan lejos. Las ciudades y puertos se recorren a pie, y muchos proveedores ofrecen recogida o alquiler de bicis: pregúntales.",
      de: "Züge, Busse, Fähren und ein Fahrrad bringen Sie weit. Städte und Häfen sind zu Fuß erkundbar, viele Anbieter bieten Abholung oder Leihräder – fragen Sie den Anbieter.",
    },
    highlights: {
      fi: ["Juna Helsinki–Turku ja paikallisbussit", "Saaristolautat ja yhteysalukset", "Pyörävuokraus reitin varrella"],
      en: ["Helsinki–Turku train and local buses", "Archipelago ferries and connection boats", "Bike rental along the route"],
      es: ["Tren Helsinki–Turku y autobuses locales", "Ferris del archipiélago y barcos de enlace", "Alquiler de bicis en la ruta"],
      de: ["Zug Helsinki–Turku und Ortsbusse", "Schärenfähren und Verbindungsboote", "Fahrradverleih entlang der Route"],
    },
    searchQuery: "kuljetukset pyöräily",
    guidePath: "travel-guide",
  },
  {
    slug: "practical-finland",
    image: photoLibrary.saunaBucketVasta,
    imageAlt: alt("Saunakiulu ja vihta", "Sauna bucket and whisk", "Cubo de sauna y rama de abedul", "Saunakübel und Birkenzweig"),
    title: { fi: "Käytännön Suomi", en: "Practical Finland", es: "Finlandia práctica", de: "Praktisches Finnland" },
    intro: {
      fi: "Maksaminen kortilla toimii lähes kaikkialla, jokaisenoikeudet antavat liikkua luonnossa vastuullisesti ja hätänumero on 112. Mökkietiketti: sauna, hiljaisuus ja luonnon kunnioitus.",
      en: "Card payment works almost everywhere, everyman's rights let you roam nature responsibly, and the emergency number is 112. Cottage etiquette: sauna, quiet and respect for nature.",
      es: "El pago con tarjeta funciona casi en todas partes, el derecho de acceso a la naturaleza permite moverse con responsabilidad y el número de emergencias es el 112. Etiqueta de cabaña: sauna, silencio y respeto por la naturaleza.",
      de: "Kartenzahlung geht fast überall, das Jedermannsrecht erlaubt verantwortungsvolles Bewegen in der Natur, und die Notrufnummer ist 112. Ferienhaus-Etikette: Sauna, Ruhe und Respekt vor der Natur.",
    },
    highlights: {
      fi: ["Korttimaksu ja käteinen", "Jokaisenoikeudet ja luonnon kunnioitus", "Hätätilanteessa soita 112"],
      en: ["Card payment and cash", "Everyman's rights and respect for nature", "In an emergency call 112"],
      es: ["Pago con tarjeta y efectivo", "Derecho de acceso y respeto por la naturaleza", "En emergencia llama al 112"],
      de: ["Kartenzahlung und Bargeld", "Jedermannsrecht und Naturrespekt", "Im Notfall 112 wählen"],
    },
    searchQuery: "sauna mökki",
    guidePath: "faq",
  },
  {
    slug: "first-trip-to-finland",
    image: photoLibrary.turkuArchipelago,
    imageAlt: alt("Turun saaristo", "Turku archipelago", "Archipiélago de Turku", "Turkuer Schären"),
    title: { fi: "Ensimmäinen matka Suomeen", en: "Your first trip to Finland", es: "Tu primer viaje a Finlandia", de: "Ihre erste Finnlandreise" },
    intro: {
      fi: "Aloita rannikolta: Helsinki, Turku ja saaristo antavat parhaan ensivaikutelman. Varaa majoitus suoraan paikalliselta, jätä päiviin väljyyttä ja kokeile saunaa.",
      en: "Start on the coast: Helsinki, Turku and the archipelago give the best first impression. Book stays directly with locals, leave room in your days and try the sauna.",
      es: "Empieza por la costa: Helsinki, Turku y el archipiélago dan la mejor primera impresión. Reserva directamente con locales, deja aire en los días y prueba la sauna.",
      de: "Beginnen Sie an der Küste: Helsinki, Turku und die Schären geben den besten ersten Eindruck. Direkt bei Einheimischen buchen, Tage nicht überladen und die Sauna probieren.",
    },
    highlights: {
      fi: ["3–7 päivää riittää alkuun", "Sauna ja mökki kuuluvat matkaan", "Englannilla pärjää lähes kaikkialla"],
      en: ["3–7 days is enough to start", "Sauna and a cottage belong to the trip", "English works almost everywhere"],
      es: ["3–7 días bastan para empezar", "Sauna y cabaña forman parte del viaje", "El inglés funciona casi en todas partes"],
      de: ["3–7 Tage reichen für den Anfang", "Sauna und Ferienhaus gehören dazu", "Englisch geht fast überall"],
    },
    searchQuery: "saaristo sauna mökki",
    guidePath: "travel-guide",
  },
];

// Glossary + travel basics for the practical guide (guides/practical-finland).
// Cultural terms are explained for EN/ES/DE readers (FI gets the same section
// for consistency). No timetables or prices are stated here on purpose:
// schedules, rental terms and seasonal opening are checked with operators.
export type GlossaryTerm = {
  term: LocalizedText;
  explanation: LocalizedText;
};

export const practicalGlossaryTitle: LocalizedText = {
  fi: "Sanasto: suomalaisia käsitteitä",
  en: "Glossary: Finnish concepts explained",
  es: "Glosario: conceptos finlandeses",
  de: "Glossar: finnische Begriffe erklärt",
};

export const practicalGlossary: GlossaryTerm[] = [
  {
    term: {
      fi: "Ruukkikylä",
      en: "Ruukkikylä – ironworks village",
      es: "Ruukkikylä – pueblo herrero (siderúrgico)",
      de: "Ruukkikylä – Hüttendorf",
    },
    explanation: {
      fi: "Historiallinen rautaruukin ympärille syntynyt kylä, kuten Mathildedal, Teijo ja Taalintehdas. Vanhat ruukkirakennukset, työläisasunnot ja satama kertovat teollisuushistoriasta, ja kylissä on nykyisin kahviloita, puoteja ja majoitusta.",
      en: "A village that grew around a historic ironworks, such as Mathildedal, Teijo and Dalsbruk (Taalintehdas). Old ironworks buildings, workers' housing and the harbour tell the industrial story; today the villages have cafés, shops and places to stay.",
      es: "Un pueblo surgido en torno a una antigua ferrería, como Mathildedal, Teijo y Dalsbruk (Taalintehdas). Los edificios de la ferrería, las viviendas obreras y el puerto cuentan su historia industrial; hoy hay cafés, tiendas y alojamientos.",
      de: "Ein Dorf, das rund um ein historisches Eisenwerk entstand, etwa Mathildedal, Teijo und Dalsbruk (Taalintehdas). Alte Hüttengebäude, Arbeiterhäuser und der Hafen erzählen die Industriegeschichte; heute gibt es Cafés, Läden und Unterkünfte.",
    },
  },
  {
    term: {
      fi: "Savusauna",
      en: "Savusauna – smoke sauna",
      es: "Savusauna – sauna de humo",
      de: "Savusauna – Rauchsauna",
    },
    explanation: {
      fi: "Perinteinen sauna, joka lämmitetään puulla ilman savupiippua: savu täyttää löylyhuoneen lämmityksen aikana ja tuuletetaan pois ennen kylpemistä. Lopputuloksena ovat erityisen pehmeät löylyt ja savun tuoksu. Savusauna varataan yleensä etukäteen omana vuorona.",
      en: "A traditional sauna heated with wood and no chimney: smoke fills the steam room while it heats and is aired out before bathing. The result is exceptionally soft heat and a scent of smoke. A smoke sauna is usually booked in advance as your own session.",
      es: "Sauna tradicional calentada con leña y sin chimenea: el humo llena la sala durante el calentamiento y se ventila antes del baño. El resultado es un calor especialmente suave y aroma a humo. Suele reservarse con antelación como turno propio.",
      de: "Eine traditionelle, mit Holz und ohne Schornstein beheizte Sauna: Rauch füllt den Raum beim Heizen und wird vor dem Baden ausgelüftet. Das Ergebnis ist besonders sanfte Hitze mit Rauchduft. Eine Rauchsauna wird meist im Voraus als eigene Zeit gebucht.",
    },
  },
  {
    term: {
      fi: "Caravaanari",
      en: "Caravaanari – caravan traveller",
      es: "Caravaanari – viajero en caravana/autocaravana",
      de: "Caravaanari – Wohnmobil-/Wohnwagenreisende",
    },
    explanation: {
      fi: "Matkailuautolla tai asuntovaunulla matkustava. Suomessa caravaanarit yöpyvät leirintäalueilla ja matkaparkeissa; palvelut, kausi ja talviaukiolo vaihtelevat paikasta toiseen, joten ne tarkistetaan aina alueen omalta sivulta.",
      en: "Someone travelling by motorhome or caravan. In Finland caravan travellers stay at campsites and motorhome stopovers; services, season and winter opening vary by place, so always check the site's own page.",
      es: "Persona que viaja en autocaravana o caravana. En Finlandia pernoctan en campings y áreas de autocaravanas; servicios, temporada y apertura invernal varían según el lugar, así que comprueba siempre la página del sitio.",
      de: "Wer mit Wohnmobil oder Wohnwagen reist. In Finnland übernachten Caravanreisende auf Campingplätzen und Wohnmobilstellplätzen; Leistungen, Saison und Winteröffnung unterscheiden sich je nach Ort – immer auf der Seite des Platzes prüfen.",
    },
  },
  {
    term: {
      fi: "Mökki",
      en: "Mökki – cottage",
      es: "Mökki – cabaña",
      de: "Mökki – Ferienhaus",
    },
    explanation: {
      fi: "Suomalainen vapaa-ajan asunto, usein järven tai meren rannalla omalla saunalla. Mökin varustelu vaihtelee yksinkertaisesta ylelliseen, joten vesi, sähkö, liinavaatteet ja loppusiivous tarkistetaan varauksen yhteydessä.",
      en: "A Finnish holiday cottage, often by a lake or the sea with its own sauna. Facilities range from simple to luxurious, so check water, electricity, bed linen and final cleaning when booking.",
      es: "Casa de vacaciones finlandesa, a menudo junto a un lago o el mar y con sauna propia. El equipamiento va de sencillo a lujoso: comprueba agua, electricidad, ropa de cama y limpieza final al reservar.",
      de: "Ein finnisches Ferienhaus, oft am See oder Meer mit eigener Sauna. Die Ausstattung reicht von einfach bis luxuriös – Wasser, Strom, Bettwäsche und Endreinigung bei der Buchung prüfen.",
    },
  },
];

export const practicalBasicsTitle: LocalizedText = {
  fi: "Matkustamisen perusfaktat",
  en: "Travel basics",
  es: "Datos básicos para viajar",
  de: "Grundlagen für die Reise",
};

export const practicalBasics: LocalizedList = {
  fi: [
    "Lentokentät: Helsinki-Vantaa (HEL) on Suomen pääkenttä ja Turussa on oma kenttänsä (TKU). Tarkista lennot ja yhteydet aina lentoyhtiöltä ja kentän sivuilta.",
    "Vuokra-auto: autoja vuokrataan lentokentillä ja kaupungeissa. Varaa etukäteen ja tarkista vuokraehdot, vakuutus ja talvirenkaat vuokraamosta.",
    "Lautat: saaristoon kuljetaan lautoilla ja yhteysaluksilla, joiden aikataulut ja kaudet vaihtelevat. Tarkista aikataulu liikennöitsijältä ennen matkaa.",
    "Raha: valuutta on euro (EUR) ja korttimaksu toimii lähes kaikkialla; pieni käteinen on hyvä varalla maaseudulla.",
    "Talviaukiolo: monet kahvilat, kohteet ja palvelut ovat kausiluonteisia tai auki rajoitetusti talvella. Tarkista aukiolo aina palveluntarjoajalta ennen lähtöä.",
  ],
  en: [
    "Airports: Helsinki Airport (HEL) is Finland's main gateway and Turku has its own airport (TKU). Always check flights and connections with the airline and the airport.",
    "Rental car: cars are rented at airports and in towns. Book in advance and check rental terms, insurance and winter tyres with the rental company.",
    "Ferries: the archipelago is reached by ferries and connection boats whose timetables and seasons vary. Check the timetable with the operator before travelling.",
    "Money: the currency is the euro (EUR) and card payment works almost everywhere; a little cash is a good backup in the countryside.",
    "Winter opening: many cafés, sights and services are seasonal or open limited hours in winter. Always check opening times with the provider before you go.",
  ],
  es: [
    "Aeropuertos: Helsinki-Vantaa (HEL) es la puerta principal de Finlandia y Turku tiene su propio aeropuerto (TKU). Comprueba vuelos y conexiones con la aerolínea y el aeropuerto.",
    "Coche de alquiler: se alquilan coches en aeropuertos y ciudades. Reserva con antelación y comprueba condiciones, seguro y neumáticos de invierno con la empresa.",
    "Ferris: al archipiélago se llega en ferris y barcos de enlace, con horarios y temporadas variables. Comprueba el horario con el operador antes de viajar.",
    "Dinero: la moneda es el euro (EUR) y el pago con tarjeta funciona casi en todas partes; algo de efectivo ayuda en el campo.",
    "Apertura en invierno: muchos cafés, lugares y servicios son de temporada o abren con horario reducido en invierno. Comprueba siempre los horarios con el proveedor.",
  ],
  de: [
    "Flughäfen: Helsinki-Vantaa (HEL) ist Finnlands Haupttor, Turku hat einen eigenen Flughafen (TKU). Flüge und Anschlüsse immer bei Airline und Flughafen prüfen.",
    "Mietwagen: Autos werden an Flughäfen und in Städten vermietet. Im Voraus buchen und Mietbedingungen, Versicherung und Winterreifen beim Vermieter prüfen.",
    "Fähren: In die Schären geht es mit Fähren und Verbindungsschiffen, deren Fahrpläne und Saisons variieren. Fahrplan vor der Reise beim Betreiber prüfen.",
    "Geld: Die Währung ist der Euro (EUR), Kartenzahlung geht fast überall; etwas Bargeld hilft auf dem Land.",
    "Winteröffnung: Viele Cafés, Sehenswürdigkeiten und Leistungen sind saisonal oder im Winter nur eingeschränkt geöffnet. Öffnungszeiten immer beim Anbieter prüfen.",
  ],
};
