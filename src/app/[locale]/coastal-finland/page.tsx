import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BedDouble, Bike, Coffee, Leaf, MapPin, Waves, Utensils, Flame } from "lucide-react";
import type { Locale } from "@/types";
import { buildLocalizedMetadata, siteUrl } from "@/lib/seo";
import { photoLibrary } from "@/lib/photo-library";
import { ThemedCardImage } from "@/components/ThemedCardImage";
import { saloProviders, type SaloProvider } from "@/lib/salo";
import { getPageOverride, PageOverride } from "@/components/cms/PageOverride";
import { localized } from "@/lib/utils";

type Localized = LocalizedContent<string>;

const providerCategoryLabels: LocalizedContent<Record<SaloProvider["category"], string>> = {
  fi: { tourism: "Matkailuinfo", stay: "Majoitus", experience: "Elämykset", nature: "Luonto", food: "Lähiruoka & kyläelämä" },
  en: { tourism: "Tourism", stay: "Accommodation", experience: "Experiences", nature: "Nature", food: "Local food & village life" },
  es: { tourism: "Información turística", stay: "Alojamiento", experience: "Experiencias", nature: "Naturaleza", food: "Gastronomía local" },
  de: { tourism: "Tourismus", stay: "Unterkunft", experience: "Erlebnisse", nature: "Natur", food: "Regionale Küche & Dorfleben" },
};


type Place = {
  slug: string;
  name: Localized;
  region: Localized;
  image: string;
  imageAlt: Localized;
  gallery: Array<{ src: string; alt: Localized }>;
  intro: Localized;
  stay: Localized;
  food: Localized;
  do: Localized;
  nature: Localized;
  sauna: Localized;
  official: string;
  officialLabel: Localized;
  providers: Array<{ name: Localized; text: Localized; url: string; officialGuide?: boolean }>;
};

const places: Place[] = [
  {
    slug: "mathildedal",
    name: { fi: "Mathildedal & Teijo", es: "Mathildedal & Teijo", en: "Mathildedal & Teijo", de: "Mathildedal & Teijo" },
    region: { fi: "Salo · Lounais-Suomi", es: "Salo · Suroeste de Finlandia", en: "Salo · Southwest Finland", de: "Salo · Südwestfinnland" },
    image: photoLibrary.mathildedalHarbour,
    imageAlt: { fi: "Mathildedalin satama ja meri", es: "Puerto y mar de Mathildedal", en: "Mathildedal harbour and sea", de: "Hafen und Meer von Mathildedal" },
    gallery: [{ src: photoLibrary.mathildedalVillage, alt: { fi: "Mathildedalin historiallisia työläisasuntoja", en: "Historic workers' housing in Mathildedal", es: "Viviendas históricas de obreros en Mathildedal", de: "Historische Arbeiterhäuser in Mathildedal" } },{ src: photoLibrary.teijoNationalPark, alt: { fi: "Punassuon suo Teijon kansallispuistossa", en: "Punassuo bog in Teijo National Park", es: "Turbera de Punassuo en el Parque Nacional de Teijo", de: "Punassuo-Moor im Nationalpark Teijo" } },{ src: photoLibrary.sarkisalo, alt: { fi: "Ulkoluodon silta Särkisalossa", en: "Ulkoluoto Bridge in Särkisalo", es: "Puente de Ulkoluoto en Särkisalo", de: "Ulkoluoto-Brücke in Särkisalo" } }],
    intro: {
      fi: "Mathildedal on historiallinen ruukkikylä meren ja Teijon kansallispuiston välissä. Ruukkimiljöö, pienet putiikit, kahvilat, ravintolat ja luonto tekevät paikasta poikkeuksellisen helposti lähestyttävän Slow Finland -kohteen.",
      es: "Mathildedal es un histórico pueblo siderúrgico entre el mar y el Parque Nacional de Teijo. Su mezcla de patrimonio industrial, pequeñas tiendas, cafés, restaurantes y naturaleza convierte el lugar en una escapada muy especial.",
      en: "Mathildedal is a historic ironworks village between the sea and Teijo National Park. Its combination of industrial heritage, small shops, cafés, restaurants and nature makes it a distinctive slow-travel destination.",
      de: "Mathildedal ist ein historisches Hüttendorf zwischen Meer und Nationalpark Teijo. Seine Verbindung aus Industrieerbe, kleinen Läden, Cafés, Restaurants und Natur macht es zu einem besonderen Ziel für langsames Reisen.",
    },
    stay: {
      fi: "Majoitustarjonta ulottuu boutique-hotellista ja kattohuoneista merenrantamökkeihin, glampingiin sekä Teijon kansallispuiston lähellä oleviin luontomajoituksiin.",
      es: "El alojamiento va desde hoteles boutique y habitaciones panorámicas hasta cabañas junto al mar, glamping y alojamientos de naturaleza cerca del parque.",
      en: "Stay options range from boutique hotels and rooftop rooms to seaside cottages, glamping and nature accommodation close to the national park.",
      de: "Die Übernachtungsmöglichkeiten reichen von Boutiquehotels und Dachzimmern bis zu Ferienhäusern am Meer, Glamping und Naturunterkünften nahe dem Nationalpark.",
    },
    food: {
      fi: "Mathildedalissa ruoka on osa kyläkokemusta: sesongin raaka-aineita, paikallisia makuja, merenrantaravintoloita, kahviloita, omaa pienpanimoa ja kyläpaahtimoa.",
      es: "La gastronomía forma parte de la experiencia: ingredientes de temporada, sabores locales, restaurantes junto al mar, cafés, cerveza artesanal y café tostado en el propio pueblo.",
      en: "Food is part of the village experience: seasonal ingredients, local flavours, seaside dining, cafés, craft beer and coffee roasted in the village.",
      de: "Küche ist Teil des Dorferlebnisses: saisonale Zutaten, regionale Aromen, Essen am Meer, Cafés, Craft Beer und im Dorf gerösteter Kaffee.",
    },
    do: {
      fi: "Teijon reiteille voi lähteä jalan, pyörällä tai vesille. Paikallisesti voi vuokrata pyöriä, fatbikeja, kajakkeja, kanootteja, SUP-lautoja ja soutuveneitä. Kalastus on alueen suosittu aktiviteetti.",
      es: "Puedes recorrer Teijo a pie, en bicicleta o sobre el agua. En la zona hay alquiler de bicicletas, fatbikes, kayaks, canoas, SUP y botes de remos, además de pesca.",
      en: "Explore Teijo on foot, by bike or on the water. Local rentals include bicycles, fatbikes, kayaks, canoes, SUP boards and rowing boats, while fishing is another popular activity.",
      de: "Entdecken Sie Teijo zu Fuß, mit dem Rad oder auf dem Wasser. Lokale Verleihe bieten Fahrräder, Fatbikes, Kajaks, Kanus, SUP-Boards und Ruderboote, Angeln ist eine weitere beliebte Aktivität.",
    },
    nature: {
      fi: "Teijon kansallispuistossa on noin 50 kilometriä merkittyjä reittejä järvien, metsien ja kallioiden keskellä. Mathildedalin meriuimapaikka tuo luonnon aivan kylän tuntumaan.",
      es: "El Parque Nacional de Teijo ofrece unos 50 kilómetros de rutas señalizadas entre lagos, bosques y rocas. También puedes nadar junto al pueblo en su zona costera.",
      en: "Teijo National Park offers around 50 kilometres of marked trails among lakes, forests and rocky landscapes. The village also has a seaside swimming spot close by.",
      de: "Der Nationalpark Teijo bietet rund 50 Kilometer markierte Wege zwischen Seen, Wäldern und Felslandschaften. Das Dorf hat außerdem eine nahe Badestelle am Meer.",
    },
    sauna: {
      fi: "Sauna kuuluu Mathildedalin vahvuuksiin: Matildanjärven saunat, jooga- ja saunailta sekä merenrannan saunaelämykset täydentävät luontopäivää.",
      es: "La sauna es una parte esencial de Mathildedal: saunas junto al lago Matildanjärvi, sesiones de yoga y sauna y experiencias junto al mar completan el día de naturaleza.",
      en: "Sauna is a natural part of the Mathildedal experience: lakeside saunas, yoga-and-sauna evenings and seaside sauna experiences complement a day outdoors.",
      de: "Sauna ist ein natürlicher Teil des Mathildedal-Erlebnisses: Saunen am See, Yoga-und-Sauna-Abende und Saunaerlebnisse am Meer ergänzen einen Tag im Freien.",
    },
    official: "https://www.visitmathildedal.fi/fi",
    officialLabel: { fi: "Tutustu Visit Mathildedaliin", es: "Descubre Visit Mathildedal", en: "Explore Visit Mathildedal", de: "Visit Mathildedal entdecken" },
    providers: [
      { name: { fi: "Hotel Mathildedal", es: "Hotel Mathildedal", en: "Hotel Mathildedal", de: "Hotel Mathildedal" }, text: { fi: "Boutique-majoitusta historiallisessa ruukkimiljöössä.", es: "Alojamiento boutique en un entorno histórico.", en: "Boutique accommodation in a historic ironworks setting.", de: "Boutique-Unterkunft in historischem Hüttenumfeld." }, url: "https://mathildedal.fi/" },
      { name: { fi: "Mathildan Marina", es: "Mathildan Marina", en: "Mathildan Marina", de: "Mathildan Marina" }, text: { fi: "Satamahotelli, ravintola, sauna ja vierasvenesatama meren äärellä.", es: "Hotel de puerto, restaurante, sauna y marina junto al mar.", en: "Harbour hotel, restaurant, sauna and guest marina by the sea.", de: "Hafenhotel, Restaurant, Sauna und Gästemarina am Meer." }, url: "https://www.mathildanmarina.fi/" },
      { name: { fi: "Matri House", es: "Matri House", en: "Matri House", de: "Matri House" }, text: { fi: "Historiallinen boutique-talo ja sesonkiravintola.", es: "Casa boutique histórica y restaurante de temporada.", en: "Historic boutique house and seasonal restaurant.", de: "Historisches Boutique-Haus und Saisonrestaurant." }, url: "https://matrihouse.fi/" },
            { name: { fi: "Natura Viva / Teijon Luontokeskus", es: "Natura Viva / Centro de Visitantes de Teijo", en: "Natura Viva / Teijo Visitor Centre", de: "Natura Viva / Besucherzentrum Teijo" }, text: { fi: "Luontokeskus, vuokrakalusto ja majoituspalveluita Matildanjärvellä.", es: "Centro de naturaleza, alquiler de equipo y alojamiento junto a Matildanjärvi.", en: "Nature centre, equipment rental and accommodation by Lake Matildanjärvi.", de: "Naturzentrum, Ausrüstungsverleih und Unterkunft am See Matildanjärvi." }, url: "https://naturaviva.fi/" },
      { name: { fi: "Meri-Ruukin lomakylä", es: "Meri-Ruukin", en: "Meri-Ruukki Holiday Village", de: "Feriendorf Meri-Ruukki" }, text: { fi: "Kuuden hengen loma-asuntoja, merenrantasauna, ranta, laituri ja soutuveneitä Mathildedalin lähellä.", es: "Alojamientos para seis, sauna junto al mar, playa, embarcadero y botes de remos cerca de Mathildedal.", en: "Six-person holiday homes, seaside sauna, beach, pier and rowing boats near Mathildedal.", de: "Ferienhäuser für sechs Personen, Sauna am Meer, Strand, Steg und Ruderboote nahe Mathildedal." }, url: "https://meri-ruukki.fi/" },
      { name: { fi: "Bistro Bruket", es: "Bistro Bruket", en: "Bistro Bruket", de: "Bistro Bruket" }, text: { fi: "Bistro, lounas, á la carte, BBQ ja kesäinen terassi meren äärellä.", es: "Bistró con menú, almuerzo, BBQ y terraza de verano junto al mar.", en: "A bistro with lunch, à la carte, BBQ and a summer terrace by the sea.", de: "Ein Bistro mit Mittagessen, À la carte, BBQ und Sommerterrasse am Meer." }, url: "https://bistrobruket.fi/" },
      { name: { fi: "Kyläravintola Terho", es: "Kyläravintola Terho", en: "Kyläravintola Terho", de: "Kyläravintola Terho" }, text: { fi: "Kylän olohuone, ruokaa, livemusiikkia, Beer Garden ja kyläpaahtimon kahvit.", es: "Restaurante local con música en directo, Beer Garden y café tostado en el pueblo.", en: "A village living room with food, live music, a Beer Garden and locally roasted coffee.", de: "Ein Dorf-Wohnzimmer mit Essen, Livemusik, Beer Garden und lokal geröstetem Kaffee." }, url: "https://www.ravintolaterho.fi/" },
      { name: { fi: "Café Mathildedal", es: "Café Mathildedal", en: "Café Mathildedal", de: "Café Mathildedal" }, text: { fi: "Tuoreita leivonnaisia, kakkuja, suolaisia herkkuja ja pannukahvia historiallisessa miljöössä.", es: "Pastelería casera, tartas, salados y café preparado en un entorno histórico.", en: "Fresh pastries, cakes, savoury treats and coffee in a historic setting.", de: "Frisches Gebäck, Kuchen, herzhafte Leckereien und Kaffee in historischem Umfeld." }, url: "https://mathildedal.fi/" },
      { name: { fi: "Mathildedalin Kyläpanimo", es: "Mathildedalin Kyläpanimo", en: "Mathildedal Village Brewery", de: "Dorfbrauerei Mathildedal" }, text: { fi: "Olutpuoti ja panimokierrokset sekä paikallisia juomia.", es: "Tienda de cerveza, visitas a la cervecería y bebidas locales.", en: "A beer shop, brewery visits and local drinks.", de: "Ein Bierladen, Brauereibesuche und lokale Getränke." }, url: "https://kylapanimo.fi/" },
      { name: { fi: "Meri-Teijo Bike Park", es: "Meri-Teijo Bike Park", en: "Meri-Teijo Bike Park", de: "Meri-Teijo Bike Park" }, text: { fi: "Maasto- ja alamäkipyöräilyä, pyörävuokrausta, opetusta ja retkiä Teijon kupeessa.", es: "Mountain biking, alquiler de bicicletas, instrucción y rutas junto a Teijo.", en: "Mountain biking, bike rental, instruction and guided rides beside Teijo.", de: "Mountainbiking, Fahrradverleih, Anleitung und geführte Fahrten neben Teijo." }, url: "https://www.meriteijobikepark.com/" },
      { name: { fi: "Meri-Teijo Golf", es: "Meri-Teijo Golf", en: "Meri-Teijo Golf", de: "Meri-Teijo Golf" }, text: { fi: "18-reikäinen merellinen golfkenttä kansallispuiston ja meren välissä.", es: "Campo de 18 hoyos junto al mar y al parque nacional.", en: "An 18-hole course bordered by the sea and the national park.", de: "Ein 18-Loch-Platz begrenzt von Meer und Nationalpark." }, url: "https://meriteijogolf.com/" },
    ],
  },
  {
    slug: "naantali",
    name: { fi: "Naantali & saaristo", es: "Naantali y el archipiélago", en: "Naantali & the Archipelago", de: "Naantali & die Schären" },
    region: { fi: "Naantali · Turun seutu", es: "Naantali · Región de Turku", en: "Naantali · Turku region", de: "Naantali · Region Turku" },
    image: photoLibrary.naantaliOldTown,
    imageAlt: { fi: "Naantalin vanhakaupunki", es: "Casco antiguo de Naantali", en: "Old Town of Naantali", de: "Altstadt von Naantali" },
    gallery: [{ src: photoLibrary.naantaliHarbour, alt: { fi: "Naantalin satama ja kirkko", en: "Naantali harbour and church", es: "Puerto e iglesia de Naantali", de: "Hafen und Kirche von Naantali" } }],
    intro: {
      fi: "Naantali yhdistää vanhankaupungin, sataman, meren ja saariston. Se on helppo paikka aloittaa saaristopäivä, ja pienempi Saariston rengastie tarjoaa yhden tai kahden päivän oman retken.",
      es: "Naantali combina casco antiguo, puerto, mar y archipiélago. Es un punto de partida natural para el mar y para la Small Archipelago Trail.",
      en: "Naantali brings together its Old Town, harbour, sea and islands. It is an easy base for the coast and for a one- or two-day trip around the Small Archipelago Trail.",
      de: "Naantali verbindet Altstadt, Hafen, Meer und Inseln. Es ist eine leichte Basis für die Küste und für eine ein- oder zweitägige Fahrt rund um die Kleine Schärenroute.",
    },
    stay: {
      fi: "Majoitukseen kuuluu kaupunkihotelleja, lomakeskuksia, saariston mökkejä ja muita meren läheisiä vaihtoehtoja. Saaristoreitin varrella on myös Herrankukkaro ja muita kohteita.",
      es: "La oferta incluye hoteles, resorts, cabañas del archipiélago y alojamientos junto al mar. En la ruta también aparecen lugares como Herrankukkaro.",
      en: "Choose from city hotels, resorts, archipelago cottages and other seaside stays. The route also connects to places such as Herrankukkaro.",
      de: "Wählen Sie aus Stadthotels, Resorts, Schären-Ferienhäusern und anderen Unterkünften am Meer. Die Route verbindet auch Orte wie Herrankukkaro.",
    },
    food: {
      fi: "Vanhankaupungin ravintolat, sataman terassit ja saariston kylät tarjoavat kalaa, saaristolaisruokaa, kahviloita ja kesäisiä pysähdyksiä.",
      es: "Los restaurantes del casco antiguo, las terrazas del puerto y los pueblos de las islas ofrecen pescado, cocina del archipiélago y cafés.",
      en: "Old Town restaurants, harbour terraces and island villages offer fish, archipelago flavours and relaxed café stops.",
      de: "Altstadtrestaurants, Hafenterrassen und Inseldörfer bieten Fisch, Schärenaromen und entspannte Caféstopps.",
    },
    do: {
      fi: "Muumimaailma, Kultarannan puutarha, vanhakaupunki, uimapaikat ja saariston reitit muodostavat monipuolisen päiväohjelman. Saariston pieni rengas on noin 120 km.",
      es: "Moominworld, los jardines de Kultaranta, el casco antiguo, playas y rutas del archipiélago ofrecen muchas opciones. La Small Archipelago Trail tiene unos 120 km.",
      en: "Moominworld, Kultaranta gardens, the Old Town, beaches and island routes create an easy mix of experiences. The Small Archipelago Trail is about 120 km.",
      de: "Mumintal, Gärten von Kultaranta, Altstadt, Strände und Inselrouten schaffen eine leichte Mischung von Erlebnissen. Die Kleine Schärenroute ist etwa 120 km lang.",
    },
    nature: {
      fi: "Saaristoa voi kokea maanteitse, pyörällä ja yhteysaluksilla. Luonnonmaalla ja Rymättylässä on lyhyitä luontopolkuja, näköalapaikkoja ja meren rantaa.",
      es: "Puedes explorar el archipiélago por carretera, en bicicleta y con barcos de conexión. Luonnonmaa y Rymättylä ofrecen senderos cortos, miradores y costa.",
      en: "Explore the archipelago by road, bike and connecting vessels. Luonnonmaa and Rymättylä offer short nature trails, viewpoints and coastal scenery.",
      de: "Entdecken Sie die Schären über Straße, Rad und Verbindungsboote. Luonnonmaa und Rymättylä bieten kurze Naturwege, Aussichtspunkte und Küstenlandschaft.",
    },
    sauna: {
      fi: "Herrankukkaro tuo saaristoon savusaunan, uimisen ja merenrannan hyvinvointielämyksiä. Lopulliset varaukset tehdään suoraan palveluntarjoajalla.",
      es: "Herrankukkaro aporta sauna de humo, baños y bienestar junto al mar. Las reservas se realizan directamente con el proveedor.",
      en: "Herrankukkaro adds smoke sauna, swimming and seaside wellness to the archipelago experience. Bookings are handled directly by the provider.",
      de: "Herrankukkaro bringt Rauchsauna, Schwimmen und Wellness am Meer ins Schärenerlebnis. Buchungen erfolgen direkt beim Anbieter.",
    },
    official: "https://visitnaantali.com/en/front-page/",
    officialLabel: { fi: "Tutustu Visit Naantaliin", es: "Descubre Visit Naantali", en: "Explore Visit Naantali", de: "Visit Naantali entdecken" },
    providers: [
      { name: { fi: "Herrankukkaro", es: "Herrankukkaro", en: "Herrankukkaro", de: "Herrankukkaro" }, text: { fi: "Saaristokylä, savusaunat ja hyvinvointielämykset Rymättylässä.", es: "Pueblo del archipiélago, saunas de humo y bienestar en Rymättylä.", en: "Archipelago village, smoke saunas and wellness in Rymättylä.", de: "Schärendorf, Rauchsaunen und Wellness in Rymättylä." }, url: "https://www.herrankukkaro.fi/" },
      { name: { fi: "Kultaranta Resort", es: "Kultaranta Resort", en: "Kultaranta Resort", de: "Kultaranta Resort" }, text: { fi: "Majoitusta, ravintola ja saariston palveluja.", es: "Alojamiento, restaurante y servicios del archipiélago.", en: "Accommodation, restaurant and archipelago services.", de: "Unterkunft, Restaurant und Schärenangebote." }, url: "https://kultarantaresort.fi/" },
      { name: { fi: "Moominworld", es: "Moominworld", en: "Moominworld", de: "Mumintal" }, text: { fi: "Naantalin tunnettu kesäkohde lapsiperheille.", es: "Atracción de verano conocida para familias.", en: "A major summer attraction for families.", de: "Eine große Sommerattraktion für Familien." }, url: "https://www.moominworld.fi/" },
    ],
  },
  {
    slug: "turku-archipelago",
    name: { fi: "Turku & Turun saaristo", es: "Turku y el archipiélago de Turku", en: "Turku & the Turku Archipelago", de: "Turku & die Turkuer Schären" },
    region: { fi: "Turku · Aurajoki · saaristo", es: "Turku · río Aura · archipiélago", en: "Turku · Aura River · archipelago", de: "Turku · Fluss Aura · Schären" },
    image: photoLibrary.turkuAura,
    imageAlt: { fi: "Aurajoki Turussa", es: "Río Aura en Turku", en: "Aura River in Turku", de: "Fluss Aura in Turku" },
    gallery: [{ src: photoLibrary.turkuArchipelago, alt: { fi: "Kallioinen saaristoranta Saaristomerellä", en: "Rocky archipelago shore in the Archipelago Sea", es: "Costa rocosa en el mar del Archipiélago", de: "Felsige Schärenküste in der Schärensee" } },{ src: photoLibrary.turkuCastle, alt: { fi: "Turun linna", en: "Turku Castle", es: "Castillo de Turku", de: "Burg Turku" } }],
    intro: {
      fi: "Turku on rannikkokaupunki, jossa kaupungin historia ja saaristo liittyvät toisiinsa luonnollisesti. Aurajoki, Turun linna, museot, ruoka ja saaristopäivät tekevät siitä vahvan tukikohdan.",
      es: "Turku es una ciudad costera donde historia y archipiélago están estrechamente conectados. El río Aura, el castillo, los museos, la gastronomía y las islas forman una base muy completa.",
      en: "Turku is a coastal city where history and the archipelago naturally meet. The Aura River, castle, museums, food and island days make it a strong base.",
      de: "Turku ist eine Küstenstadt, in der Geschichte und Schären natürlich aufeinandertreffen. Fluss Aura, Burg, Museen, Küche und Inseltage machen es zu einer starken Basis.",
    },
    stay: {
      fi: "Keskustan hotellit toimivat tukikohtana, mutta kaupungista voi jatkaa nopeasti saaristoon ja saariston majoituksiin.",
      es: "Los hoteles del centro funcionan como base, con fácil acceso a alojamientos del archipiélago para noches más tranquilas.",
      en: "Central hotels make an easy base, while nearby archipelago stays offer a slower alternative by the sea.",
      de: "Zentrale Hotels sind eine leichte Basis, während nahe Schärenunterkünfte eine langsamere Alternative am Meer bieten.",
    },
    food: {
      fi: "Aurajoen rantaa reunustavat ravintolat ja kesäterassit. Paikallisissa listoissa näkyy saariston kala, sesonkiraaka-aineet ja moderni suomalainen keittiö.",
      es: "Las orillas del Aura reúnen restaurantes y terrazas. Encontrarás pescado del archipiélago, ingredientes de temporada y cocina finlandesa moderna.",
      en: "The Aura River waterfront is lined with restaurants and summer terraces, with archipelago fish, seasonal ingredients and modern Finnish cuisine.",
      de: "Das Ufer des Flusses Aura ist gesäumt von Restaurants und Sommerterrassen, mit Schärenfisch, saisonalen Zutaten und moderner finnischer Küche.",
    },
    do: {
      fi: "Turun linnan ja vanhan kaupungin historian voi yhdistää jokirantaan, museoihin, designiin ja saaristopäivään. Visit Turku nostaa esiin myös veden päällä liikkumisen.",
      es: "Combina el castillo, la historia y los museos con el río, el diseño y una jornada en las islas. Visit Turku también destaca las experiencias sobre el agua.",
      en: "Combine the castle, history and museums with the riverfront, design and a day in the islands. Visit Turku also highlights ways to experience the water.",
      de: "Verbinden Sie Burg, Geschichte und Museen mit Flussufer, Design und einem Tag in den Inseln. Visit Turku hebt auch Wege hervor, das Wasser zu erleben.",
    },
    nature: {
      fi: "Ruissalon saari, saaristoreitit ja kaupungin lähiluonto tuovat merellisen ympäristön lähelle myös lyhyellä lomalla.",
      es: "La isla de Ruissalo, las rutas del archipiélago y la naturaleza cercana acercan el mar incluso en una escapada corta.",
      en: "Ruissalo, archipelago routes and nearby nature bring the sea close even on a short city break.",
      de: "Ruissalo, Schärenrouten und nahe Natur bringen das Meer auch bei einem kurzen Städtetrip nahe.",
    },
    sauna: {
      fi: "Turun seudulla saunan voi yhdistää saaristopäivään tai rantaympäristöön. Valitse palveluntarjoaja kohdekohtaisesti ja tarkista aukiolo ennen matkaa.",
      es: "En la región de Turku puedes combinar la sauna con un día en el archipiélago o junto al agua. Comprueba siempre la oferta y los horarios con el proveedor.",
      en: "Around Turku, sauna can be combined with an archipelago day or seaside stay. Check the exact offer and opening hours directly with the provider.",
      de: "Rund um Turku kann Sauna mit einem Schärentag oder Aufenthalt am Meer verbunden werden. Prüfen Sie genaues Angebot und Öffnungszeiten direkt beim Anbieter.",
    },
    official: "https://en.visitturku.fi/see-and-do",
    officialLabel: { fi: "Tutustu Visit Turkuun", es: "Descubre Visit Turku", en: "Explore Visit Turku", de: "Visit Turku entdecken" },
    providers: [
      { name: { fi: "River Taxi", es: "River Taxi", en: "River Taxi", de: "River Taxi" }, text: { fi: "Puinen jokivene, jolla voi liikkua Aurajoella ja kohti Ruissaloa.", es: "Barco de madera para recorrer el Aura y acercarse a Ruissalo.", en: "A traditional wooden boat experience on the Aura River and towards Ruissalo.", de: "Ein traditionelles Holzboot-Erlebnis auf dem Fluss Aura und Richtung Ruissalo." }, url: "https://www.jokitaxi.fi/en" },
      { name: { fi: "Nauvo Marina", es: "Nauvo Marina", en: "Nauvo Marina", de: "Nauvo Marina" }, text: { fi: "Saariston satama, josta Turun suunnalta voi jatkaa saaristopäivään.", es: "Puerto del archipiélago para continuar la ruta hacia las islas.", en: "Archipelago harbour for continuing deeper into the islands.", de: "Schärenhafen, um tiefer in die Inseln weiterzufahren." }, url: "https://www.vierassatamat.fi/fi/kohde/nauvon-vierasvenesatama-nauvo-parainen-7738", officialGuide: true },
      { name: { fi: "OOBU", es: "OOBU", en: "OOBU", de: "OOBU" }, text: { fi: "Saaristovaikutteista ruokaa Aurajoen äärellä.", es: "Cocina con inspiración del archipiélago junto al Aura.", en: "Archipelago-inspired food by the Aura River.", de: "Von den Schären inspirierte Küche am Fluss Aura." }, url: "https://www.oobu.fi/en/" },
    ],
  },
  {
    slug: "hanko",
    name: { fi: "Hanko & läntinen rannikko", es: "Hanko y la costa oeste", en: "Hanko & the Western Coast", de: "Hanko & die Westküste" },
    region: { fi: "Hanko · Suomen eteläkärki", es: "Hanko · extremo sur de Finlandia", en: "Hanko · southernmost Finland", de: "Hanko · südlichstes Finnland" },
    image: photoLibrary.hankoRegattaBeach,
    imageAlt: { fi: "Hanko ilmasta", es: "Hanko desde el aire", en: "Hanko from the air", de: "Hanko aus der Luft" },
    gallery: [{ src: photoLibrary.hankoRegattaBeach, alt: { fi: "Regattanrannan hiekkaranta Hangossa", en: "Regatta Beach in Hanko", es: "Playa de Regatta en Hanko", de: "Regatta-Strand in Hanko" } }],
    intro: {
      fi: "Hanko on meri kolmelta suunnalta. Eteläinen sijainti, hiekkarannat, sileät kalliot, huvilat ja satamat antavat kaupungille oman kylpyläkaupunkimaisen tunnelmansa.",
      es: "Hanko está rodeado por el mar en tres lados. Su costa, playas, rocas, villas y puertos crean una identidad propia de ciudad balnearia.",
      en: "Hanko is surrounded by the sea on three sides. Beaches, smooth rocks, villas and harbours give the town a distinctive seaside-resort character.",
      de: "Hanko ist auf drei Seiten vom Meer umgeben. Strände, glatte Felsen, Villen und Häfen geben der Stadt einen besonderen Charakter als Badeort am Meer.",
    },
    stay: {
      fi: "Hankoon sopivat erityisesti hotellit, huvilat ja muut rannikon majoitukset, joista on helppo siirtyä rannoille ja satamaan.",
      es: "Los hoteles, villas y alojamientos costeros de Hanko facilitan combinar playa, puerto y naturaleza.",
      en: "Hotels, villas and coastal accommodation make it easy to combine beaches, the harbour and nature.",
      de: "Hotels, Villen und Küstenunterkünfte machen es leicht, Strände, Hafen und Natur zu verbinden.",
    },
    food: {
      fi: "Sataman ympärillä on ravintoloita ja kesäterasseja, ja kesäpäivään sopii pysähdys meren äärellä ennen iltakävelyä rannoilla.",
      es: "El puerto concentra restaurantes y terrazas de verano, ideales para combinar comida, mar y paseos nocturnos.",
      en: "The harbour area brings together restaurants and summer terraces, ideal for pairing food with the sea and evening walks.",
      de: "Das Hafengebiet bündelt Restaurants und Sommerterrassen, ideal, um Essen mit Meer und Abendspaziergängen zu verbinden.",
    },
    do: {
      fi: "Hanko tarjoaa uintia, melontaa, leijalautailua, lintujen tarkkailua, kävelyä rannoilla ja pyöräilyä. Kaupungin pitkä rantaviiva on yksi kohteen suurista vahvuuksista.",
      es: "Puedes nadar, practicar kayak y kitesurf, observar aves, caminar por la costa y recorrer Hanko en bicicleta.",
      en: "Swim, kayak, kitesurf, birdwatch, walk the coast or cycle around Hanko. Its long shoreline is one of the town's defining strengths.",
      de: "Schwimmen, Kajakfahren, Kitesurfen, Vogelbeobachtung, Küstenspaziergänge oder Radfahren rund um Hanko. Seine lange Küstenlinie ist eine der prägenden Stärken der Stadt.",
    },
    nature: {
      fi: "Hankoa ympäröi noin 130 kilometriä rantaviivaa, josta noin 30 kilometriä on hiekkarantaa. Uddskatan, Tvärminnen ja Puistovuorten kalliot tarjoavat erilaisia merimaisemia.",
      es: "Hanko tiene aproximadamente 130 km de costa, de los cuales unos 30 km son playas de arena. Uddskatan, Tvärminne y Puistovuoret muestran distintas caras del litoral.",
      en: "Hanko has about 130 km of shoreline, including roughly 30 km of sandy beaches. Uddskatan, Tvärminne and Puistovuoret show different coastal landscapes.",
      de: "Hanko hat etwa 130 km Küstenlinie, darunter rund 30 km Sandstrände. Uddskatan, Tvärminne und Puistovuoret zeigen verschiedene Küstenlandschaften.",
    },
    sauna: {
      fi: "Sauna sopii Hankoon erityisesti meren läheisyydessä, mutta yksittäiset palvelut kannattaa tarkistaa suoraan majoitus- tai saunapalvelulta.",
      es: "La sauna encaja naturalmente con una estancia junto al mar, pero la oferta concreta debe verificarse directamente con el proveedor.",
      en: "Sauna fits naturally with a seaside stay, but exact services should be checked directly with the accommodation or sauna provider.",
      de: "Sauna passt natürlich zu einem Aufenthalt am Meer, genaue Angebote sollten jedoch direkt bei Unterkunfts- oder Saunaanbieter geprüft werden.",
    },
    official: "https://visithanko.fi/en/",
    officialLabel: { fi: "Tutustu Visit Hankoon", es: "Descubre Visit Hanko", en: "Explore Visit Hanko", de: "Visit Hanko entdecken" },
    providers: [
      { name: { fi: "Visit Hanko", es: "Visit Hanko", en: "Visit Hanko", de: "Visit Hanko" }, text: { fi: "Virallinen opas rantoihin, luontoon, tapahtumiin ja majoitukseen.", es: "Guía oficial de playas, naturaleza, eventos y alojamiento.", en: "Official guide to beaches, nature, events and accommodation.", de: "Offizieller Führer zu Stränden, Natur, Veranstaltungen und Unterkünften." }, url: "https://visithanko.fi/en/", officialGuide: true },
    ],
  },
  {
    slug: "aland",
    name: { fi: "Ahvenanmaa", es: "Åland", en: "Åland Islands", de: "Åland-Inseln" },
    region: { fi: "Saaristomeri · Ahvenanmaa", es: "Mar del Archipiélago · Åland", en: "Archipelago Sea · Åland", de: "Schärensee · Åland" },
    image: photoLibrary.aland,
    imageAlt: { fi: "Ahvenanmaan saaristomaisema", es: "Paisaje del archipiélago de Åland", en: "Åland archipelago landscape", de: "Schärenlandschaft von Åland" },
    gallery: [{ src: photoLibrary.alandBadhusparken, alt: { fi: "Badhusparkenin paviljonki Maarianhaminassa", en: "Badhusparken pavilion in Mariehamn", es: "Pabellón de Badhusparken en Mariehamn", de: "Pavillon im Badhusparken in Mariehamn" } }],
    intro: {
      fi: "Ahvenanmaa on kokonainen saaristomaailma: pienet kylät, sillat, lautat, punainen graniitti, meri, pyöräily ja ruokapaikat tekevät hitaasta liikkumisesta osan itse matkaa.",
      es: "Åland es un mundo de islas, pequeños pueblos, puentes, ferris, granito rojo, mar, ciclismo y restaurantes. El desplazamiento lento forma parte de la experiencia.",
      en: "Åland is a world of islands, small villages, bridges, ferries, red granite, sea, cycling and food. Moving slowly is part of the experience.",
      de: "Åland ist eine Welt aus Inseln, kleinen Dörfern, Brücken, Fähren, rotem Granit, Meer, Radfahren und Küche. Langsames Bewegen ist Teil des Erlebnisses.",
    },
    stay: {
      fi: "Majoitusta löytyy hotelleista, mökeistä, B&B-paikoista, leirintäalueista ja saariston pienistä majoituskohteista. Monet mökit sopivat ympärivuotiseen käyttöön.",
      es: "Hay hoteles, cabañas, B&B, camping y pequeños alojamientos del archipiélago. Muchas cabañas funcionan durante todo el año.",
      en: "Choose from hotels, cottages, B&Bs, camping and small archipelago stays. Many cottages are available year-round.",
      de: "Wählen Sie aus Hotels, Ferienhäusern, B&Bs, Camping und kleinen Schärenunterkünften. Viele Ferienhäuser sind ganzjährig verfügbar.",
    },
    food: {
      fi: "Pyöräilyreitit yhdistävät ravintoloita ja kahviloita, ja kesällä paikalliset saaristopaikat ovat tärkeä osa matkantekoa.",
      es: "Las rutas en bicicleta conectan restaurantes y cafés, y en verano la gastronomía local forma parte esencial del viaje.",
      en: "Cycling routes connect restaurants and cafés, making local food part of the journey, especially in summer.",
      de: "Radwege verbinden Restaurants und Cafés und machen regionale Küche besonders im Sommer zum Teil der Reise.",
    },
    do: {
      fi: "Ahvenanmaan saariston reiteillä voi pyöräillä saarelta toiselle siltojen ja lauttayhteyksien avulla. Matkaa voi jatkaa myös Suomen saaristoreitille.",
      es: "Puedes recorrer el archipiélago en bicicleta, cruzando puentes y utilizando ferris entre las islas. También puedes combinar la ruta con el archipiélago finlandés.",
      en: "Cycle across islands using bridges and ferries, then combine the Åland route with the Finnish Archipelago Trail.",
      de: "Radeln Sie über Inseln mit Brücken und Fähren und verbinden Sie die Åland-Route dann mit der finnischen Schärenroute.",
    },
    nature: {
      fi: "Kastelholm, saariston avoimet maisemat, metsät ja rannat tuovat luontoa lähelle. Pienissä saaristokunnissa yöpyminen hidastaa matkaa tarkoituksella.",
      es: "Kastelholm, bosques, costas y paisajes abiertos forman parte del atractivo. Pasar la noche en las islas hace que el viaje sea todavía más pausado.",
      en: "Kastelholm, forests, shorelines and open island landscapes are part of the appeal. Staying overnight on the smaller islands makes the journey even slower.",
      de: "Kastelholm, Wälder, Ufer und offene Insellandschaften gehören zur Anziehungskraft. Übernachten auf den kleineren Inseln macht die Reise noch langsamer.",
    },
    sauna: {
      fi: "Monissa Ahvenanmaan mökeissä on oma sauna, ja saaristossa on myös sauna- ja kylpyläpalveluja. Tarkista kohdekohtainen tarjonta ja aukiolo palveluntarjoajalta.",
      es: "Muchas cabañas de Åland tienen sauna privada y también existen servicios de sauna y spa. Comprueba la oferta concreta con el proveedor.",
      en: "Many Åland cottages have a private sauna, and there are also sauna and spa services. Check the exact offer directly with the provider.",
      de: "Viele Ferienhäuser auf Åland haben eine eigene Sauna, und es gibt auch Sauna- und Spa-Angebote. Prüfen Sie das genaue Angebot direkt beim Anbieter.",
    },
    official: "https://visitaland.com/en/",
    officialLabel: { fi: "Tutustu Visit Ålandiin", es: "Descubre Visit Åland", en: "Explore Visit Åland", de: "Visit Åland entdecken" },
    providers: [
      { name: { fi: "Visit Åland · mökit", es: "Visit Åland · cabañas", en: "Visit Åland · cottages", de: "Visit Åland · Ferienhäuser" }, text: { fi: "Laaja mökki- ja saaristomajoitusten kooste.", es: "Amplia selección de cabañas y alojamientos del archipiélago.", en: "A broad selection of cottages and archipelago accommodation.", de: "Eine breite Auswahl an Ferienhäusern und Schärenunterkünften." }, url: "https://visitaland.com/en/accommodation/cottage/", officialGuide: true },
      { name: { fi: "Visit Åland · pyöräily", es: "Visit Åland · ciclismo", en: "Visit Åland · cycling", de: "Visit Åland · Radfahren" }, text: { fi: "Pyöräilyreitit ja saaristoreitti lauttoineen.", es: "Rutas en bicicleta y la ruta del archipiélago con ferris.", en: "Cycling routes and the archipelago trail with ferries.", de: "Radwege und die Schärenroute mit Fähren." }, url: "https://visitaland.com/en/experience/outdoor/cycle-in-aland/", officialGuide: true },
      { name: { fi: "Visit Åland · hotellit", es: "Visit Åland · hoteles", en: "Visit Åland · hotels", de: "Visit Åland · Hotels" }, text: { fi: "Hotelleja kaupungissa ja saaristossa.", es: "Hoteles en Mariehamn y en el archipiélago.", en: "Hotels in Mariehamn and the archipelago.", de: "Hotels in Mariehamn und den Schären." }, url: "https://visitaland.com/en/accommodation/hotel/", officialGuide: true },
    ],
  },
];

const sarkisaloProviders = saloProviders.filter((provider) => [
  "forby-marina",
  "cafe-vinssi",
  "saaristoravintola-nixor",
  "saaristomokit-sarkisalo",
  "villa-meri-sarkisalo",
  "krailan-sabrina",
  "tiiranta",
  "vuorovetten-jaatelo",
  "niksaaren-sauna",
  "sarkisalo-fishing",
  "forby-rantajooga",
  "aava-adventures",
  "lonnviken",
  "villa-nennebo",
].includes(provider.id));

const internalGuides: Record<string, string> = {
  mathildedal: "salo",
  naantali: "naantali",
  "turku-archipelago": "turku",
  hanko: "hanko",
  aland: "aland",
};

const sectionLabels = {
  fi: { stay: "Majoitus", food: "Ruoka & kahvilat", do: "Tekemistä", nature: "Luonto & meri", sauna: "Sauna", providers: "Poimittuja suoria linkkejä" },
  es: { stay: "Alojamiento", food: "Gastronomía y cafés", do: "Qué hacer", nature: "Naturaleza y mar", sauna: "Sauna", providers: "Enlaces directos seleccionados" },
  en: { stay: "Stay", food: "Food & cafés", do: "Things to do", nature: "Nature & sea", sauna: "Sauna", providers: "Selected direct links" },
  de: { stay: "Übernachten", food: "Küche & Cafés", do: "Aktivitäten", nature: "Natur & Meer", sauna: "Sauna", providers: "Ausgewählte direkte Links" },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const c = locale === "fi"
    ? { title: "Rannikon Suomi | Mathildedal, Naantali, Turku, Hanko & Åland", description: "Ammattimainen opas Suomen rannikon viiteen kiinnostavaan lähtöpisteeseen: Mathildedal, Naantali, Turku, Hanko ja Ahvenanmaa." }
    : locale === "es"
      ? { title: "La Finlandia costera | Mathildedal, Naantali, Turku, Hanko y Åland", description: "Una guía en español por cinco puntos de partida de la costa finlandesa: Mathildedal, Naantali, Turku, Hanko y Åland." }
      : locale === "de" ? { title: "Küstenfinnland | Mathildedal, Naantali, Turku, Hanko & Åland", description: "Ein kuratierter Führer zu fünf Ausgangspunkten für Finnlands Küste: Mathildedal, Naantali, Turku, Hanko und Åland." } : { title: "Coastal Finland | Mathildedal, Naantali, Turku, Hanko & Åland", description: "A curated guide to five starting points for experiencing Finland's coast: Mathildedal, Naantali, Turku, Hanko and Åland." };
  return buildLocalizedMetadata({ locale, title: c.title, description: c.description, path: "coastal-finland" });
}

export default async function CoastalFinlandPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = rawLocale as Locale;
  const cmsPage = await getPageOverride(locale, "coastal-finland");
  if (cmsPage) return <PageOverride page={cmsPage} locale={locale} />;
  const isFi = locale === "fi";
  const labels = localized(sectionLabels, locale) ?? sectionLabels.en;
  const copy = locale === "fi"
    ? { eyebrow: "SUOMEN RANNIKKO JA SAARISTO", title: "Viisi rannikon paikkaa, joista on helppo aloittaa", intro: "Mathildedalin ruukkikylä, Naantalin saaristo, Turku, Hanko ja Ahvenanmaa näyttävät Suomen rannikon eri puolet. Täällä reitti ei ole paketti – sinä päätät, missä viivyt.", note: "Löydä ensin paikka. Tarkista sitten ajantasaiset palvelut ja jatka suoraan palveluntarjoajalle.", nearby: "Myös tämä kuuluu samaan merelliseen kokonaisuuteen", nearbyText: "Särkisalo täydentää Salon rannikkokokonaisuutta: mökkejä, satamia, ravintoloita, melontaa, kalastusta, rantoja ja paikallista saaristoelämää." }
    : locale === "es"
      ? { eyebrow: "LA COSTA Y EL ARCHIPIÉLAGO DE FINLANDIA", title: "Cinco lugares costeros para empezar", intro: "Mathildedal, Naantali, Turku, Hanko y Åland muestran distintas caras de la costa finlandesa. No es un paquete turístico: tú decides dónde parar y cuánto tiempo quedarte.", note: "Descubre primero el lugar. Después comprueba los servicios actuales y continúa directamente con el proveedor.", nearby: "También forma parte de la misma Finlandia marítima", nearbyText: "Särkisalo completa la costa de Salo con cabañas, puertos, restaurantes, kayak, pesca, playas y vida local del archipiélago." }
      : locale === "de" ? { eyebrow: "FINNLANDS KÜSTE UND SCHÄREN", title: "Fünf Küstenorte für den Anfang", intro: "Mathildedal, Naantali, Turku, Hanko und Åland zeigen verschiedene Seiten von Finnlands Küste. Dies ist keine Pauschalreise: Sie wählen, wo Sie anhalten und wie lange Sie bleiben.", note: "Entdecken Sie zuerst den Ort. Prüfen Sie dann aktuelle Angebote und gehen Sie direkt weiter zum Anbieter.", nearby: "Teil derselben Küstengeschichte", nearbyText: "Särkisalo vervollständigt die Küste von Salo mit Ferienhäusern, Häfen, Restaurants, Kajakfahren, Angeln, Stränden und lokalem Inselleben." } : { eyebrow: "FINLAND'S COAST AND ARCHIPELAGO", title: "Five coastal places to start with", intro: "Mathildedal, Naantali, Turku, Hanko and Åland reveal different sides of Finland's coast. This is not a package tour: you choose where to stop and how long to stay.", note: "Discover the place first. Then check current services and continue directly with the provider.", nearby: "Part of the same coastal story", nearbyText: "Särkisalo completes the Salo coast with cottages, harbours, restaurants, kayaking, fishing, beaches and local island life." };

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.title,
    itemListElement: places.map((place, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: place.name[locale] ?? place.name.en,
      url: `${siteUrl}/${locale}/coastal-finland#${place.slug}`,
    })),
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative overflow-hidden bg-brand-950 text-white">
        <Image src={photoLibrary.turkuArchipelagoHouse} alt={locale === "fi" ? "Suomen saaristomaisema" : locale === "es" ? "Paisaje del archipiélago finlandés" : locale === "de" ? "Finnische Schärenlandschaft" : "Finnish archipelago landscape"} fill priority sizes="100vw" className="object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/30 via-brand-950/65 to-brand-950" />
        <div className="container-narrow relative py-24 sm:py-32">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-gold-300">{copy.eyebrow}</p>
          <h1 className="mt-5 max-w-5xl font-display text-5xl font-bold leading-[.95] sm:text-7xl lg:text-8xl">{copy.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/80 sm:text-2xl sm:leading-9">{copy.intro}</p>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-white/75 backdrop-blur">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />{copy.note}
          </div>
        </div>
      </section>

      <section className="container-narrow py-14 sm:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {places.map((place) => (
            <a key={place.slug} href={`#${place.slug}`} className="group overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-soft">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={place.image} alt={place.imageAlt[locale] ?? place.imageAlt.en} fill sizes="(max-width: 640px) 50vw, 20vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-brand-600">{place.region[locale] ?? place.region.en}</p>
                <h2 className="mt-2 font-display text-xl font-bold text-brand-950">{place.name[locale] ?? place.name.en}</h2>
              </div>
            </a>
          ))}
        </div>
      </section>

      {places.map((place, index) => (
        <section key={place.slug} id={place.slug} className={index % 2 ? "bg-brand-50 py-16 sm:py-24" : "bg-white py-16 sm:py-24"}>
          <div className="container-narrow">
            <div className="grid gap-9 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
              <div className={index % 2 ? "lg:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
                  <Image src={place.image} alt={place.imageAlt[locale] ?? place.imageAlt.en} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
                </div>
              </div>
              <div className={index % 2 ? "lg:order-1" : ""}>
                <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600">{place.region[locale] ?? place.region.en}</p>
                <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-950 sm:text-5xl">{place.name[locale] ?? place.name.en}</h2>
                <p className="mt-5 text-lg leading-8 text-slate-700">{place.intro[locale] ?? place.intro.en}</p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href={place.official} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-bold text-white hover:bg-brand-800">
                    {place.officialLabel[locale] ?? place.officialLabel.en}<ArrowUpRight className="h-4 w-4" />
                  </a>
                  {internalGuides[place.slug] ? (
                    <Link href={`/${locale}/${internalGuides[place.slug]}`} className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-5 py-3.5 text-sm font-bold text-brand-900 hover:border-brand-400">
                      {locale === "fi" ? "Avaa meidän opas" : locale === "es" ? "Abrir nuestra guía" : locale === "de" ? "Unseren Reiseführer öffnen" : "Open our guide"}<ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : null}
                </div>
              </div>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                { icon: BedDouble, title: labels.stay, text: place.stay[locale] ?? place.stay.en },
                { icon: Utensils, title: labels.food, text: place.food[locale] ?? place.food.en },
                { icon: Bike, title: labels.do, text: place.do[locale] ?? place.do.en },
                { icon: Leaf, title: labels.nature, text: place.nature[locale] ?? place.nature.en },
              ].map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                  <ThemedCardImage topic={title} />
                  <Icon className="h-6 w-6 text-brand-700" />
                  <h3 className="mt-4 font-display text-xl font-bold text-brand-950">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </article>
              ))}
            </div>

            <article className="mt-4 rounded-3xl border border-amber-200 bg-amber-50 p-6">
              <Flame className="h-6 w-6 text-amber-600" />
              <h3 className="mt-4 font-display text-xl font-bold text-brand-950">{labels.sauna}</h3>
              <p className="mt-3 max-w-4xl text-sm leading-6 text-slate-700">{place.sauna[locale] ?? place.sauna.en}</p>
            </article>

            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {place.gallery.map((image) => (
                <div key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-100">
                  <Image src={image.src} alt={image.alt[locale] ?? image.alt.en} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="font-display text-2xl font-bold text-brand-950">{labels.providers}</h3>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {place.providers.map((provider) => (
                  <a key={provider.name.en} href={provider.url} target="_blank" rel="noopener noreferrer" className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
                    <ThemedCardImage topic={(localized(provider.name, locale) ?? provider.name.en) + " " + (localized(provider.text, locale) ?? provider.text.en)} alt={localized(provider.name, locale) ?? provider.name.en} className="mb-4 h-28" />
                    <h4 className="font-semibold text-brand-950">{provider.name[locale] ?? provider.name.en}</h4>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{provider.text[locale] ?? provider.text.en}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-brand-700">{provider.officialGuide ? (isFi ? "Avaa virallinen opas" : locale === "es" ? "Abrir guía oficial" : locale === "de" ? "Offiziellen Reiseführer öffnen" : "Open official guide") : (isFi ? "Siirry palveluntarjoajalle" : locale === "es" ? "Ir al proveedor" : locale === "de" ? "Zum Anbieter" : "Visit provider")}<ArrowUpRight className="h-3.5 w-3.5" /></span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}


      <section className="bg-brand-50 py-16 sm:py-24" id="sarkisalo">
        <div className="container-narrow">
          <div className="grid gap-9 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-card">
                <Image src={photoLibrary.sarkisalo} alt={locale === "fi" ? "Särkisalon saaristo" : locale === "es" ? "Archipiélago de Särkisalo" : locale === "de" ? "Schären von Särkisalo" : "Särkisalo archipelago"} fill sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600">{locale === "fi" ? "Salo · Särkisalo · Förby" : locale === "es" ? "Salo · Särkisalo · Förby" : locale === "de" ? "Salo · Särkisalo · Förby" : "Salo · Särkisalo · Förby"}</p>
              <h2 className="mt-3 font-display text-4xl font-bold leading-tight text-brand-950 sm:text-5xl">
                {locale === "fi" ? "Särkisalo – meri on osa arkea" : locale === "es" ? "Särkisalo: el mar como forma de vida" : locale === "de" ? "Särkisalo – wo das Meer Teil des Alltags ist" : "Särkisalo – where the sea is part of everyday life"}
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                {locale === "fi"
                  ? "Särkisalo on eteläisen Salon saaristopitäjä, jossa kalastus, merenkulku ja kalkkiteollisuuden historia näkyvät edelleen maisemassa. Nykyinen Särkisalo sopii erityisesti matkailijalle, joka haluaa mökin meren ääreltä, kahvilan satamasta, retken vesille, paikallista ruokaa ja illan saunassa – ilman kiirettä."
                  : locale === "es"
                    ? "Särkisalo es una localidad insular del sur de Salo, marcada por la pesca, la navegación y una historia ligada a la industria de la cal. Hoy es especialmente atractiva para quien busca una cabaña junto al mar, un café en el puerto, actividades en el agua, comida local y sauna."
                    : locale === "de" ? "Särkisalo ist eine Inselgemeinde im südlichen Salo, geprägt von Fischerei, Seefahrt und einer Geschichte der Kalkproduktion. Heute eignet es sich für Reisende, die ein Ferienhaus am Meer, ein Hafen-Café, Zeit auf dem Wasser, regionale Küche und Sauna ohne Eile suchen." : "Särkisalo is an island community in southern Salo shaped by fishing, seafaring and a history of lime production. Today it suits travellers looking for a seaside cottage, a harbour café, time on the water, local food and sauna without the rush."}
              </p>
              <p className="mt-4 text-sm leading-6 text-slate-500">
                {locale === "fi" ? "VisitSalo nostaa esiin myös vene- ja polkupyörävuokrauksen, melonnan, kalastusretket, juhla- ja kokoustilat, vierassatamat sekä pienet kesäkahvilat ja ravintolat." : locale === "es" ? "La guía de Salo destaca además alquiler de barcos y bicicletas, kayak, pesca guiada, espacios para eventos, puertos de visitantes y pequeños cafés y restaurantes de verano." : locale === "de" ? "Der Salo-Führer hebt außerdem Boots- und Fahrradverleih, Kajakfahren, Angelausflüge, Veranstaltungsorte, Gästehäfen und kleine Sommercafés und Restaurants hervor." : "The Salo guide also highlights boat and bicycle rental, kayaking, fishing trips, event spaces, guest harbours and small summer cafés and restaurants."}
              </p>
              <a href="https://visitsalo.fi/sarkisalo-ja-meri/" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-950 px-6 py-3.5 text-sm font-bold text-white">
                {locale === "fi" ? "Tutustu VisitSalon Särkisalo-oppaaseen" : locale === "es" ? "Ver la guía de Särkisalo" : locale === "de" ? "Särkisalo mit VisitSalo entdecken" : "Explore Särkisalo with VisitSalo"}<ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sarkisaloProviders.slice(0, 8).map((provider) => (
              <Link key={provider.id} href={`/${locale}/providers/salo-${provider.id}`} className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
                {provider.image ? (
                  <div className="relative -mx-5 -mt-5 mb-4 aspect-[16/10] overflow-hidden rounded-t-3xl">
                    <Image src={provider.image} alt={provider.nameByLocale?.[locale] || provider.name} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                ) : <ThemedCardImage topic={provider.name} alt={provider.name} className="mb-4 h-28" />}
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-brand-600">{(providerCategoryLabels[locale] ?? providerCategoryLabels.en)[provider.category]}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-brand-950">{provider.nameByLocale?.[locale] || provider.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{provider.description[locale] ?? provider.description.en}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.1em] text-brand-700">{provider.officialGuide ? (locale === "fi" ? "Avaa virallinen opas" : locale === "es" ? "Abrir guía oficial" : locale === "de" ? "Offiziellen Reiseführer öffnen" : "Open official guide") : (locale === "fi" ? "Katso palveluntarjoaja" : locale === "es" ? "Ver proveedor" : locale === "de" ? "Anbieter ansehen" : "View provider")}<ArrowUpRight className="h-3.5 w-3.5" /></span>
              </Link>
            ))}
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {sarkisaloProviders.slice(8, 14).map((provider) => (
              <a key={provider.id} href={provider.url} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white bg-white p-5 shadow-sm">
                <ThemedCardImage topic={provider.name} alt={provider.name} className="mb-4 h-24" />
                <h3 className="font-semibold text-brand-950">{provider.nameByLocale?.[locale] || provider.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{provider.description[locale] ?? provider.description.en}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-narrow">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600">{locale === "fi" ? "Syvennä matkaa" : locale === "es" ? "Profundiza en tu viaje" : locale === "de" ? "Tiefer eintauchen" : "Go deeper"}</p>
            <h2 className="mt-3 font-display text-4xl font-bold text-brand-950 sm:text-5xl">{locale === "fi" ? "Alueoppaat yhdellä sivulla" : locale === "es" ? "Guías regionales en un solo lugar" : locale === "de" ? "Regionale Reiseführer an einem Ort" : "Regional guides in one place"}</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">{locale === "fi" ? "Aloita tästä ja siirry sitten alueen omaan oppaaseen. Näin löydät enemmän majoituksia, ruokapaikkoja, elämyksiä ja paikallisia palveluita ilman että matkasi muuttuu valmispaketiksi." : locale === "es" ? "Empieza aquí y después entra en la guía específica de cada región. Encontrarás más alojamiento, gastronomía, experiencias y servicios locales sin convertir el viaje en un paquete turístico." : locale === "de" ? "Beginnen Sie hier und öffnen Sie dann den eigenen regionalen Reiseführer. Finden Sie mehr Unterkünfte, Küche, Erlebnisse und lokale Angebote, ohne die Reise in eine Pauschalreise zu verwandeln." : "Start here and then open the dedicated regional guide. Find more accommodation, food, experiences and local services without turning the journey into a package tour."}</p>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Salo", "salo", locale === "fi" ? "Mathildedal, Teijo, Särkisalo, Perniö ja kaupungin palvelut." : locale === "es" ? "Mathildedal, Teijo, Särkisalo, Perniö y servicios de la ciudad." : locale === "de" ? "Mathildedal, Teijo, Särkisalo, Perniö und Stadtangebote." : "Mathildedal, Teijo, Särkisalo, Perniö and town services."],
              ["Turku", "turku", locale === "fi" ? "Aurajoki, historia, Ruissalo, ruoka, sauna ja saaristo." : locale === "es" ? "Río Aura, historia, Ruissalo, gastronomía, sauna y archipiélago." : locale === "de" ? "Fluss Aura, Geschichte, Ruissalo, Küche, Sauna und Schären." : "Aura River, history, Ruissalo, food, sauna and archipelago."],
              ["Naantali", "naantali", locale === "fi" ? "Vanhakaupunki, satama, Kultaranta, Muumimaailma ja pieni saaristoreitti." : locale === "es" ? "Casco antiguo, puerto, Kultaranta, Moominworld y ruta corta del archipiélago." : locale === "de" ? "Altstadt, Hafen, Kultaranta, Mumintal und die Kleine Schärenroute." : "Old Town, harbour, Kultaranta, Moominworld and the Small Archipelago Trail."],
              ["Hanko", "hanko", locale === "fi" ? "Rannat, avomeri, luonto, pyöräily, ruoka ja saunat." : locale === "es" ? "Playas, mar abierto, naturaleza, ciclismo, gastronomía y saunas." : locale === "de" ? "Strände, offenes Meer, Natur, Radfahren, Küche und Saunen." : "Beaches, open sea, nature, cycling, food and saunas."],
              ["Kemiönsaari & Rosala", "kimitoon", locale === "fi" ? "Viikinkikeskus, Kasnäs, Bengtskär, saaristomajoitus ja meri." : locale === "es" ? "Centro Vikingo, Kasnäs, Bengtskär, alojamiento y mar." : locale === "de" ? "Wikingerzentrum, Kasnäs, Bengtskär, Inselunterkünfte und Meer." : "Viking Centre, Kasnäs, Bengtskär, island stays and the sea."],
              ["Porvoo", "porvoo", locale === "fi" ? "Vanha Porvoo, jokiranta, kulttuuri, ruoka ja saariston läheisyys." : locale === "es" ? "Casco antiguo, río, cultura, gastronomía y archipiélago cercano." : locale === "de" ? "Altstadt, Leben am Fluss, Kultur, Küche und nahe Schären." : "Old Town, riverside life, culture, food and nearby archipelago."],
              [locale === "fi" ? "Kaakkois-Suomi" : locale === "es" ? "Sureste de Finlandia" : locale === "de" ? "Südostfinnland" : "Southeast Finland", "southeast-finland", locale === "fi" ? "Kotka, Hamina, Loviisa, Strömfors, Valkmusa ja Itäisen Suomenlahden saaristo." : locale === "es" ? "Kotka, Hamina, Loviisa, Strömfors, Valkmusa y el archipiélago del Golfo de Finlandia." : locale === "de" ? "Kotka, Hamina, Loviisa, Strömfors, Valkmusa und die Schären des östlichen Finnischen Meerbusens." : "Kotka, Hamina, Loviisa, Strömfors, Valkmusa and the Eastern Gulf of Finland archipelago."],
              ["Åland", "aland", locale === "fi" ? "Pyöräily, saaristoreitti, mökit, ruoka ja pienet saaret." : locale === "es" ? "Ciclismo, ruta del archipiélago, cabañas, gastronomía e islas." : locale === "de" ? "Radfahren, Schärenroute, Ferienhäuser, Küche und kleine Inseln." : "Cycling, archipelago trail, cottages, food and small islands."],
              ["Porvoo", "porvoo", locale === "fi" ? "Vanha Porvoo, jokiranta, ruoka, kulttuuri ja saariston läheisyys." : locale === "es" ? "Casco antiguo, río, gastronomía, cultura y archipiélago." : locale === "de" ? "Altstadt, Leben am Fluss, Küche, Kultur und die nahen Schären." : "Old Town, riverside life, food, culture and the nearby archipelago."],
            ].map(([name, href, text]) => (
              <Link key={href} href={`/${locale}/${href}`} className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-card">
                <ThemedCardImage topic={name} alt={name} />
                <h3 className="font-display text-2xl font-bold text-brand-950">{name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-800">{locale === "fi" ? "Avaa opas" : locale === "es" ? "Abrir guía" : locale === "de" ? "Reiseführer öffnen" : "Open guide"}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white sm:py-20">
        <div className="container-narrow grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-gold-300">{copy.nearby}</p>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">Särkisalo & Salo Coast</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-white/70">{copy.nearbyText}</p>
          </div>
          <Link href={`/${locale}/salo/kylat`} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-brand-950">
            {locale === "fi" ? "Avaa Salo-opas" : locale === "es" ? "Abrir la guía de Salo" : locale === "de" ? "Salo-Reiseführer öffnen" : "Open the Salo guide"}<ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
