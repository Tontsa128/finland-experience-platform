import { Destination, Cabin, Experience, BlogPost, Locale } from "@/types";
import { photoLibrary } from "@/lib/photo-library";
import { providerImages } from "@/lib/provider-images";

const summerMathildedal = photoLibrary.mathildedalHarbour;
const naantaliSummer = photoLibrary.naantaliOldTown;
const alandSea = photoLibrary.aland;
const archipelagoRoad = photoLibrary.turkuAura;
const mathildedalHouse = photoLibrary.mathildedalVillage;

export const destinations: Destination[] = [
  {
    id: "salo",
    slug: "salo-mathildedal",
    name: { fi: "Salo & Mathildedal", es: "Salo y Mathildedal", en: "Salo & Mathildedal", de: "Salo & Mathildedal" },
    description: {
      fi: "Etelä-Suomen hidasta kesää parhaimmillaan: historiallinen Mathildedalin ruukkikylä, Teijon kansallispuisto, meri, metsäpolut, saunat ja pienet paikalliset palvelut. Täällä ei tarvitse suorittaa lomaa.",
      es: "Un verano tranquilo en el suroeste de Finlandia: Mathildedal, un antiguo pueblo siderúrgico junto al mar, el Parque Nacional de Teijo, saunas, bosques y pequeños negocios locales. Ideal para quedarse una o dos semanas.",
      en: "Slow Finnish summer at its best: the historic Mathildedal ironworks village, Teijo National Park, the sea, forests, saunas and small local businesses. A natural choice for an unhurried one- or two-week stay.",
      de: "Langsamer finnischer Sommer von seiner besten Seite: das historische Hüttendorf Mathildedal, der Nationalpark Teijo, Meer, Wälder, Saunen und kleine lokale Betriebe. Eine natürliche Wahl für einen entspannten Aufenthalt von ein bis zwei Wochen."
    },
    shortDescription: {
      fi: "Ruukkikylä, meri, metsä ja rauhallinen kesäloma",
      es: "Pueblo histórico, mar, bosque y vacaciones tranquilas",
      en: "Ironworks village, sea, forest and slow summer days",
      de: "Hüttendorf, Meer, Wald und langsame Sommertage"
    },
    region: "Southwest Finland",
    images: [summerMathildedal, mathildedalHouse],
    imageAlts: [{ fi: "Mathildedalin satama auringonlaskussa", en: "Mathildedal harbour at sunset", es: "Puerto de Mathildedal al atardecer", de: "Hafen von Mathildedal bei Sonnenuntergang" },{ fi: "Mathildedalin historiallisia työläisasuntoja", en: "Historic workers' housing in Mathildedal", es: "Viviendas históricas de obreros en Mathildedal", de: "Historische Arbeiterhäuser in Mathildedal" }],
    priceFrom: 149,
    featured: true,
    coordinates: { lat: 60.166, lng: 22.954 },
    tags: ["mathildedal", "teijo", "summer", "sauna", "slow-travel"],
    accommodationIds: ["c1", "c2", "c3", "c4", "c5", "c6"],
    activities: ["Teijo National Park hiking", "kayaking & SUP on Lake Matildanjärvi", "cycling & mountain biking", "summer theatre", "local cafés, brewery & boutiques", "smoke sauna and lake swimming"]
  },
  {
    id: "naantali",
    slug: "naantali",
    name: { fi: "Naantali & saaristo", es: "Naantali y el archipiélago", en: "Naantali & the Archipelago", de: "Naantali & die Schären" },
    description: {
      fi: "Aurinkoinen Naantali yhdistää vanhankaupungin, meren, saariston ja kesäpäivien kiireettömyyden. Täältä voit tehdä retkiä Muumimaailmaan, Viikinkisaarelle ja lähisaarille tai vain viettää päivän rannalla ja ilta laiturilla.",
      es: "Naantali combina casco antiguo, mar, islas y el ritmo relajado del verano finlandés. Puedes visitar Moominworld, una isla vikinga o simplemente pasar el día junto al mar.",
      en: "Sunny Naantali combines an old town, sea views, islands and the relaxed rhythm of Finnish summer. Visit Moominworld, a Viking island or simply spend the day by the water.",
      de: "Das sonnige Naantali verbindet Altstadt, Meerblick, Inseln und den entspannten Rhythmus des finnischen Sommers. Besuchen Sie die Mumins-Welt oder eine Wikingerinsel – oder verbringen Sie den Tag einfach am Wasser."
    },
    shortDescription: {
      fi: "Vanha kaupunki, saaristo, Muumimaailma ja kesäillat",
      es: "Casco antiguo, archipiélago, Moominworld y noches de verano",
      en: "Old town, archipelago, Moominworld and long summer evenings",
      de: "Altstadt, Schären, Mumins-Welt und lange Sommerabende"
    },
    region: "Southwest Finland",
    images: [naantaliSummer, photoLibrary.naantaliHarbour],
    imageAlts: [{ fi: "Naantalin vanhankaupungin puutaloja", en: "Wooden houses in Naantali Old Town", es: "Casas de madera en el casco antiguo de Naantali", de: "Holzhäuser in der Altstadt von Naantali" },{ fi: "Naantalin satama ja kirkko", en: "Naantali harbour and church", es: "Puerto e iglesia de Naantali", de: "Hafen und Kirche von Naantali" }],
    priceFrom: 69,
    featured: true,
    coordinates: { lat: 60.467, lng: 22.025 },
    tags: ["naantali", "archipelago", "midsummer", "family"],
    accommodationIds: ["c7", "c8", "c9"],
    activities: ["Moominworld", "Viking Island day trip", "kayaking & boating", "old town walks", "cycling", "beach and harbour evenings"]
  },
  {
    id: "aland",
    slug: "aland",
    name: { fi: "Ahvenanmaa", es: "Åland", en: "Åland Islands", de: "Åland-Inseln" },
    description: {
      fi: "Ahvenanmaa on saaristoloma, jossa meri on aina lähellä. Punaiset graniittikalliot, pyöräily, pienet satamat, mökit omalla saunalla ja pitkät valoisat illat sopivat täydellisesti rauhalliseen viikon tai kahden lomaan.",
      es: "Åland es una escapada de archipiélago donde el mar está siempre cerca. Granito rojo, ciclismo, pequeños puertos, cabañas con sauna y noches luminosas.",
      en: "Åland is an archipelago escape where the sea is always close. Red granite cliffs, cycling, small harbours, seaside cottages with saunas and long Nordic summer evenings.",
      de: "Åland ist ein Schärenparadies, in dem das Meer immer nah ist. Rote Granitfelsen, Radfahren, kleine Häfen, Ferienhäuser am Meer mit Sauna und lange nordische Sommerabende."
    },
    shortDescription: {
      fi: "Meri, punainen graniitti, pyöräily ja saariston rauha",
      es: "Mar, granito rojo, ciclismo y paz del archipiélago",
      en: "Sea, red granite, cycling and island calm",
      de: "Meer, roter Granit, Radfahren und Inselruhe"
    },
    region: "Åland",
    images: [alandSea, photoLibrary.alandBadhusparken],
    imageAlts: [{ fi: "Kastelholman linna Ahvenanmaalla", en: "Kastelholm Castle in Åland", es: "Castillo de Kastelholm en Åland", de: "Schloss Kastelholm auf Åland" },{ fi: "Badhusparkenin paviljonki ja polkupyörä Maarianhaminassa", en: "Badhusparken pavilion and a bicycle in Mariehamn", es: "Pabellón de Badhusparken y una bicicleta en Mariehamn", de: "Pavillon im Badhusparken und ein Fahrrad in Mariehamn" }],
    priceFrom: 180,
    featured: true,
    coordinates: { lat: 60.178, lng: 19.915 },
    tags: ["aland", "islands", "cycling", "sea", "summer"],
    accommodationIds: ["c10", "c11", "c12"],
    activities: ["island cycling", "kayaking", "sea swimming", "Kastelholm & Bomarsund", "local food", "sunset by the harbour"]
  },
  {
    id: "hanko",
    slug: "hanko",
    name: { fi: "Hanko & läntinen rannikko", es: "Hanko y la costa oeste", en: "Hanko & the Western Coast", de: "Hanko & die Westküste" },
    description: {
      fi: "Hiekkarantoja, huviloita, purjeveneitä ja vanhan kylpyläkaupungin tunnelmaa. Hanko sopii hyvin merelliselle kesälomalle ja toimii myös porttina läntisen rannikon rauhallisiin saaristokohteisiin.",
      es: "Playas de arena, villas, veleros y el ambiente de una antigua ciudad balnearia. Hanko es ideal para unas vacaciones junto al mar.",
      en: "Sandy beaches, villas, sailing boats and the atmosphere of a historic seaside resort. Hanko is made for a relaxed coastal summer.",
      de: "Sandstrände, Villen, Segelboote und die Atmosphäre eines historischen Seebads. Hanko ist wie geschaffen für einen entspannten Sommer an der Küste."
    },
    shortDescription: {
      fi: "Hiekkarannat, meri ja läntisen rannikon kesä",
      es: "Playas, mar y verano en la costa oeste",
      en: "Beaches, sea and western-coast summer",
      de: "Strände, Meer und Sommer an der Westküste"
    },
    region: "Western Finland",
    images: [photoLibrary.hankoRegattaBeach, photoLibrary.hankoAerial],
    imageAlts: [{ fi: "Regattanrannan hiekkaranta Hangossa kesäpäivänä", en: "Regatta Beach in Hanko on a summer day", es: "Playa de Regatta en Hanko en un día de verano", de: "Regatta-Strand in Hanko an einem Sommertag" },{ fi: "Hanko ilmasta nähtynä", en: "Hanko seen from the air", es: "Hanko visto desde el aire", de: "Hanko aus der Luft" }],
    priceFrom: 120,
    featured: false,
    coordinates: { lat: 59.823, lng: 22.969 },
    tags: ["hanko", "beach", "cycling", "sea"],
    accommodationIds: ["c13"],
    activities: ["beaches", "cycling", "sailing", "nature trails", "harbour cafés", "day trips along the coast"]
  },
  {
    id: "rosala",
    slug: "rosala",
    name: { fi: "Rosala", es: "Rosala", en: "Rosala", de: "Rosala" },
    description: {
      fi: "Kemiönsaaren Rosala on pieni saaristokohde, jossa historia, meri ja paikallinen kyläelämä kohtaavat. Rosalan Viikinkikeskuksessa voi tutustua viikinkiajan historiaan, viikinkikylään, näyttelyihin, kahvilaan ja museokauppaan.",
      es: "Rosala, en Kemiönsaari, es un pequeño destino de archipiélago donde se encuentran historia, mar y vida local. El Centro Vikingo de Rosala ofrece un pueblo vikingo reconstruido, exposiciones, café y tienda.",
      en: "Rosala on Kemiönsaari is a small archipelago destination where history, sea and local village life meet. Rosala Viking Centre brings the area's Viking-age history to life through its reconstructed village, exhibitions, café and shop.",
      de: "Rosala auf Kemiönsaari ist ein kleines Schärenziel, an dem Geschichte, Meer und dörfliches Leben aufeinandertreffen. Das Wikingerzentrum Rosala lässt die Wikingerzeit der Region mit rekonstruiertem Dorf, Ausstellungen, Café und Laden lebendig werden."
    },
    shortDescription: {
      fi: "Viikinkihistoriaa, saaristoa ja kyläelämää Kemiönsaarella",
      es: "Historia vikinga, archipiélago y vida local en Kemiönsaari",
      en: "Viking history, archipelago and local island life on Kemiönsaari",
      de: "Wikingergeschichte, Schären und Inselleben auf Kemiönsaari"
    },
    region: "Kemiönsaari · Southwest Finland",
    images: [photoLibrary.rosalaVikingCentre, photoLibrary.rosalaVikingHall],
    imageAlts: [{ fi: "Rosalan Viikinkikeskus", en: "Rosala Viking Centre", es: "Centro Vikingo de Rosala", de: "Wikingerzentrum Rosala" },{ fi: "Rosalan Viikinkikeskuksen päällikön halli illalla", en: "The chieftain's hall at Rosala Viking Centre in the evening", es: "La sala del jefe del Centro Vikingo de Rosala al anochecer", de: "Die Häuptlingshalle des Wikingerzentrums Rosala am Abend" }],
    priceFrom: 0,
    featured: false,
    tags: ["rosala", "viking", "archipelago", "history", "kemionsaari"],
    activities: ["Rosala Viking Centre", "Viking village and exhibitions", "island cycling", "sea and archipelago scenery", "Bengtskär day-trip connections"]
  },
  {
    id: "porvoo",
    slug: "porvoo",
    name: { fi: "Porvoo", es: "Porvoo", en: "Porvoo", de: "Porvoo" },
    description: {
      fi: "Porvoon vanhakaupunki yhdistää punamultaiset jokirannan makasiinit, mutkittelevat mukulakivikadut, puutalot, kahvilat, ravintolat ja pienet putiikit. Kaupunki sopii myös luonto- ja saaristopäivän tukikohdaksi.",
      es: "El casco histórico de Porvoo combina almacenes rojos junto al río, calles empedradas, casas de madera, cafés, restaurantes y pequeñas tiendas. La ciudad también ofrece naturaleza y experiencias de archipiélago.",
      en: "Old Porvoo brings together red-ochre riverside warehouses, winding cobbled streets, wooden houses, cafés, restaurants and small boutiques. The city also offers nature and archipelago experiences.",
      de: "Alt-Porvoo vereint rotbraune Speicherhäuser am Fluss, verwinkelte Kopfsteinpflastergassen, Holzhäuser, Cafés, Restaurants und kleine Boutiquen. Auch Natur- und Schärenerlebnisse bietet die Stadt."
    },
    shortDescription: {
      fi: "Vanha Porvoo, jokiranta, kulttuuri ja saariston läheisyys",
      es: "Casco antiguo, río, cultura y cercanía al archipiélago",
      en: "Old Town, riverside life, culture and nearby archipelago",
      de: "Altstadt, Leben am Fluss, Kultur und nahe Schären"
    },
    region: "Eastern Uusimaa · Southern Finland",
    images: [photoLibrary.porvoo],
    imageAlts: [{ fi: "Porvoon vanhakaupunki ja jokirannan makasiinit", en: "Old Porvoo and its riverside warehouses", es: "Casco antiguo de Porvoo y sus almacenes junto al río", de: "Altstadt von Porvoo und die Lagerhäuser am Fluss" }],
    priceFrom: 0,
    featured: false,
    coordinates: { lat: 60.393, lng: 25.665 },
    tags: ["porvoo", "old-town", "culture", "food", "archipelago"],
    activities: ["Old Porvoo walks", "Porvoo Cathedral", "cafés and restaurants", "design and boutiques", "National Urban Park", "archipelago outings"]
  },
  {
    id: "southeast",
    slug: "southeast-finland",
    name: { fi: "Kaakkois-Suomi", es: "Sureste de Finlandia", en: "Southeast Finland", de: "Südostfinnland" },
    description: {
      fi: "Merenlahdet, linnoituskaupungit, saaristo ja metsäiset järvimaisemat tekevät Kaakkois-Suomesta kiinnostavan kesäkohteen. Kotka, Hamina ja Loviisa sopivat hyvin rauhalliseen lomaan, jossa voi yhdistää rannikon ja luonnon.",
      es: "Bahías, ciudades históricas, islas y paisajes de lagos y bosques forman un rincón diferente del verano finlandés. Kotka, Hamina y Loviisa combinan costa y naturaleza.",
      en: "Bays, historic towns, islands and forested lake landscapes create a different side of Finnish summer. Kotka, Hamina and Loviisa combine coast and nature.",
      de: "Buchten, historische Städte, Inseln und bewaldete Seenlandschaften zeigen eine andere Seite des finnischen Sommers. Kotka, Hamina und Loviisa verbinden Küste und Natur."
    },
    shortDescription: {
      fi: "Saaristoa, historiaa ja luonnonrauhaa",
      es: "Archipiélago, historia y naturaleza",
      en: "Archipelago, history and quiet nature",
      de: "Schären, Geschichte und stille Natur"
    },
    region: "Southeast Finland",
    images: [photoLibrary.hamina, photoLibrary.loviisaWoodenHouses],
    imageAlts: [{ fi: "Raittiustalo Haminassa", en: "The Raittiustalo building in Hamina", es: "El edificio Raittiustalo en Hamina", de: "Das Raittiustalo-Gebäude in Hamina" },{ fi: "Loviisan puutalokatu", en: "A wooden-house street in Loviisa", es: "Una calle de casas de madera en Loviisa", de: "Eine Holzhäuserstraße in Loviisa" }],
    priceFrom: 100,
    featured: false,
    coordinates: { lat: 60.466, lng: 26.945 },
    tags: ["southeast", "coast", "nature", "history"],
    accommodationIds: ["c14"],
    activities: ["Kotka seaside parks", "Hamina old town", "Loviisa day trip", "kayaking", "cycling", "local markets and cafés"]
  },
  {
    id: "turku",
    slug: "turku",
    name: { fi: "Turku & saaristo", es: "Turku y el archipiélago", en: "Turku & the Archipelago", de: "Turku & die Schären" },
    description: {
      fi: "Turku on helppo yhdistää saaristolomaan. Aurajoki, linna, museot, ravintolat ja saaristotiet antavat lomalle kaupunkipäivän ja luonnon rauhan samassa paketissa – ilman valmismatkaa.",
      es: "Turku es una puerta natural al archipiélago. Río Aura, castillo, museos, restaurantes y rutas insulares permiten combinar ciudad y naturaleza.",
      en: "Turku is a natural gateway to the archipelago. The Aura River, castle, museums, restaurants and island routes make it easy to combine city days with nature.",
      de: "Turku ist das natürliche Tor zu den Schären. Fluss Aura, Burg, Museen, Restaurants und Inselrouten machen es leicht, Stadttage mit Natur zu verbinden."
    },
    shortDescription: {
      fi: "Aurajoki, historia ja saariston portti",
      es: "Río Aura, historia y puerta al archipiélago",
      en: "Aura River, history and gateway to the islands",
      de: "Fluss Aura, Geschichte und Tor zu den Inseln"
    },
    region: "Southwest Finland",
    images: [archipelagoRoad, photoLibrary.turkuCastle],
    imageAlts: [{ fi: "Aurajoki Turussa", en: "The Aura River in Turku", es: "El río Aura en Turku", de: "Der Fluss Aura in Turku" },{ fi: "Turun linna", en: "Turku Castle", es: "Castillo de Turku", de: "Burg Turku" }],
    priceFrom: 110,
    featured: false,
    coordinates: { lat: 60.452, lng: 22.267 },
    tags: ["turku", "culture", "archipelago", "summer"],
    activities: ["Turku Castle", "Aura River", "archipelago cycling", "boat trips", "museums & markets", "local food"]
  }
  ,
  {
    id: "kemionsaari",
    slug: "kemionsaari",
    name: { fi: "Kemiö ja Kemiönsaari", es: "Kimitoön y el archipiélago", en: "Kimitoön and the Archipelago", de: "Kimitoön und die Schären" },
    description: {
      fi: "Saariston oma rytmi, vanhat ruukkimaisemat, pienet kylät, satamat, lähiruoka ja ulkosaariston retket. Kemiönsaari yhdistää paikallisen elämän ja Saaristomeren luonnon.",
      es: "El ritmo tranquilo del archipiélago, pueblos históricos, puertos, gastronomía local y excursiones a las islas exteriores. Kimitoön combina la vida local con la naturaleza del mar del Archipiélago.",
      en: "The gentle rhythm of island life, historic villages, harbours, local food and trips to the outer islands. Kimitoön combines everyday local life with the nature of the Archipelago Sea.",
      de: "Der sanfte Rhythmus des Insellebens, historische Dörfer, Häfen, lokale Küche und Ausflüge zu den äußeren Inseln. Kimitoön verbindet alltägliches Leben vor Ort mit der Natur des Schärenmeers."
    },
    shortDescription: {
      fi: "Saaristokyliä, satamia, lähiruokaa ja merellisiä retkiä",
      es: "Pueblos isleños, puertos, productos locales y excursiones marítimas",
      en: "Island villages, harbours, local food and sea adventures",
      de: "Inseldörfer, Häfen, lokale Küche und Meeresabenteuer"
    },
    region: "Southwest Finland",
    images: [photoLibrary.bengtskarLighthouse, photoLibrary.turkuArchipelago],
    imageAlts: [{ fi: "Bengtskärin majakka Kemiönsaaren ulkosaaristossa", en: "Bengtskär lighthouse in the outer archipelago of Kimitoön", es: "Faro de Bengtskär en el archipiélago exterior de Kimitoön", de: "Leuchtturm Bengtskär in den äußeren Schären von Kimitoön" },{ fi: "Kallioinen saaristoranta Saaristomerellä", en: "Rocky archipelago shore in the Archipelago Sea", es: "Costa rocosa en el mar del Archipiélago", de: "Felsige Schärenküste in der Schärensee" }],
    priceFrom: 0,
    featured: true,
    coordinates: { lat: 60.167, lng: 22.729 },
    tags: ["kemionsaari", "kimitoon", "archipelago", "kasnas", "rosala", "local-food"],
    accommodationIds: [],
    activities: ["Dalsbruk harbour and historic ironworks", "Kasnäs and ferry connections", "Rosala Viking Centre", "Bengtskär lighthouse trips", "Sagalund open-air museum", "local cafés, shops and seasonal markets"]
  }
];

export const cabins: Cabin[] = [
  {
    id: "c1", slug: "matilda-villas", name: { fi: "Matilda Villas", es: "Matilda Villas", en: "Matilda Villas", de: "Matilda Villas" },
    description: {
      fi: "18 laadukasta huvilaa Mathildedalin merellisessä ruukkikylässä. Villa Taimi alkaa 190 €/yö ja Villa Kukka on suurempi vaihtoehto. Oma sauna, takka, keittiö, terassi ja yksityinen ranta-alue.",
      es: "18 villas junto al mar en Mathildedal. Villa Taimi desde 190 € por noche; las villas ofrecen sauna privada, chimenea, cocina y acceso a la playa.",
      en: "18 quality villas by the sea in Mathildedal. Villa Taimi from €190/night, with private sauna, fireplace, kitchen, terrace and beach access.",
      de: "18 hochwertige Villen am Meer in Mathildedal. Villa Taimi ab 190 €/Nacht, mit eigener Sauna, Kamin, Küche, Terrasse und Strandzugang."
    },
    location: "Mathildedal, Salo",
    region: "Southwest Finland",
    pricePerNight: 190,
    images: [providerImages["cabins:c1"].image, "https://cdn-datahub.visitfinland.com/images/f9ad30d0-0a6f-11f0-88da-256e05b1f1a0.jpeg?s=1600"],
    imageAlts: [{ fi: "Matilda Villas Mathildedalissa", en: "Matilda Villas in Mathildedal", es: "Matilda Villas en Mathildedal", de: "Matilda Villas in Mathildedal" },{ fi: "Matilda Villasin huvila Mathildedalissa", en: "A Matilda Villas villa in Mathildedal", es: "Una villa de Matilda Villas en Mathildedal", de: "Eine Villa der Matilda Villas in Mathildedal" }],
    features: ["private sauna", "fireplace", "kitchen", "terrace", "beach", "bicycles"],
    maxGuests: 6, bedrooms: 2, coordinates: { lat: 60.166, lng: 22.954 }, type: "villa",
    bookingUrl: "https://www.matildavillas.fi/en", provider: "Matilda Villas",
    priceNote: { fi: "Hinta alkaen 190 €/yö, tarkista ajantasainen hinta ja saatavuus palveluntarjoajalta.", es: "Desde 190 €/noche; confirma el precio y la disponibilidad con el proveedor.", en: "From €190/night; confirm current price and availability with the provider.", de: "Ab 190 €/Nacht; aktuellen Preis und Verfügbarkeit beim Anbieter bestätigen." }
  },
  {
    id: "c2", slug: "matri-house", name: { fi: "Matri House", es: "Matri House", en: "Matri House", de: "Matri House" },
    description: {
      fi: "Vuonna 1840 rakennettu boutique-majoitus Mathildedalin sydämessä. Huoneet ovat yksilöllisiä ja aamiainen kuuluu hintaan. Kesäkauden hinnat näkyvät palveluntarjoajan varausjärjestelmässä.",
      es: "Una casa boutique construida en 1840 en el corazón de Mathildedal. Habitaciones individuales y desayuno incluido.",
      en: "A restored 1840 boutique house in the heart of Mathildedal, with individually designed rooms and breakfast included.",
      de: "Ein restauriertes Boutique-Haus von 1840 im Herzen von Mathildedal, mit individuell gestalteten Zimmern und Frühstück inklusive."
    },
    location: "Mathildedal, Salo",
    region: "Southwest Finland",
    pricePerNight: 180,
    images: [providerImages["cabins:c2"].image],
    imageAlts: [{ fi: "Matri House Mathildedalissa", en: "Matri House in Mathildedal", es: "Matri House en Mathildedal", de: "Matri House in Mathildedal" }],
    features: ["historic house", "breakfast", "garden", "design", "village centre"],
    maxGuests: 4, bedrooms: 1, coordinates: { lat: 60.166, lng: 22.956 }, type: "hotel",
    bookingUrl: "https://matrihouse.fi/", provider: "Matri House",
    priceNote: { fi: "Visit Finland ilmoittaa hinnan alkaen 180 €; ajantasainen huonehinta tarkistetaan palveluntarjoajalta.", es: "Visit Finland indica desde 180 €; confirma la tarifa actual con el proveedor.", en: "Visit Finland lists rates from €180; confirm the current room rate with the provider.", de: "Visit Finland nennt Preise ab 180 €; aktuellen Zimmerpreis beim Anbieter bestätigen." }
  },
  {
    id: "c3", slug: "mathildan-marina", name: { fi: "Mathildan Marina", es: "Mathildan Marina", en: "Mathildan Marina", de: "Mathildan Marina" },
    description: {
      fi: "Pieni kuuden huoneen satamahotelli aivan meren äärellä. Vuoden 2026 hinnasto alkaa 149 €/vrk yhdelle ja 179 €/vrk kahdelle alakerran huoneessa; aamupala sisältyy.",
      es: "Pequeño hotel portuario de seis habitaciones junto al mar. Las tarifas 2026 empiezan en 149 € para una persona y 179 € para dos; desayuno incluido.",
      en: "A six-room harbour hotel by the sea. The 2026 rates start at €149 for one guest and €179 for two in the ground-floor rooms; breakfast included.",
      de: "Ein Hafenhotel mit sechs Zimmern am Meer. Die Preise 2026 beginnen bei 149 € für eine Person und 179 € für zwei in den Zimmern im Erdgeschoss; Frühstück inklusive."
    },
    location: "Mathildedal harbour",
    region: "Southwest Finland",
    pricePerNight: 179,
    images: [providerImages["cabins:c3"].image],
    imageAlts: [{ fi: "Mathildan Marina Mathildedalin satamassa", en: "Mathildan Marina in Mathildedal harbour", es: "Mathildan Marina en el puerto de Mathildedal", de: "Mathildan Marina im Hafen von Mathildedal" }],
    features: ["harbour", "breakfast", "sea view", "restaurant", "wifi"],
    maxGuests: 4, bedrooms: 1, coordinates: { lat: 60.166, lng: 22.960 }, type: "hotel",
    bookingUrl: "https://mathildanmarina.fi/majoitus/", provider: "Mathildan Marina",
    priceNote: { fi: "Mathildan Marinan vuoden 2026 hinnasto: 2 hh alkaen 179 €/vrk. Hinnat sisältävät aamupalan.", es: "Tarifas 2026: habitación doble desde 179 €/noche, desayuno incluido.", en: "2026 rates: double room from €179/night, breakfast included.", de: "Preise 2026: Doppelzimmer ab 179 €/Nacht, Frühstück inklusive." }
  },
  {
    id: "c4", slug: "matildanjärvi-cabins", name: { fi: "Matildanjärven mökit", es: "Cabañas de Matildanjärvi", en: "Matildanjärvi Cabins", de: "Matildanjärvi-Hütten" },
    description: {
      fi: "Pienet luontomökit Teijon kansallispuistossa. Polut, uimarannat, kalastus, vuokrakalusto ja sauna ovat lähellä. Erinomainen tukikohta viikon tai kahden luonnonlomalle.",
      es: "Pequeñas cabañas en el Parque Nacional de Teijo, cerca de senderos, playas, pesca, alquiler de equipos y sauna.",
      en: "Small nature cabins in Teijo National Park, close to trails, beaches, fishing, equipment rental and sauna.",
      de: "Kleine Naturhütten im Nationalpark Teijo, nahe Wanderwegen, Stränden, Angeln, Ausrüstungsverleih und Sauna."
    },
    location: "Teijo National Park, Salo",
    region: "Southwest Finland",
    pricePerNight: 100,
    images: [providerImages["cabins:c4"].image],
    imageAlts: [{ fi: "Matildanjärven mökit Teijon kansallispuistossa", en: "Matildanjärvi cabins in Teijo National Park", es: "Cabañas de Matildanjärvi en el Parque Nacional de Teijo", de: "Ferienhäuser am Matildanjärvi im Nationalpark Teijo" }],
    features: ["national park", "lake", "sauna", "hiking", "fishing"],
    maxGuests: 4, bedrooms: 2, coordinates: { lat: 60.190, lng: 23.020 }, type: "cabin",
    bookingUrl: "https://naturaviva.fi/", provider: "Natura Viva / Matildanjärvi cabins",
    priceNote: { fi: "Ajantasainen hinta tarkistetaan varauspalvelusta.", es: "Consulta el precio actual en el sistema de reservas.", en: "Check the current rate in the booking system.", de: "Aktuellen Preis im Buchungssystem prüfen." }
  },
  {
    id: "c5", slug: "sarkisalo-seaside-cottages", name: { fi: "Särkisalon merenrantamökit", es: "Cabañas junto al mar en Särkisalo", en: "Särkisalo Seaside Cottages", de: "Ferienhäuser am Meer in Särkisalo" },
    description: {
      fi: "Ylöstalon kahdeksan saaristomökkiä tarjoavat yksityisyyttä, puulämmitteisen saunan, laiturin, soutuveneen ja ilta-auringon meren äärellä. Koot 4–10 henkilölle.",
      es: "Ocho cabañas en el archipiélago de Särkisalo, con sauna de leña, embarcadero, bote de remos y sol de tarde.",
      en: "Eight archipelago cottages in Särkisalo with wood-heated sauna, pier, rowing boat and evening sun. Options for 4–10 guests.",
      de: "Acht Schärenhäuser in Särkisalo mit holzbeheizter Sauna, Steg, Ruderboot und Abendsonne. Optionen für 4–10 Gäste."
    },
    location: "Särkisalo, Salo",
    region: "Southwest Finland",
    pricePerNight: 0,
    images: [providerImages["cabins:c5"].image],
    imageAlts: [{ fi: "Särkisalon merenrantamökit", en: "Särkisalo seaside cottages", es: "Cabañas junto al mar en Särkisalo", de: "Ferienhäuser am Meer in Särkisalo" }],
    features: ["sea", "private sauna", "pier", "rowing boat", "privacy"],
    maxGuests: 10, bedrooms: 4, coordinates: { lat: 60.080, lng: 22.950 }, type: "villa",
    bookingUrl: "https://www.ylostalo.fi/en/vuokramokit", provider: "Ylöstalo Farm",
    priceNote: { fi: "Hinta vaihtelee mökin ja ajankohdan mukaan – tarkista ajantasainen hinta palveluntarjoajalta.", es: "El precio depende de la cabaña y las fechas; confirma la tarifa con el proveedor.", en: "Price varies by cottage and dates; confirm the current rate with the provider.", de: "Preis je nach Haus und Termin; aktuellen Preis beim Anbieter bestätigen." }
  },
  {
    id: "c6", slug: "storfinnhova-glamping", name: { fi: "Storfinnhova glamping", es: "Glamping Storfinnhova", en: "Storfinnhova Glamping", de: "Storfinnhova Glamping" },
    description: {
      fi: "Metsäkylän puumajat ja glamping-teltat tarjoavat luonnon keskellä nukkumista hieman tavallista mukavammin. Yöpymiset alkavat 70 €/hlö ja villojen viikkohinta 675 €.",
      es: "Cabañas en los árboles y tiendas glamping en medio del bosque. Las estancias empiezan desde 70 € por persona.",
      en: "Tree houses and glamping tents in the forest. Overnight stays start from €70 per person; villas from €675 per week.",
      de: "Baumhäuser und Glamping-Zelte im Wald. Übernachtungen ab 70 € pro Person; Villen ab 675 € pro Woche."
    },
    location: "Kimitoön, near Salo region",
    region: "Southwest Finland",
    pricePerNight: 70,
    images: [providerImages["cabins:c6"].image],
    imageAlts: [{ fi: "Storfinnhovan tila Kemiönsaarella", en: "Storfinnhova farm on Kimitoön", es: "Granja Storfinnhova en Kimitoön", de: "Hof Storfinnhova auf Kimitoön" }],
    features: ["glamping", "forest", "smoke sauna", "villas", "slow travel"],
    maxGuests: 6, bedrooms: 1, coordinates: { lat: 60.160, lng: 22.740 }, type: "glamping",
    bookingUrl: "https://www.storfinnhova.com/majoitus/", provider: "Storfinnhova Gård",
    priceNote: { fi: "Yöpymiset alkaen 70 €/hlö; villojen viikkohinta alkaen 675 €. Tarkista kesäpäivien saatavuus.", es: "Desde 70 €/persona; villas desde 675 €/semana. Confirma disponibilidad.", en: "From €70/person; villas from €675/week. Check summer availability.", de: "Ab 70 €/Person; Villen ab 675 €/Woche. Sommerverfügbarkeit prüfen." }
  },
  {
    id: "c7", slug: "naantali-camping", name: { fi: "Naantali Camping – mökit ja teltat", es: "Naantali Camping – cabañas y tiendas", en: "Naantali Camping – Cabins & Tents", de: "Naantali Camping – Hütten & Zelte" },
    description: {
      fi: "Meren äärellä aivan Naantalin keskustan tuntumassa. Vuoden 2026 hinnastossa mökkejä alkaen 69 €/yö ja hyvin varusteltu kuuden hengen lomamökki 189 €/yö. Myös telttapaikkoja.",
      es: "Camping junto al mar cerca del centro de Naantali. En 2026 hay cabañas desde 69 € y una cabaña de seis personas por 189 € por noche.",
      en: "Seaside camping close to Naantali centre. In 2026, cottages start at €69/night and a six-person holiday cottage is €189/night; tent pitches are also available.",
      de: "Camping am Meer nahe dem Zentrum von Naantali. 2026 beginnen Hütten bei 69 €/Nacht, ein Ferienhaus für sechs Personen kostet 189 €/Nacht; auch Zeltplätze sind verfügbar."
    },
    location: "Naantali",
    region: "Southwest Finland",
    pricePerNight: 69,
    images: [providerImages["cabins:c7"].image],
    imageAlts: [{ fi: "Naantali Camping meren äärellä", en: "Naantali Camping by the sea", es: "Naantali Camping junto al mar", de: "Naantali Camping am Meer" }],
    features: ["sea", "cabin", "tent", "sauna", "beach"],
    maxGuests: 6, bedrooms: 2, coordinates: { lat: 60.462, lng: 22.015 }, type: "cabin",
    bookingUrl: "https://naantalicamping.bookingonline.fi/stable/index.jsp?kieli=UKN", provider: "Naantali Camping",
    priceNote: { fi: "Vuoden 2026 hinnasto: leirintämökki 2 hlö alkaen 69 €/yö, lomamökki 6 hlö 189 €/yö.", es: "Tarifas 2026: cabaña de camping para 2 desde 69 €/noche; cabaña de vacaciones para 6, 189 €.", en: "2026 rates: camping cottage for 2 from €69/night; holiday cottage for 6, €189.", de: "Preise 2026: Campinghütte für 2 ab 69 €/Nacht; Ferienhaus für 6 Personen 189 €." }
  },
  {
    id: "c8", slug: "taattisten-tila", name: { fi: "Taattisten tila – saaristomökit", es: "Taattisten tila – cabañas", en: "Taattisten Farm – Cottages", de: "Taattisten Farm – Ferienhäuser" },
    description: {
      fi: "Naantalin saaristometsässä sijaitsevat Lempimökki ja Lampimökki tarjoavat puusaunan, takan ja rauhallisen pihan. Lempimökki 120 €/yö kahdelle ja Lampimökki 150 €/yö neljälle.",
      es: "Cabañas tranquilas en el bosque del archipiélago de Naantali. Sauna de leña, chimenea y privacidad; desde 120 € por noche.",
      en: "Peaceful archipelago-forest cottages near Naantali with wood-fired sauna and fireplace. From €120/night for two.",
      de: "Ruhige Ferienhäuser im Schärenwald nahe Naantali mit Holzsauna und Kamin. Ab 120 €/Nacht für zwei Personen."
    },
    location: "Naantali archipelago",
    region: "Southwest Finland",
    pricePerNight: 120,
    images: [providerImages["cabins:c8"].image],
    imageAlts: [{ fi: "Taattisten tilan saaristomökit", en: "Taattisten farm archipelago cottages", es: "Cabañas de la granja Taattisten", de: "Ferienhäuser des Hofs Taattisten" }],
    features: ["wood sauna", "fireplace", "forest", "quiet", "breakfast optional"],
    maxGuests: 4, bedrooms: 1, coordinates: { lat: 60.450, lng: 21.900 }, type: "cabin",
    bookingUrl: "https://www.taattistentila.fi/lomamkit", provider: "Taattisten tila",
    priceNote: { fi: "Lempimökki 120 €/yö/2 hlö ja Lampimökki 150 €/yö/4 hlö, ilman aamiaista ja liinavaatteita.", es: "Lempimökki 120 €/noche/2 personas y Lampimökki 150 €/noche/4 personas.", en: "Lempimökki €120/night/2 guests and Lampimökki €150/night/4 guests.", de: "Lempimökki 120 €/Nacht/2 Gäste und Lampimökki 150 €/Nacht/4 Gäste." }
  },
  {
    id: "c9", slug: "taattisten-tree-tent", name: { fi: "Taattisten puuteltta", es: "Tienda entre los árboles de Taattisten", en: "Taattisten Tree Tent", de: "Taattisten Baumzelt" },
    description: {
      fi: "Todella erilainen saaristomajoitus: Spider Tent puiden oksilla noin 500 metrin päässä tilakeskuksesta. Hinta 50 €/yö yhdelle, 70 € kahdelle ja 90 € kolmelle.",
      es: "Una estancia diferente: una tienda Spider Tent suspendida entre los árboles. Desde 50 € por noche para una persona.",
      en: "A genuinely different stay: a Spider Tent among the trees, around 500 m from the farm centre. From €50/night for one, €70 for two and €90 for three.",
      de: "Ein wirklich besonderer Aufenthalt: ein Spider Tent zwischen den Bäumen, etwa 500 m vom Hofzentrum entfernt. Ab 50 €/Nacht für eine, 70 € für zwei und 90 € für drei Personen."
    },
    location: "Naantali archipelago",
    region: "Southwest Finland",
    pricePerNight: 50,
    images: [providerImages["cabins:c9"].image],
    imageAlts: [{ fi: "Taattisten puuteltta puiden oksilla", en: "Taattisten tree tent among the branches", es: "Tienda entre los árboles de Taattisten", de: "Baumzelt von Taattisten in den Ästen" }],
    features: ["tree tent", "nature", "campfire hut", "quiet", "eco"],
    maxGuests: 3, bedrooms: 1, coordinates: { lat: 60.450, lng: 21.900 }, type: "glamping",
    bookingUrl: "https://www.taattistentila.fi/puuteltta", provider: "Taattisten tila",
    priceNote: { fi: "50 €/yö 1 hlö, 70 €/yö 2 hlö, 90 €/yö 3 hlö.", es: "50 €/noche para 1, 70 € para 2 y 90 € para 3 personas.", en: "€50/night for 1, €70 for 2 and €90 for 3 guests.", de: "50 €/Nacht für 1, 70 € für 2 und 90 € für 3 Gäste." }
  },
  {
    id: "c10", slug: "aland-seaside-cottage", name: { fi: "Ahvenanmaan merimökki", es: "Cabaña junto al mar en Åland", en: "Åland Seaside Cottage", de: "Ferienhaus am Meer auf Åland" },
    description: {
      fi: "Ahvenanmaan mökkivalikoimasta löytyy merenrantaa, omaa rauhaa, saunoja, soutuveneitä ja pieniä saaristokyliä. Valikoimme sivulle erityisesti 1–2 viikon kesälomaan sopivia kohteita.",
      es: "En Åland encontrarás cabañas junto al mar, saunas, botes de remos y pequeñas aldeas. Seleccionamos opciones especialmente adecuadas para estancias de una o dos semanas.",
      en: "Åland offers seaside cottages, saunas, rowing boats and tiny island villages. We highlight options that suit one- or two-week summer stays.",
      de: "Åland bietet Ferienhäuser am Meer, Saunen, Ruderboote und winzige Inseldörfer. Wir zeigen Optionen, die sich für ein- bis zweiwöchige Sommeraufenthalte eignen."
    },
    location: "Åland archipelago",
    region: "Åland",
    pricePerNight: 180,
    images: [photoLibrary.saunaCottage],
    imageIsGeneric: true,
    imageAlts: [{ fi: "Yleiskuva: mökki järven rannalla", en: "Generic illustration: a cottage by a lake", es: "Imagen genérica: una cabaña junto a un lago", de: "Symbolbild: ein Ferienhaus am See" }],
    features: ["sea view", "sauna", "boat", "privacy", "cycling"],
    maxGuests: 6, bedrooms: 2, coordinates: { lat: 60.180, lng: 19.900 }, type: "villa",
    bookingUrl: "https://visitaland.com/en/accommodation/cottage/", provider: "Visit Åland accommodation network",
    priceNote: { fi: "Hintaesimerkki – tarkista kohdekohtainen kesähinta ja saatavuus Visit Ålandin varauspalvelusta.", es: "Precio orientativo; confirma la tarifa de verano y disponibilidad en Visit Åland.", en: "Indicative rate; check the property-specific summer price and availability with Visit Åland.", de: "Richtpreis; objektspezifischen Sommerpreis und Verfügbarkeit bei Visit Åland prüfen." }
  },
  {
    id: "c11", slug: "havsvidden", name: { fi: "Havsvidden – Ahvenanmaan kallioranta", es: "Havsvidden – costa rocosa de Åland", en: "Havsvidden – Åland Sea Cliffs", de: "Havsvidden – Ålands Meeresklippen" },
    description: {
      fi: "Pohjois-Ahvenanmaan näyttävä resort punaisilla graniittikallioilla. Meri, sauna, ravintola ja rauhallinen ympäristö tekevät paikasta kiinnostavan ylelliseen saaristolomaan.",
      es: "Resort espectacular sobre acantilados de granito rojo en el norte de Åland, con mar, sauna, restaurante y naturaleza.",
      en: "A striking resort on northern Åland's red granite cliffs, with sea, sauna, restaurant and archipelago nature.",
      de: "Ein eindrucksvolles Resort auf den roten Granitklippen Nord-Ålands, mit Meer, Sauna, Restaurant und Schärennatur."
    },
    location: "Geta, Åland",
    region: "Åland",
    pricePerNight: 200,
    images: [providerImages["cabins:c11"].image],
    imageAlts: [{ fi: "Havsvidden Ahvenanmaan kalliorannalla", en: "Havsvidden on the Åland sea cliffs", es: "Havsvidden en la costa rocosa de Åland", de: "Havsvidden an der Felsenküste von Åland" }],
    features: ["sea cliffs", "sauna", "restaurant", "pool", "nature"],
    maxGuests: 4, bedrooms: 2, coordinates: { lat: 60.380, lng: 19.820 }, type: "villa",
    bookingUrl: "https://www.havsvidden.com/en", provider: "Havsvidden Resort",
    priceNote: { fi: "Hinta vaihtelee huonetyypin ja ajankohdan mukaan. Tarkista suoraan palveluntarjoajalta.", es: "La tarifa depende del alojamiento y las fechas. Confirma con el proveedor.", en: "Rates vary by accommodation and dates. Confirm directly with the provider.", de: "Preise je nach Unterkunft und Termin. Direkt beim Anbieter bestätigen." }
  },
  {
    id: "c12", slug: "snacko-canvas-hotel", name: { fi: "Snäckö Canvas Hotel", es: "Snäckö Canvas Hotel", en: "Snäckö Canvas Hotel", de: "Snäckö Canvas Hotel" },
    description: {
      fi: "Telttasviitti saariston keskellä: tavallista telttailua mukavampi tapa nukkua luonnon äärellä. Sopii pariskunnalle, joka haluaa merimaiseman ja rauhan.",
      es: "Suites de lona en el archipiélago: una forma cómoda de dormir cerca de la naturaleza, ideal para parejas.",
      en: "Canvas tent suites in the archipelago: a comfortable way to sleep close to nature, especially for couples.",
      de: "Zeltsuiten aus Segeltuch in den Schären: eine komfortable Art, naturnah zu schlafen, besonders für Paare."
    },
    location: "Åland archipelago",
    region: "Åland",
    pricePerNight: 180,
    images: [providerImages["cabins:c12"].image],
    imageAlts: [{ fi: "Snäckö Canvas Hotelin telttasviitti", en: "A Snäckö Canvas Hotel tent suite", es: "Suite de lona de Snäckö Canvas Hotel", de: "Zeltsuite des Snäckö Canvas Hotel" }],
    features: ["canvas suite", "sea", "nature", "glamping", "quiet"],
    maxGuests: 2, bedrooms: 1, coordinates: { lat: 60.250, lng: 20.050 }, type: "glamping",
    bookingUrl: "https://visitaland.com/en/accommodation/cottage/", provider: "Visit Åland accommodation network",
    priceNote: { fi: "Tarkista ajantasainen kesähinta ja saatavuus palveluntarjoajalta.", es: "Confirma el precio de verano y la disponibilidad con el proveedor.", en: "Check current summer pricing and availability with the provider.", de: "Aktuelle Sommerpreise und Verfügbarkeit beim Anbieter prüfen." }
  },
  {
    id: "c13", slug: "hanko-villa", name: { fi: "Hanko – merellinen huvila", es: "Villa junto al mar en Hanko", en: "Hanko Seaside Villa", de: "Villa am Meer in Hanko" },
    description: {
      fi: "Läntisen rannikon rauhallinen huvila-tyyppinen majoitus. Hanko sopii pitkään kesälomaan, jossa päivät kuluvat rannalla, pyörän selässä ja sataman ympäristössä.",
      es: "Alojamiento tipo villa en la costa oeste, ideal para unas vacaciones largas entre playas, ciclismo y vida portuaria.",
      en: "Villa-style coastal accommodation for a longer summer stay between beaches, cycling and harbour life.",
      de: "Unterkunft im Villenstil an der Küste für einen längeren Sommeraufenthalt zwischen Stränden, Radfahren und Hafenleben."
    },
    location: "Hanko",
    region: "Western Finland",
    pricePerNight: 120,
    images: [photoLibrary.turkuArchipelagoHouse],
    imageIsGeneric: true,
    imageAlts: [{ fi: "Yleiskuva: talo saaristossa", en: "Generic illustration: a house in the archipelago", es: "Imagen genérica: una casa en el archipiélago", de: "Symbolbild: ein Haus in den Schären" }],
    features: ["beach", "cycling", "sea", "terrace", "summer"],
    maxGuests: 6, bedrooms: 3, coordinates: { lat: 59.823, lng: 22.969 }, type: "villa",
    bookingUrl: "https://visithanko.fi/", provider: "Visit Hanko accommodation network",
    priceNote: { fi: "Esimerkkihinta. Ajantasainen hinta ja saatavuus tarkistetaan palveluntarjoajalta.", es: "Precio orientativo. Confirma precio y disponibilidad con el proveedor.", en: "Indicative price. Confirm current pricing and availability with the provider.", de: "Richtpreis. Aktuelle Preise und Verfügbarkeit beim Anbieter bestätigen." }
  },
  {
    id: "c14", slug: "southeast-cottage", name: { fi: "Kaakkois-Suomen rantamökki", es: "Cabaña junto al agua en el sureste", en: "Southeast Finland Lakeside Cottage", de: "Ferienhaus am See in Südostfinnland" },
    description: {
      fi: "Rauhallinen järven tai merenrantamökki Kaakkois-Suomen kohteissa. Painotus on saunassa, vedessä, luonnossa ja omassa rauhassa – ei kiireisessä nähtävyyslistassa.",
      es: "Cabaña tranquila junto al lago o al mar en el sureste de Finlandia, centrada en sauna, agua, naturaleza y privacidad.",
      en: "A quiet lakeside or seaside cottage in Southeast Finland, focused on sauna, water, nature and privacy.",
      de: "Ein ruhiges Ferienhaus am See oder Meer in Südostfinnland, mit Sauna, Wasser, Natur und Privatsphäre."
    },
    location: "Kotka–Hamina–Loviisa area",
    region: "Southeast Finland",
    pricePerNight: 100,
    images: ["/images/hero/cabin.svg"],
    imageIsGeneric: true,
    imageAlts: [{ fi: "Yleiskuva: punainen mökki järven rannalla", en: "Generic illustration: a red cottage by a lake", es: "Imagen genérica: una cabaña roja junto a un lago", de: "Symbolbild: ein rotes Ferienhaus am See" }],
    features: ["sauna", "lake/sea", "privacy", "nature", "long stay"],
    maxGuests: 6, bedrooms: 2, coordinates: { lat: 60.470, lng: 26.950 }, type: "cabin",
    bookingUrl: "https://www.visitkotka.fi/", provider: "Regional accommodation providers",
    priceNote: { fi: "Esimerkkihinta. Kohdekohtainen kesähinta tarkistetaan palveluntarjoajalta.", es: "Precio orientativo; confirma la tarifa de verano con el proveedor.", en: "Indicative rate; confirm the property-specific summer price with the provider.", de: "Richtpreis; objektspezifischen Sommerpreis beim Anbieter bestätigen." }
  }
];

cabins.forEach((cabin) => { const found = providerImages[`cabins:${cabin.id}`]; if (found) cabin.images = [found.image, ...cabin.images.slice(1)]; });

export const experiences: Experience[] = [
  { id:"e1", slug:"smoke-sauna-summer", name:{fi:"Savusauna ja järvi-ilta",es:"Sauna de humo y lago",en:"Smoke Sauna & Lake Evening", de: "Rauchsauna & Seeabend"}, description:{fi:"Aito suomalainen savusauna, rauhallinen uintipaikka ja pitkä kesäilta. Sisältö ja saatavuus määräytyvät palveluntarjoajan mukaan.",es:"Una auténtica sauna de humo finlandesa, baño y una larga tarde de verano.",en:"An authentic Finnish smoke sauna, a swim and a long Nordic summer evening.", de: "Eine echte finnische Rauchsauna, ein Bad im See und ein langer nordischer Sommerabend."}, shortDescription:{fi:"Pehmeät löylyt ja uinti luonnon keskellä",es:"Sauna suave y baño en la naturaleza",en:"Soft sauna heat and a swim in nature", de: "Sanfte Saunawärme und ein Bad in der Natur"}, price:45, duration:"2–3 h", images:[photoLibrary.saunaTraditionalSmoke], imageAlts:[{ fi: "Perinteinen savusauna", en: "A traditional Finnish smoke sauna", es: "Una sauna de humo tradicional finlandesa", de: "Eine traditionelle finnische Rauchsauna" }], category:"sauna", region:"Southwest Finland", maxParticipants:10 },
  { id:"e2", slug:"teijo-kayaking", name:{fi:"Melonta Teijon vesillä",es:"Kayak en Teijo",en:"Kayaking in Teijo", de: "Kajakfahren in Teijo"}, description:{fi:"Vuokraa kanootti, kajakki tai SUP-lauta ja lähde Matildanjärven rauhallisille vesille. Natura Viva tarjoaa välinevuokrausta Teijon kansallispuiston alueella.",es:"Alquila un kayak, canoa o SUP y explora las tranquilas aguas de Teijo.",en:"Rent a kayak, canoe or SUP and explore the calm waters around Teijo National Park.", de: "Mieten Sie ein Kajak, Kanu oder SUP und erkunden Sie die ruhigen Gewässer rund um den Nationalpark Teijo."}, shortDescription:{fi:"Vesi, metsä ja oma retki omaan tahtiin",es:"Agua, bosque y aventura a tu ritmo",en:"Water, forest and an adventure at your own pace", de: "Wasser, Wald und ein Abenteuer im eigenen Tempo"}, price:35, duration:"2–6 h", images:[photoLibrary.naturaVivaTeijo], imageAlts:[{ fi: "SUP-lautailua Matildanjärvellä Teijossa", en: "Stand-up paddleboarding on Lake Matildanjärvi in Teijo", es: "Paddle surf en el lago Matildanjärvi, Teijo", de: "Stand-up-Paddling auf dem Matildanjärvi in Teijo" }], category:"cruise", region:"Southwest Finland", maxParticipants:8, providerName:"Natura Viva", providerUrl:"https://www.naturaviva.fi/" },
  { id:"e3", slug:"archipelago-cycling", name:{fi:"Saaristopyöräily",es:"Ciclismo por el archipiélago",en:"Archipelago Cycling", de: "Radfahren in den Schären"}, description:{fi:"Rauhallinen pyöräilypäivä saaristoteillä, kylissä ja satamissa. Reitin voi rakentaa lyhyeksi päiväretkeksi tai useamman päivän lomaksi.",es:"Un día tranquilo en bicicleta por islas, pueblos y puertos. Puedes hacer una excursión o varios días.",en:"A relaxed cycling day through islands, villages and harbours, from a day trip to a multi-day ride.", de: "Ein entspannter Radtag durch Inseln, Dörfer und Häfen, vom Tagesausflug bis zur mehrtägigen Tour."}, shortDescription:{fi:"Pyörällä meren, kylien ja saariston keskellä",es:"En bici entre mar, pueblos e islas",en:"Cycle between sea, villages and islands", de: "Radeln zwischen Meer, Dörfern und Inseln"}, price:25, duration:"1 päivä", images:[photoLibrary.archipelagoCycling], imageAlts:[{ fi: "Pyöräilijä Saariston rengastiellä", en: "A cyclist on the Archipelago Trail", es: "Una ciclista en la ruta del archipiélago", de: "Eine Radfahrerin auf der Schärenringstraße" }], category:"hiking", region:"Southwest Finland", maxParticipants:10 },
  { id:"e4", slug:"viking-island-naantali", name:{fi:"Rosalan Viikinkikeskus -päivä",es:"Día en el Centro Vikingo de Rosala",en:"Rosala Viking Centre Day", de: "Tag im Wikingerzentrum Rosala"}, description:{fi:"Kesäinen saaristopäivä Kemiönsaaren Rosalassa: viikinkikylä, näyttelyt, kahvila ja museokauppa. Saatavuus ja ohjelma tarkistetaan palveluntarjoajalta.",es:"Un día de verano en Rosala, Kimitoön: pueblo vikingo, exposiciones, café y tienda. Consulta la disponibilidad con el proveedor.",en:"A summer island day in Rosala on Kimitoön: Viking village, exhibitions, café and museum shop. Check availability and programme with the provider.", de: "Ein sommerlicher Inseltag in Rosala auf Kimitoön: Wikingerdorf, Ausstellungen, Café und Museumsshop. Verfügbarkeit und Programm beim Anbieter prüfen."}, shortDescription:{fi:"Viikinkikylä ja saaristopäivä Rosalassa",es:"Pueblo vikingo y día de isla en Rosala",en:"Viking village and island day in Rosala", de: "Wikingerdorf und Inseltag in Rosala"}, price:55, duration:"puolipäivä", images:[photoLibrary.rosalaVikingHall], imageAlts:[{ fi: "Rosalan Viikinkikeskuksen päällikön halli illalla", en: "The chieftain's hall at Rosala Viking Centre in the evening", es: "La sala del jefe del Centro Vikingo de Rosala al anochecer", de: "Die Häuptlingshalle des Wikingerzentrums Rosala am Abend" }], category:"culture", region:"Kemiönsaari", maxParticipants:20, providerName:"Rosala Viking Centre", providerUrl:"https://rosala.fi/fi/" },
  { id:"e5", slug:"moominworld-naantali", name:{fi:"Muumimaailma Naantalissa",es:"Moominworld en Naantali",en:"Moominworld in Naantali",de:"Mumins-Welt in Naantali"}, description:{fi:"Naantalin kesän klassikko. Tarkista päiväliput ja aukiolo suoraan Muumimaailmasta.",es:"Un clásico del verano en Naantali. Comprueba entradas y horarios directamente con Moominworld.",en:"A classic Naantali summer day. Check tickets and opening times directly with Moominworld.", de: "Ein klassischer Sommertag in Naantali. Tickets und Öffnungszeiten direkt bei der Mumins-Welt prüfen."}, shortDescription:{fi:"Kesäpäivä Muumien maailmassa",es:"Un día de verano en el mundo de los Moomins",en:"A summer day in the Moomin world", de: "Ein Sommertag in der Welt der Mumins"}, price:0, duration:"1 päivä", images:["/images/providers/naantali-muumimaailma.svg"], imageAlts:[{ fi: "Muumimaailma Naantalissa", en: "Moominworld in Naantali", es: "Moominworld en Naantali", de: "Moominworld in Naantali" }], category:"culture", region:"Naantali", maxParticipants:0, providerName:"Muumimaailma", providerUrl:"https://www.muumimaailma.fi/" },
  { id:"e6", slug:"local-food-mathildedal", name:{fi:"Mathildedalin paikalliset maut",es:"Sabores locales de Mathildedal",en:"Local Flavours of Mathildedal", de: "Lokale Aromen von Mathildedal"}, description:{fi:"Kyläpanimo, kahvilat, ravintolat, leipomot ja pienet puodit. Rakennetaan lomapäivä paikallisten palveluiden ympärille ilman valmista matkapakettia.",es:"Cervecería, cafés, restaurantes, panadería y pequeñas tiendas. Diseña tu propio día con negocios locales.",en:"Brewery, cafés, restaurants, bakery and small shops. Build your own day around local businesses instead of a package.", de: "Brauerei, Cafés, Restaurants, Bäckerei und kleine Läden. Gestalten Sie Ihren Tag rund um lokale Betriebe statt als Pauschalpaket."}, shortDescription:{fi:"Syö, kahvittele ja tutustu ruukkikylän pienyrittäjiin",es:"Come, toma café y descubre los pequeños negocios",en:"Eat, drink coffee and discover local makers", de: "Essen, Kaffee trinken und lokale Macher entdecken"}, price:0, duration:"oma tahti", images:[photoLibrary.mathildanMarinaDining], imageAlts:[{ fi: "Ruokailua Mathildan Marinan terassilla meren äärellä", en: "Dining on the Mathildan Marina terrace by the sea", es: "Comida en la terraza de Mathildan Marina junto al mar", de: "Essen auf der Terrasse der Mathildan Marina am Meer" }], category:"food", region:"Mathildedal", maxParticipants:0, providerName:"Visit Mathildedal", providerUrl:"https://visitmathildedal.fi/" },
  { id:"e7", slug:"summer-fishing-sarkisalo", name:{fi:"Kalastus Särkisalon saaristossa",es:"Pesca en Särkisalo",en:"Fishing in Särkisalo", de: "Angeln in Särkisalo"}, description:{fi:"Särkisalon saaristo sopii rauhalliseen kalastuslomaan. Mökkimajoitukseen voi yhdistää veneen tai kalastusoppaan palveluntarjoajan kautta.",es:"El archipiélago de Särkisalo es ideal para unas vacaciones tranquilas de pesca.",en:"The Särkisalo archipelago is a strong setting for a quiet fishing holiday, with boats and guides available through local providers.", de: "Die Schären von Särkisalo sind eine großartige Kulisse für einen ruhigen Angelurlaub, mit Booten und Guides über lokale Anbieter."}, shortDescription:{fi:"Meri, mökki, vene ja rauhallinen kalastuspäivä",es:"Mar, cabaña, barco y pesca tranquila",en:"Sea, cottage, boat and a quiet day of fishing", de: "Meer, Ferienhaus, Boot und ein ruhiger Angeltag"}, price:0, duration:"1 päivä", images:[photoLibrary.sarkisaloFishing], imageAlts:[{ fi: "Vene Särkisalon saaristossa auringonlaskussa", en: "A boat in the Särkisalo archipelago at sunset", es: "Un barco en el archipiélago de Särkisalo al atardecer", de: "Ein Boot in den Schären von Särkisalo bei Sonnenuntergang" }], category:"cruise", region:"Särkisalo", maxParticipants:6, providerName:"Ylöstalo", providerUrl:"https://www.ylostalo.fi/en/vuokramokit" },
  { id:"e8", slug:"juhannus-by-the-sea", name:{fi:"Juhannus meren rannalla",es:"San Juan junto al mar",en:"Midsummer by the Sea", de: "Mittsommer am Meer"}, description:{fi:"Kokko, sauna, savukala, uudet perunat, uinti ja valoisa ilta – vain silloin kun palveluntarjoaja järjestää nämä palvelut. Sivusto auttaa löytämään paikan, ei myy pakettia.",es:"Hoguera, sauna, pescado ahumado, patatas nuevas, baño y una noche luminosa, según la oferta local.",en:"Bonfire, sauna, smoked fish, new potatoes, swimming and a bright Nordic evening, depending on local providers.", de: "Mittsommerfeuer, Sauna, Räucherfisch, neue Kartoffeln, Schwimmen und ein heller nordischer Abend, je nach lokalen Anbietern."}, shortDescription:{fi:"Suomalainen juhannus – meri, sauna ja valoisa yö",es:"San Juan finlandés: mar, sauna y noche luminosa",en:"Finnish Midsummer: sea, sauna and a bright night", de: "Finnischer Mittsommer: Meer, Sauna und eine helle Nacht"}, price:0, duration:"kesäilta", images:[photoLibrary.midsummerBonfire], imageAlts:[{ fi: "Juhannuskokko veden äärellä valoisana kesäiltana", en: "A Midsummer bonfire by the water on a bright summer evening", es: "Hoguera de San Juan junto al agua en una noche luminosa de verano", de: "Mittsommerfeuer am Wasser an einem hellen Sommerabend" }], category:"culture", region:"Southern Finland", maxParticipants:0 }
];

export const blogPosts: BlogPost[] = [
  { id:"b1", slug:"finnish-summer-holiday", title:{fi:"Suomen kesä: näin vietät viikon tai kaksi rauhassa",es:"Verano finlandés: una o dos semanas sin prisas",en:"Finnish summer: how to spend one or two weeks slowly", de: "Finnischer Sommer: ein bis zwei Wochen in Ruhe verbringen"}, excerpt:{fi:"Mökki, sauna, meri, pyöräily ja pitkät illat – et tarvitse kiireistä ohjelmaa hyvään lomaan.",es:"Cabaña, sauna, mar, ciclismo y largas tardes: no necesitas un itinerario lleno.",en:"Cottage, sauna, sea, cycling and long evenings – you do not need a packed itinerary for a great holiday.", de: "Ferienhaus, Sauna, Meer, Radfahren und lange Abende – für einen großartigen Urlaub brauchen Sie kein volles Programm."}, content:{fi:"Suomen kesä toimii parhaiten silloin, kun jätät kalenteriin tilaa.",es:"El verano finlandés funciona mejor cuando dejas espacio en el calendario.",en:"Finnish summer works best when you leave space in the calendar.", de: "Der finnische Sommer wirkt am besten, wenn Sie Raum im Kalender lassen."}, image:photoLibrary.turkuArchipelago, imageAlt:{fi:"Kallioinen saaristoranta Saaristomerellä",en:"Rocky archipelago shore in the Archipelago Sea",es:"Costa rocosa en el mar del Archipiélago",de:"Felsige Schärenküste in der Schärensee"}, author:"Finland Experience", publishedAt:"2026-06-01", tags:["summer","slow-travel","sauna","cottages"] },
  { id:"b2", slug:"mathildedal-guide", title:{fi:"Mathildedal: ruukkikylä, jossa loma hidastuu",es:"Mathildedal: el pueblo donde el ritmo se detiene",en:"Mathildedal: the village where the pace slows down", de: "Mathildedal: das Dorf, in dem das Tempo langsamer wird"}, excerpt:{fi:"Majoitus, Teijon kansallispuisto, meri, sauna ja paikalliset maut samassa pienessä kylässä.",es:"Alojamiento, parque nacional, mar, sauna y sabores locales en un pequeño pueblo.",en:"Accommodation, national park, sea, sauna and local flavours in one small village.", de: "Unterkunft, Nationalpark, Meer, Sauna und lokale Aromen in einem kleinen Dorf."}, content:{fi:"Mathildedalissa historia ja luonto ovat kävelyetäisyydellä toisistaan.",es:"En Mathildedal la historia y la naturaleza están a poca distancia.",en:"In Mathildedal, history and nature are within an easy walk.", de: "In Mathildedal sind Geschichte und Natur nur einen kurzen Spaziergang entfernt."}, image:summerMathildedal, imageAlt:{fi:"Mathildedalin satama auringonlaskussa",en:"Mathildedal harbour at sunset",es:"Puerto de Mathildedal al atardecer",de:"Hafen von Mathildedal bei Sonnenuntergang"}, author:"Finland Experience", publishedAt:"2026-06-15", tags:["mathildedal","salo","summer"] },
];

export function getLocalized<T extends LocalizedContent<string>>(obj: T, locale: Locale): string { return obj[locale] || obj.en; }
