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
      fi: "Hiljaisuus, sauna ja vesi ovat suomalaisen romantiikan ydin. Valitse järvimökki, saaristomajatalo tai kartano ja varaa suoraan palveluntarjoajalta.",
      en: "Silence, sauna and water are the heart of Finnish romance. Choose a lakeside cottage, an archipelago guesthouse or a manor and book directly with the provider.",
      es: "El silencio, la sauna y el agua son el corazón del romanticismo finlandés. Elige una cabaña junto al lago, una casa rural en el archipiélago o una mansión y reserva directamente con el proveedor.",
      de: "Stille, Sauna und Wasser sind das Herz finnischer Romantik. Wählen Sie ein Ferienhaus am See, eine Pension in den Schären oder ein Herrenhaus und buchen Sie direkt beim Anbieter.",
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
      fi: "Muumimaailma Naantalissa, uimarannat, eläimet ja lyhyet etäisyydet tekevät Varsinais-Suomesta helpon perheloman. Tarkista liput ja aukiolo aina järjestäjältä.",
      en: "Moominworld in Naantali, swimming beaches, animals and short distances make Southwest Finland an easy family holiday. Always check tickets and opening times with the organiser.",
      es: "Moominworld en Naantali, playas, animales y distancias cortas hacen del suroeste de Finlandia unas vacaciones familiares fáciles. Comprueba siempre entradas y horarios con el organizador.",
      de: "Die Mumins-Welt in Naantali, Badestrände, Tiere und kurze Wege machen Südwestfinnland zu einem leichten Familienurlaub. Tickets und Öffnungszeiten immer beim Veranstalter prüfen.",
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
      fi: "Maatilat, tilapuodit, ruukkikylät ja isäntäväen oma tarina. Mathildedal, Teijo ja Särkisalo ovat maaseudun ja ruukkikylien kohteita.",
      en: "Farms, farm shops, ironworks villages and the hosts' own story. Mathildedal, Teijo and Särkisalo are countryside and ironworks-village destinations.",
      es: "Granjas, tiendas de granja, pueblos herreros y la historia de los anfitriones. Mathildedal, Teijo y Särkisalo son destinos de campo y pueblos herreros.",
      de: "Bauernhöfe, Hofläden, Hüttendörfer und die Geschichte der Gastgeber. Mathildedal, Teijo und Särkisalo sind Ziele auf dem Land und in Hüttendörfern.",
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
      fi: "Savusauna, rantasauna, avantouinti ja hiljaisuus. Suomalainen sauna ei ole ohjelmanumero vaan tapa pysähtyä – varaa oma vuorosi suoraan saunan pitäjältä.",
      en: "Smoke sauna, shore sauna, winter swimming and silence. A Finnish sauna is not a programme item but a way to slow down – book your own session directly with the sauna keeper.",
      es: "Sauna de humo, sauna junto al agua, baño invernal y silencio. La sauna finlandesa no es un espectáculo, es una forma de parar: reserva tu turno directamente.",
      de: "Rauchsauna, Strandsauna, Winterschwimmen und Stille. Die finnische Sauna ist kein Programmpunkt, sondern eine Art anzuhalten – buchen Sie Ihre Zeit direkt beim Saunabetreiber.",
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
      fi: "Kansallispuistot, melonta, vaellus ja saariston vedet. Teijon kansallispuisto ja Saaristomeri tarjoavat seikkailun ilman ruuhkia.",
      en: "National parks, kayaking, hiking and archipelago waters. Teijo National Park and the Archipelago Sea offer adventure without crowds.",
      es: "Parques nacionales, kayak, senderismo y aguas del archipiélago. El Parque Nacional de Teijo y el mar del Archipiélago ofrecen aventura sin multitudes.",
      de: "Nationalparks, Kajakfahren, Wandern und Schärengewässer. Der Nationalpark Teijo und das Schärenmeer bieten Abenteuer ohne Gedränge.",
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
      fi: "Saariston rengastie on Suomen tunnetuin pyöräreitti: lautat, kylät ja satamat rytmittävät päivää. Vuokraa pyörä paikallisesti ja yövy reitin varrella.",
      en: "The Archipelago Trail is Finland's best-known cycling route: ferries, villages and harbours set the rhythm of the day. Rent a bike locally and stay along the route.",
      es: "La ruta del archipiélago es la ruta ciclista más conocida de Finlandia: ferris, pueblos y puertos marcan el ritmo. Alquila la bici localmente y duerme en la ruta.",
      de: "Die Schärenringstraße ist Finnlands bekannteste Radroute: Fähren, Dörfer und Häfen geben den Tagesrhythmus vor. Fahrrad lokal mieten und entlang der Route übernachten.",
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
      fi: "Meri, mökki, vene ja rauhallinen kalastuspäivä. Särkisalon ja Kemiönsaaren saaristo sopii kalastuslomaan – tarkista kalastusluvat ja oppaat palveluntarjoajalta.",
      en: "Sea, cottage, boat and a quiet day of fishing. The Särkisalo and Kimitoön archipelagos suit a fishing holiday – check fishing permits and guides with the provider.",
      es: "Mar, cabaña, barco y un día tranquilo de pesca. Los archipiélagos de Särkisalo y Kimitoön son ideales: comprueba permisos y guías con el proveedor.",
      de: "Meer, Ferienhaus, Boot und ein ruhiger Angeltag. Die Schären von Särkisalo und Kimitoön eignen sich für Angelurlaub – Angelscheine und Guides beim Anbieter prüfen.",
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
      fi: "Majakat, puuteltat, glamping ja historialliset rakennukset. Bengtskärin majakka ja Storfinnhovan glamping ovat elämyksiä jo itsessään.",
      en: "Lighthouses, tree tents, glamping and historic buildings. The Bengtskär lighthouse and Storfinnhova glamping are experiences in themselves.",
      es: "Faros, tiendas en los árboles, glamping y edificios históricos. El faro de Bengtskär y el glamping de Storfinnhova ya son una experiencia.",
      de: "Leuchttürme, Baumzelte, Glamping und historische Gebäude. Der Leuchtturm Bengtskär und das Storfinnhova-Glamping sind Erlebnisse für sich.",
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
      fi: "Kyläpanimo, leipomot, tilapuodit ja satamaravintolat. Suomalainen lähiruoka maistuu parhaalta siellä, missä se on tehty.",
      en: "A village brewery, bakeries, farm shops and harbour restaurants. Finnish local food tastes best where it was made.",
      es: "Cervecería del pueblo, panaderías, tiendas de granja y restaurantes del puerto. La comida local finlandesa sabe mejor donde se hace.",
      de: "Dorfbrauerei, Bäckereien, Hofläden und Hafenrestaurants. Finnische Regionalküche schmeckt dort am besten, wo sie gemacht wird.",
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

export type RouteEntry = PortalEntry & {
  days: LocalizedText;
  stops: LocalizedList;
};

export const routes: RouteEntry[] = [
  {
    slug: "weekend-southwest",
    image: photoLibrary.mathildedalHarbour,
    imageAlt: alt("Mathildedalin satama auringonlaskussa", "Mathildedal harbour at sunset", "Puerto de Mathildedal al atardecer", "Hafen von Mathildedal bei Sonnenuntergang"),
    title: { fi: "Viikonloppu Varsinais-Suomessa", en: "A weekend in Southwest Finland", es: "Un fin de semana en el suroeste de Finlandia", de: "Ein Wochenende in Südwestfinnland" },
    days: { fi: "2–3 päivää", en: "2–3 days", es: "2–3 días", de: "2–3 Tage" },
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
