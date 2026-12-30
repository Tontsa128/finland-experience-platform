import Link from "next/link";
import type { Locale } from "@/types";
import { photoLibrary } from "@/lib/photo-library";
import { KimitoonKansakouluCategoryCard } from "@/components/salo/KimitoonKansakouluCategoryCard";
import { KimitoonProviderCards } from "@/components/salo/KimitoonProviderCards";
import type { KimitoonCategory } from "@/lib/kimitoon-providers";
import { localized } from "@/lib/utils";

type Category = KimitoonCategory;

const copy = {
  fi: {
    eyebrow: "Saariston portti · Varsinais-Suomi",
    title: "Kemiö ja Kemiönsaari",
    intro: "Saavu saariston rytmiin. Tutustu satamiin, kyliin, lähiruokaan, historiaan ja merellisiin retkiin – omaan tahtiin, paikallisia tekijöitä arvostaen.",
    storyTitle: "Saaristo, jossa on tilaa hengittää",
    story: "Kemiönsaari on portti Saaristomeren kansallispuistoon ja saaristoon, jossa kylät, satamat, metsät ja merimaisemat vaihtuvat lyhyiden ajomatkojen ja veneyhteyksien varrella. Taalintehtaan ruukkihistoria, Kemiön kulttuurikohteet ja etelän Kasnäsin yhteydet ulkosaaristoon tekevät alueesta monipuolisen tukikohdan.",
    explore: "Tutustu alueeseen",
    categories: "Suunnittele oma saaristopäiväsi",
    places: "Paikallisia paikkoja ja elämyksiä",
    events: "Tapahtumat ja paikallinen elämä",
    eventsText: "Markkinat, konsertit, työpajat ja kylien omat tapahtumat tuovat saaristoon elämää eri vuodenaikoina. Ajankohtaiset päivät ja ilmoittautumiset kannattaa tarkistaa järjestäjien kalenterista.",
    plan: "Näin saavut",
    planText: "Kemiönsaarelle pääsee autolla ja bussilla. Turusta matka kestää yleensä alle tunnin ja Helsingistä noin kaksi tuntia, mutta jatkoyhteydet saaristoon kannattaa suunnitella etukäteen. Kasnäs toimii tärkeänä yhteyspaikkana ulkosaaristoon.",
    official: "Virallinen matkailusivusto",
    visit: "Katso lisätiedot",
    source: "Kuva ja lähde",
    category: {
      majoitus: ["Majoitu saariston rauhassa", "Pienet majatalot, mökit ja merelliset majoituskohteet – tarkista saatavuus ja varaus suoraan palveluntarjoajalta."],
      ruoka: ["Maista paikallisia makuja", "Kahvilat, leipomot, satamaravintolat ja lähiruokatuottajat nostavat esiin saariston omat raaka-aineet."],
      luonto: ["Lähde luontoon", "Saaristomeren kansallispuisto, rannat, metsäpolut ja saarten vaihtelevat maisemat tarjoavat retkiä eri tasoisille kulkijoille."],
      kulttuuri: ["Historiaa ja kulttuuria", "Taalintehtaan ruukkiperintö, Sagalundin museo ja paikalliset kulttuuritilat kertovat alueen elämästä ennen ja nyt."],
      saaristo: ["Satamat ja ulkosaaret", "Kasnäs, Rosala, Bengtskär ja muut saaristokohteet avaavat näkymiä merelle. Tarkista lautta- ja veneyhteydet ennen matkaa."],
      tapahtumat: ["Kohtaa paikallinen saaristo", "Tapahtumakalenteri kokoaa markkinoita, konsertteja, näyttelyitä ja yhteisöllisiä tapahtumia. Varmista ajankohta järjestäjältä."]
    }
  },
  en: {
    eyebrow: "Gateway to the archipelago · Southwest Finland",
    title: "Kimitoön and the Archipelago",
    intro: "Find your own island rhythm. Explore harbours, villages, local food, history and sea adventures at an unhurried pace, supporting local businesses along the way.",
    storyTitle: "An archipelago with room to breathe",
    story: "Kimitoön is a gateway to the Archipelago Sea National Park and an island region of villages, harbours, forests and changing seascapes. Dalsbruk's ironworks heritage, cultural attractions around Kimito and connections from Kasnäs to the outer islands make the area a versatile base for exploring.",
    explore: "Explore the region",
    categories: "Plan your own island day",
    places: "Local places and experiences",
    events: "Events and local life",
    eventsText: "Markets, concerts, workshops and village events bring the islands to life throughout the year. Check current dates and registration details with the official event calendar.",
    plan: "Getting here",
    planText: "Kimitoön is accessible by car and bus. The drive usually takes under an hour from Turku and around two hours from Helsinki, but onward island connections should be planned ahead. Kasnäs is an important hub for trips to the outer archipelago.",
    official: "Official tourism website",
    visit: "More information",
    source: "Photo and source",
    category: {
      majoitus: ["Stay close to island life", "Discover guesthouses, cottages and seaside stays. Check availability and book directly with each provider."],
      ruoka: ["Taste local flavours", "Cafés, bakeries, harbour restaurants and local producers showcase the ingredients and flavours of the archipelago."],
      luonto: ["Head outdoors", "The Archipelago Sea National Park, shorelines, forest trails and varied island landscapes offer routes for different abilities."],
      kulttuuri: ["History and culture", "Dalsbruk's ironworks heritage, Sagalund open-air museum and local cultural venues tell the story of island life past and present."],
      saaristo: ["Harbours and outer islands", "Kasnäs, Rosala, Bengtskär and other island destinations open up the seascape. Check ferry and boat connections before travelling."],
      tapahtumat: ["Meet the local archipelago", "The event calendar features markets, concerts, exhibitions and community events. Confirm dates with organisers."]
    }
  },
  es: {
    eyebrow: "Puerta al archipiélago · Suroeste de Finlandia",
    title: "Kimitoön y el archipiélago",
    intro: "Encuentra tu propio ritmo isleño. Descubre puertos, pueblos, sabores locales, historia y excursiones por mar sin prisas y apoyando a los negocios locales.",
    storyTitle: "Un archipiélago con espacio para respirar",
    story: "Kimitoön es la puerta al Parque Nacional del Mar del Archipiélago y a una región de pueblos, puertos, bosques y paisajes marítimos cambiantes. La historia industrial de Dalsbruk, los lugares culturales de Kimito y las conexiones desde Kasnäs hacia las islas exteriores convierten la zona en una base versátil para explorar.",
    explore: "Explora la región",
    categories: "Planifica tu día en las islas",
    places: "Lugares y experiencias locales",
    events: "Eventos y vida local",
    eventsText: "Mercados, conciertos, talleres y eventos de los pueblos animan las islas durante todo el año. Consulta las fechas y la inscripción en el calendario oficial.",
    plan: "Cómo llegar",
    planText: "Se puede llegar a Kimitoön en coche y autobús. El trayecto suele durar menos de una hora desde Turku y unas dos horas desde Helsinki; conviene planificar con antelación las conexiones marítimas. Kasnäs es un importante punto de conexión con las islas exteriores.",
    official: "Web oficial de turismo",
    visit: "Más información",
    source: "Foto y fuente",
    category: {
      majoitus: ["Alójate junto al archipiélago", "Descubre casas de huéspedes, cabañas y alojamientos junto al mar. Comprueba la disponibilidad y reserva directamente."],
      ruoka: ["Saborea los productos locales", "Cafeterías, panaderías, restaurantes portuarios y productores locales muestran los sabores del archipiélago."],
      luonto: ["Sal a la naturaleza", "El Parque Nacional del Mar del Archipiélago, las costas, los senderos forestales y los paisajes isleños ofrecen rutas variadas."],
      kulttuuri: ["Historia y cultura", "El patrimonio industrial de Dalsbruk, el museo al aire libre Sagalund y los espacios culturales cuentan la vida local de ayer y hoy."],
      saaristo: ["Puertos e islas exteriores", "Kasnäs, Rosala, Bengtskär y otros destinos muestran el paisaje marítimo. Comprueba las conexiones de ferry y barco antes de viajar."],
      tapahtumat: ["Conoce la vida local", "El calendario reúne mercados, conciertos, exposiciones y actividades comunitarias. Confirma las fechas con los organizadores."]
    }
  },
  de: { eyebrow: "Tor zu den Schären · Südwestfinnland", title: "Kimitoön und die Schären", intro: "Finden Sie Ihren eigenen Inselrhythmus. Entdecken Sie Häfen, Dörfer, regionale Küche, Geschichte und Meerabenteuer in aller Ruhe und unterstützen Sie dabei lokale Betriebe.", storyTitle: "Schären mit Raum zum Atmen", story: "Kimitoön ist ein Tor zum Nationalpark Schärenmeer und eine Inselregion aus Dörfern, Häfen, Wäldern und wechselnden Meereslandschaften. Das Hüttenerbe von Dalsbruk, kulturelle Ziele rund um Kimito und die Verbindungen von Kasnäs zu den äußeren Inseln machen die Region zu einem vielseitigen Ausgangspunkt.", explore: "Region entdecken", categories: "Planen Sie Ihren eigenen Inseltag", places: "Lokale Orte und Erlebnisse", events: "Veranstaltungen und lokales Leben", eventsText: "Märkte, Konzerte, Workshops und Dorfveranstaltungen beleben die Inseln das ganze Jahr über. Prüfen Sie aktuelle Termine und Anmeldedetails im offiziellen Veranstaltungskalender.", plan: "Anreise", planText: "Kimitoön ist mit Auto und Bus erreichbar. Die Fahrt dauert meist unter einer Stunde ab Turku und rund zwei Stunden ab Helsinki, weiterführende Inselverbindungen sollten jedoch im Voraus geplant werden. Kasnäs ist ein wichtiger Knotenpunkt für Fahrten in die äußeren Schären.", official: "Offizielle Tourismus-Website", visit: "Weitere Informationen", source: "Foto und Quelle", category: { majoitus: ["Nah am Inselleben übernachten", "Entdecken Sie Gästehäuser, Ferienhäuser und Unterkünfte am Meer. Prüfen Sie die Verfügbarkeit und buchen Sie direkt beim Anbieter."], ruoka: ["Regionale Aromen probieren", "Cafés, Bäckereien, Hafenrestaurants und lokale Erzeuger zeigen die Zutaten und Aromen der Schären."], luonto: ["Raus in die Natur", "Der Nationalpark Schärenmeer, Ufer, Waldwege und vielfältige Insellandschaften bieten Routen für unterschiedliche Ansprüche."], kulttuuri: ["Geschichte und Kultur", "Das Hüttenerbe von Dalsbruk, das Freilichtmuseum Sagalund und lokale Kulturorte erzählen vom Inselleben früher und heute."], saaristo: ["Häfen und äußere Inseln", "Kasnäs, Rosala, Bengtskär und andere Inselziele öffnen die Meereslandschaft. Prüfen Sie Fähr- und Bootsverbindungen vor der Reise."], tapahtumat: ["Die lokalen Schären kennenlernen", "Der Veranstaltungskalender bietet Märkte, Konzerte, Ausstellungen und Gemeindeveranstaltungen. Bestätigen Sie Termine bei den Veranstaltern."] } }
};

const categories: { id: Category; title: LocalizedContent<string>; description: LocalizedContent<string>; image: string; url: string }[] = [
  { id:"majoitus",title:{fi:"Majoitus",en:"Places to stay",es:"Alojamiento", de: "Unterkünfte"},description:{fi:"Hotellit, majatalot, huvilat, mökit, glamping ja muut yöpymispaikat.",en:"Hotels, guesthouses, villas, cottages, glamping and other places to stay.",es:"Hoteles, casas de huéspedes, villas, cabañas, glamping y otros alojamientos.", de: "Hotels, Gästehäuser, Villen, Ferienhäuser, Glamping und andere Übernachtungsmöglichkeiten."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/Kasnas-gasthamn-760x507.jpg",url:"https://www.visitkimitoon.fi/fi/syo_ja_majoitu/majoitu/"},
  { id:"ruoka",title:{fi:"Ravintolat, kahvilat ja lähiruoka",en:"Restaurants, cafés and local food",es:"Restaurantes, cafeterías y gastronomía local", de: "Restaurants, Cafés und regionale Küche"},description:{fi:"Ravintolat, kahvilat, baarit, kalatuotteet, tilapuodit ja paikalliset maut.",en:"Restaurants, cafés, bars, fish products, farm shops and local flavours.",es:"Restaurantes, cafeterías, bares, pescado, tiendas de granja y sabores locales.", de: "Restaurants, Cafés, Bars, Fischprodukte, Hofläden und regionale Aromen."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2026/04/Visitkimito_NLux_cJaskaPoikonen-1472-1162x657.jpg",url:"https://www.visitkimitoon.fi/fi/syo_ja_majoitu/ravintolat_ja_kahvilat/"},
  { id:"aktiviteetit",title:{fi:"Aktiviteetit ja elämykset",en:"Activities and experiences",es:"Actividades y experiencias", de: "Aktivitäten und Erlebnisse"},description:{fi:"Melonta, veneily, kalastus, purjehdus, pyöräily, kiipeily ja opastetut retket.",en:"Kayaking, boating, fishing, sailing, cycling, climbing and guided excursions.",es:"Kayak, navegación, pesca, vela, ciclismo, escalada y excursiones guiadas.", de: "Kajakfahren, Bootfahren, Angeln, Segeln, Radfahren, Klettern und geführte Ausflüge."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/oro-flygbilder6-760x427.jpg",url:"https://www.visitkimitoon.fi/fi/nae-ja-koe/aktiviteetit/"},
  { id:"saaristo",title:{fi:"Saaristo, saaret ja satamat",en:"Archipelago, islands and harbours",es:"Archipiélago, islas y puertos", de: "Schären, Inseln und Häfen"},description:{fi:"Vierassatamat, ulkosaaret, veneyhteydet ja merelliset vierailukohteet.",en:"Guest harbours, outer islands, boat connections and maritime destinations.",es:"Puertos deportivos, islas exteriores, conexiones marítimas y destinos costeros.", de: "Gästehäfen, äußere Inseln, Bootsverbindungen und maritime Ziele."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/dalsbruk-gasthamn1-1-760x507.jpg",url:"https://www.visitkimitoon.fi/fi/suunnittele/vierasvenesatamat/"},
  { id:"luonto",title:{fi:"Luonto ja ulkoilu",en:"Nature and outdoors",es:"Naturaleza y actividades al aire libre", de: "Natur und Outdoor"},description:{fi:"Luontopolut, retkeilyreitit, rannat, pyöräily ja Saaristomeren kansallispuisto.",en:"Nature trails, hiking routes, beaches, cycling and the Archipelago Sea National Park.",es:"Senderos naturales, rutas de senderismo, playas, ciclismo y el Parque Nacional del Mar del Archipiélago.", de: "Naturwege, Wanderrouten, Strände, Radfahren und der Nationalpark Schärenmeer."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/oro-flygbilder6-760x427.jpg",url:"https://www.visitkimitoon.fi/fi/nae-ja-koe/luontopolut-ja-ulkoilureitit/"},
  { id:"kulttuuri",title:{fi:"Kulttuuri, museot ja nähtävyydet",en:"Culture, museums and sights",es:"Cultura, museos y lugares de interés", de: "Kultur, Museen und Sehenswürdigkeiten"},description:{fi:"Museot, majakat, galleriat, ruukkihistoria, näyttelyt ja kulttuurikohteet.",en:"Museums, lighthouses, galleries, ironworks heritage, exhibitions and cultural sites.",es:"Museos, faros, galerías, patrimonio industrial, exposiciones y lugares culturales.", de: "Museen, Leuchttürme, Galerien, Hüttenerbe, Ausstellungen und Kulturorte."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2023/05/sagalund30-760x507.jpg",url:"https://www.visitkimitoon.fi/fi/nae-ja-koe/vierailukohteet/"},
  { id:"hyvinvointi",title:{fi:"Hyvinvointi ja terveys",en:"Wellbeing and health",es:"Bienestar y salud", de: "Wohlbefinden und Gesundheit"},description:{fi:"Kylpylä, sauna, rentoutuminen ja muut hyvinvointipalvelut.",en:"Spa, sauna, relaxation and other wellbeing services.",es:"Spa, sauna, relajación y otros servicios de bienestar.", de: "Spa, Sauna, Entspannung und andere Wellnessangebote."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/Kasnas-gasthamn-760x507.jpg",url:"https://www.kasnas.com/"},
  { id:"kuljetukset",title:{fi:"Kuljetukset ja yhteydet",en:"Transport and connections",es:"Transporte y conexiones", de: "Verkehr und Verbindungen"},description:{fi:"Taksit, tilausliikenne, lautat, venekuljetukset ja saapumisohjeet.",en:"Taxis, charter transport, ferries, boat transfers and arrival information.",es:"Taxis, transporte concertado, ferris, traslados en barco e información de llegada.", de: "Taxis, Charterverkehr, Fähren, Bootstransfers und Anreiseinformationen."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/dalsbruk-gasthamn1-1-760x507.jpg",url:"https://www.visitkimitoon.fi/fi/suunnittele/taksi-ja-tilausliikenne/"},
  { id:"ostokset",title:{fi:"Ostokset ja paikalliset puodit",en:"Shopping and local shops",es:"Compras y tiendas locales", de: "Einkaufen und lokale Geschäfte"},description:{fi:"Tilapuodit, käsityöt, paikalliset tuotteet ja ostospaikat.",en:"Farm shops, crafts, local products and shopping destinations.",es:"Tiendas de granja, artesanía, productos locales y comercios.", de: "Hofläden, Kunsthandwerk, regionale Produkte und Einkaufsziele."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2026/04/Visitkimito_NLux_cJaskaPoikonen-1472-1162x657.jpg",url:"https://www.visitkimitoon.fi/fi/kohteet/"},
  { id:"talviaktiviteetit",title:{fi:"Talviaktiviteetit",en:"Winter activities",es:"Actividades de invierno", de: "Winteraktivitäten"},description:{fi:"Talvikauden retket ja aktiviteetit sekä ajantasaiset olosuhdetiedot.",en:"Winter excursions and activities with current condition information.",es:"Excursiones y actividades de invierno con información actualizada sobre las condiciones.", de: "Winterausflüge und -aktivitäten mit aktuellen Informationen zu den Bedingungen."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/oro-flygbilder6-760x427.jpg",url:"https://kartta.kemionsaari.fi/"},
  { id:"tapahtumat",title:{fi:"Tapahtumat ja festivaalit",en:"Events and festivals",es:"Eventos y festivales", de: "Veranstaltungen und Festivals"},description:{fi:"Festivaalit, konsertit, markkinat, näyttelyt ja kylien tapahtumat.",en:"Festivals, concerts, markets, exhibitions and village events.",es:"Festivales, conciertos, mercados, exposiciones y eventos locales.", de: "Festivals, Konzerte, Märkte, Ausstellungen und Dorfveranstaltungen."},image:photoLibrary.rosalaVikingHall,url:"https://evenemang.kimitoon.fi/"},
  { id:"tapahtumapaikat",title:{fi:"Tapahtuma- ja juhlatilat",en:"Event and celebration venues",es:"Espacios para eventos y celebraciones", de: "Veranstaltungs- und Festorte"},description:{fi:"Juhlatilat, kokouspaikat ja tapahtumien järjestämiseen sopivat kohteet.",en:"Celebration venues, meeting spaces and places for events.",es:"Espacios para celebraciones, reuniones y eventos.", de: "Festorte, Tagungsräume und Orte für Veranstaltungen."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2023/05/sagalund30-760x507.jpg",url:"https://www.visitkimitoon.fi/fi/kohteet/"},
  { id:"muut-palvelut",title:{fi:"Muut matkailupalvelut",en:"Other visitor services",es:"Otros servicios para visitantes", de: "Weitere Besucherdienste"},description:{fi:"Matkailijan muut hyödylliset palvelut, kartat ja paikalliset palvelupisteet.",en:"Other useful visitor services, maps and local information points.",es:"Otros servicios útiles para visitantes, mapas y puntos de información local.", de: "Weitere nützliche Besucherdienste, Karten und lokale Informationspunkte."},image:"https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/dalsbruk-gasthamn1-1-760x507.jpg",url:"https://kartta.kemionsaari.fi/"}
];

const places = [
  { title: "Taalintehdas", sub: { fi: "Historiallinen ruukkikylä, vierasvenesatama ja palvelut meren äärellä.", en: "Historic ironworks village, guest harbour and services by the sea.", es: "Pueblo siderúrgico histórico, puerto deportivo y servicios junto al mar.", de: "Historisches Hüttendorf, Gästehafen und Angebote am Meer." }, image: "https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/dalsbruk-gasthamn1-1-760x507.jpg", url: "/destinations/kemionsaari/kohde/taalintehdas" },
  { title: "Kasnäs", sub: { fi: "Kylpylä, hotelli, satama ja yhteydet ulkosaaristoon.", en: "Spa, hotel, harbour and connections to the outer archipelago.", es: "Spa, hotel, puerto y conexiones con el archipiélago exterior.", de: "Spa, Hotel, Hafen und Verbindungen in die äußeren Schären." }, image: "https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/Kasnas-gasthamn-760x507.jpg", url: "/destinations/kemionsaari/kohde/kasnas" },
  { title: "Rosala", sub: { fi: "Viikinkikeskus, saaristohistoria ja retket Bengtskäriin.", en: "Viking heritage, island history and trips to Bengtskär.", es: "Historia vikinga, patrimonio isleño y excursiones a Bengtskär.", de: "Wikingererbe, Inselgeschichte und Fahrten nach Bengtskär." }, image: photoLibrary.rosalaVikingCentre, url: "/destinations/rosala" },
  { title: "Bengtskär", sub: { fi: "Avomeren majakka ja meriretki – kuljetukset ja aukiolo vaihtelevat kauden mukaan.", en: "An offshore lighthouse and sea excursion; transport and opening dates vary by season.", es: "Un faro en mar abierto y una excursión marítima; el transporte y la apertura varían según la temporada.", de: "Ein Leuchtturm auf offener See und eine Meeresexkursion; Transport und Öffnungszeiten variieren je nach Saison." }, image: "https://cdn.johku.com/rosala/largefiles/94.jpg", url: "/destinations/bengtskar" },
  { title: "Söderlångvikin kartano", sub: { fi: "Taide- ja henkilöhistoriallinen museo, omenatarhat, ravintola ja luontopolut.", en: "Art and personal-history museum, apple orchards, restaurant and nature trails.", es: "Museo de arte e historia personal, huertos, restaurante y senderos naturales.", de: "Kunst- und personenhistorisches Museum, Apfelgärten, Restaurant und Naturwege." }, image: "https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2023/03/sloderlangvik-museum2-760x507.jpg", url: "/destinations/kemionsaari/kohde/soderlangvik" },
  { title: "Sagalund", sub: { fi: "Ulkomuseo, puutarha ja lasten kulttuurikeskus Kemiössä.", en: "Open-air museum, garden and children’s culture centre in Kimito.", es: "Museo al aire libre, jardín y centro cultural infantil en Kimito.", de: "Freilichtmuseum, Garten und Kinderkulturzentrum in Kimito." }, image: "https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2023/05/sagalund30-760x507.jpg", url: "/destinations/kemionsaari/kohde/sagalund" },
  { title: "Örön linnakesaari", sub: { fi: "Rannikkopuolustuksen historiaa, luontopolkuja ja saaristopalveluja.", en: "Coastal defence history, nature trails and island services.", es: "Historia de defensa costera, senderos naturales y servicios isleños.", de: "Geschichte der Küstenverteidigung, Naturwege und Inselangebote." }, image: "https://www.visitkimitoon.fi/wp-content/uploads/sites/2/2024/07/oro-flygbilder6-760x427.jpg", url: "/destinations/kemionsaari/kohde/oro" }
];

export function KimitoonGuide({ locale, category }: { locale: Locale; category?: Category }) {
  const t = localized(copy, locale) ?? copy.en;
  const detail = category ? categories.find((item) => item.id === category) : null;
  return (
    <div className="bg-white">
      {!category ? (
        <>
          <section className="relative isolate overflow-hidden bg-brand-950 text-white">
            <img src={photoLibrary.rosalaVikingCentre} alt={t.title} className="absolute inset-0 -z-20 h-full w-full object-cover opacity-65" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-950 via-brand-950/45 to-black/10" />
            <div className="container-narrow flex min-h-[65vh] items-end py-16 sm:min-h-[72vh] sm:py-24">
              <div className="max-w-4xl">
                <p className="text-xs font-bold uppercase tracking-[.22em] text-gold-300">{t.eyebrow}</p>
                <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] sm:text-7xl">{t.title}</h1>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-white/90 sm:text-xl">{t.intro}</p>
                <a href="https://www.visitkimitoon.fi/fi/" target="_blank" rel="noreferrer" className="mt-7 inline-flex rounded-full bg-white px-6 py-3 font-bold text-brand-950">{t.official} ↗</a>
              </div>
            </div>
          </section>
          <section className="container-narrow grid gap-8 py-14 sm:py-20 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-700">{t.eyebrow}</p><h2 className="mt-3 font-display text-3xl font-bold text-brand-950 sm:text-4xl">{t.storyTitle}</h2></div>
            <p className="text-lg leading-8 text-slate-700">{t.story}</p>
          </section>
        </>
      ) : (
        <section className="bg-brand-950 py-16 text-white sm:py-20">
          <div className="container-narrow"><p className="text-xs font-bold uppercase tracking-[.2em] text-gold-300">{t.title}</p><h1 className="mt-3 font-display text-4xl font-bold sm:text-6xl">{detail?.title[locale] ?? detail?.title.en ?? t.title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-white/80">{detail?.description[locale] ?? detail?.description.en ?? ""}</p><Link href={`/${locale}/kimitoon`} className="mt-6 inline-flex font-bold text-gold-300 underline">{locale === "fi" ? "Takaisin Kemiönsaaren oppaaseen" : locale === "es" ? "Volver a la guía de Kimitoön" : locale === "de" ? "Zurück zum Kimitoön-Reiseführer" : "Back to the Kimitoön guide"} →</Link></div>
        </section>
      )}
      {!category || category === "saaristo" ? (
        <section className="bg-brand-950 py-14 text-white sm:py-20">
          <div className="container-narrow">
            <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.22em] text-gold-300">{locale === "fi" ? "Rosala · Hiittinen · Bengtskär" : locale === "es" ? "Rosala · Hiittinen · Bengtskär" : locale === "de" ? "Rosala · Hiittinen · Bengtskär" : "Rosala · Hiittinen · Bengtskär"}</p>
                <h2 className="mt-3 font-display text-3xl font-bold sm:text-5xl">{locale === "fi" ? "Saariseikkailu alkaa Kasnäsistä" : locale === "es" ? "Tu aventura isleña comienza en Kasnäs" : locale === "de" ? "Ihr Inselabenteuer beginnt in Kasnäs" : "Your island adventure starts in Kasnäs"}</h2>
                <p className="mt-5 leading-7 text-white/80">{locale === "fi" ? "Aja Kasnäsiin ja jatka M/S Auroralla Rosalan saarelle. Maksuton autolautta kulkee ympäri vuoden; merimatka kestää noin 30 minuuttia. Långnäsin lauttarannasta on noin viisi kilometriä Rosalan Viikinkikeskukseen. Tarkista päivän aikataulu ennen lähtöä." : locale === "es" ? "Conduce hasta Kasnäs y continúa en el ferry M/S Aurora hasta la isla de Rosala. El ferry para coches es gratuito y funciona todo el año; la travesía dura unos 30 minutos. Desde el muelle de Långnäs hay unos cinco kilómetros hasta el Centro Vikingo de Rosala. Comprueba el horario antes de salir." : locale === "de" ? "Fahren Sie nach Kasnäs und weiter mit der M/S Aurora nach Rosala. Die Autofähre ist kostenlos und verkehrt ganzjährig; die Überfahrt dauert etwa 30 Minuten. Vom Anleger Långnäs sind es etwa fünf Kilometer zum Wikingerzentrum Rosala. Prüfen Sie den Fahrplan vor der Abfahrt." : "Drive to Kasnäs and continue by M/S Aurora to Rosala. The car ferry is free and operates year-round; the crossing takes around 30 minutes. From the Långnäs landing, it is about five kilometres to Rosala Viking Centre. Check the timetable before setting off."}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="https://rosala.fi/fi/bilfarjan-ms-aurora/" target="_blank" rel="noreferrer" className="inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold text-brand-950">{locale === "fi" ? "M/S Auroran aikataulu ja ohjeet" : locale === "es" ? "Horario e información del ferry" : locale === "de" ? "Fahrplan und Details der M/S Aurora" : "M/S Aurora timetable and details"} ↗</a>
                  <a href="https://rosala.net/fi/tidtabeller/" target="_blank" rel="noreferrer" className="inline-flex rounded-full border border-white/40 px-5 py-3 text-sm font-bold text-white">{locale === "fi" ? "Bussit ja muut yhteydet" : locale === "es" ? "Autobuses y otras conexiones" : locale === "de" ? "Busse und andere Verbindungen" : "Buses and other connections"} ↗</a>
                </div>
              </div>
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white/5">
                <img src="https://cdn.johku.com/rosala/largefiles/94.jpg" alt={locale === "fi" ? "Matkustajavene merellä Rosalan saaristossa" : locale === "es" ? "Barco de pasajeros en el archipiélago de Rosala" : locale === "de" ? "Passagierschiff in den Schären von Rosala" : "Passenger boat travelling through the Rosala archipelago"} loading="lazy" className="h-64 w-full object-cover sm:h-80" />
                <div className="p-5">
                  <h3 className="font-display text-xl font-bold">{locale === "fi" ? "Rosala ja Bengtskär samalla retkellä" : locale === "es" ? "Rosala y Bengtskär en una excursión" : locale === "de" ? "Rosala und Bengtskär in einer Fahrt" : "Rosala and Bengtskär in one trip"}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/75">{locale === "fi" ? "Kesäkaudella järjestetään Saariston Loistoreitti -päiväristeilyjä Viikinkikeskukseen ja Bengtskärin majakalle. Lähtöajat ja liikennöintikausi voivat muuttua vuosittain – varmista tiedot varauspalvelusta." : locale === "es" ? "En verano se organizan excursiones de día a Rosala Viking Centre y al faro de Bengtskär. Las fechas y salidas pueden cambiar cada año; confirma los detalles en la web de reservas." : locale === "de" ? "Im Sommer besuchen Tageskreuzfahrten das Wikingerzentrum Rosala und den Leuchtturm Bengtskär. Termine und Abfahrtszeiten können sich jährlich ändern, bestätigen Sie die Details beim Buchungsanbieter." : "In summer, day cruises visit Rosala Viking Centre and Bengtskär Lighthouse. Dates and departure times can change each year, so confirm details with the booking operator."}</p>
                  <a href="https://rosala.johku.com/" target="_blank" rel="noreferrer" className="mt-4 inline-flex font-bold text-gold-300 underline underline-offset-4">{locale === "fi" ? "Katso risteilyt ja varaa suoraan" : locale === "es" ? "Ver excursiones y reservar" : locale === "de" ? "Kreuzfahrten ansehen und direkt buchen" : "View cruises and book direct"} →</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
      <section className="container-narrow py-14 sm:py-20">
        {!category ? <div className="mb-8"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-700">{t.explore}</p><h2 className="mt-3 font-display text-3xl font-bold text-brand-950 sm:text-4xl">{t.categories}</h2></div> : null}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {!category ? categories.map((item) => (
            <article key={item.id} className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <Link href={`/${locale}/destinations/kemionsaari/${item.id}`} className="block">
                <div className="relative h-56 overflow-hidden bg-stone-100"><img src={item.image} alt={item.title[locale] ?? item.title.en} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div>
                <div className="p-5"><h3 className="font-display text-xl font-bold text-brand-950">{item.title[locale] ?? item.title.en}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{item.description[locale] ?? item.description.en}</p><span className="mt-4 inline-flex text-sm font-bold text-brand-800">{locale === "fi" ? "Tutustu" : locale === "es" ? "Descubrir" : locale === "de" ? "Entdecken" : "Explore"} →</span></div>
              </Link>
            </article>
          )) : category === "majoitus" || category === "ruoka" ? (
            <KimitoonKansakouluCategoryCard locale={locale} category={category} />
          ) : category === "tapahtumat" ? (
            <article className="rounded-3xl border border-stone-200 bg-stone-50 p-7 sm:col-span-2 lg:col-span-3">
              <h2 className="font-display text-2xl font-bold text-brand-950">{locale === "fi" ? "Ajankohtaiset tapahtumat" : locale === "es" ? "Eventos actuales" : locale === "de" ? "Kommende Veranstaltungen" : "Upcoming events"}</h2>
              <p className="mt-3 max-w-2xl leading-7 text-slate-700">{t.eventsText}</p>
              <a href="https://www.visitkimitoon.fi/fi/nae-ja-koe/tapahtumat/tapahtumakalenteri/" target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full bg-brand-950 px-5 py-3 font-bold text-white">{locale === "fi" ? "Avaa virallinen tapahtumakalenteri" : locale === "es" ? "Abrir calendario oficial" : locale === "de" ? "Offiziellen Veranstaltungskalender öffnen" : "Open official event calendar"} ↗</a>
            </article>
          ) : (
            (category === "saaristo"
              ? places.filter((place) => ["Taalintehdas", "Kasnäs", "Rosala", "Bengtskär", "Örön linnakesaari"].includes(place.title))
              : category === "luonto"
                ? places.filter((place) => ["Örön linnakesaari", "Söderlångvikin kartano"].includes(place.title))
                : category === "kulttuuri"
                  ? places.filter((place) => ["Taalintehdas", "Söderlångvikin kartano", "Sagalund"].includes(place.title))
                  : []
            ).map((place) => (
              <article key={place.title} className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                {place.url.startsWith("/") ? <Link href={`/${locale}${place.url}`} className="block"><div className="relative h-56 overflow-hidden bg-stone-100"><img src={place.image} alt={place.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div><div className="px-5 pt-5"><h3 className="font-display text-xl font-bold text-brand-950">{place.title}</h3></div></Link> : <a href={place.url} target="_blank" rel="noreferrer" className="block"><div className="relative h-56 overflow-hidden bg-stone-100"><img src={place.image} alt={place.title} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" /></div><div className="px-5 pt-5"><h3 className="font-display text-xl font-bold text-brand-950">{place.title}</h3></div></a>}<div className="px-5 pb-5"><p className="mt-2 text-sm leading-6 text-slate-600">{localized(place.sub, locale) ?? place.sub.en}</p>{place.url.startsWith("/") ? <Link href={`/${locale}${place.url}`} className="mt-4 inline-flex text-sm font-bold text-brand-800 underline">{locale === "fi" ? "Tutustu kohteeseen" : locale === "es" ? "Descubrir el destino" : locale === "de" ? "Reiseziel entdecken" : "Explore destination"} →</Link> : <a href={place.url} target="_blank" rel="noreferrer" className="mt-4 inline-flex text-sm font-bold text-brand-800 underline">{locale === "fi" ? "Tutustu kohteeseen" : locale === "es" ? "Descubrir el destino" : locale === "de" ? "Reiseziel entdecken" : "Explore destination"} ↗</a>}</div>
              </article>
            ))
          )}
        </div>
      </section>
      {category ? <KimitoonProviderCards locale={locale} category={category} /> : null}
      {!category ? <>
        <section className="bg-stone-50 py-14 sm:py-20"><div className="container-narrow"><h2 className="mb-7 font-display text-3xl font-bold text-brand-950">{t.places}</h2><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{places.map((place) => <article key={place.title} className="overflow-hidden rounded-2xl border border-stone-200 bg-white">{place.url.startsWith("/") ? <Link href={`/${locale}${place.url}`} className="block"><img src={place.image} alt={place.title} loading="lazy" className="h-48 w-full object-cover"/><div className="p-4"><h3 className="font-display text-xl font-bold text-brand-950">{place.title}</h3></div></Link> : <a href={place.url} target="_blank" rel="noreferrer" className="block"><img src={place.image} alt={place.title} loading="lazy" className="h-48 w-full object-cover"/><div className="p-4"><h3 className="font-display text-xl font-bold text-brand-950">{place.title}</h3></div></a>}<div className="px-4 pb-4"><p className="mt-2 text-sm leading-6 text-slate-600">{localized(place.sub, locale) ?? place.sub.en}</p>{place.url.startsWith("/") ? <Link href={`/${locale}${place.url}`} className="mt-3 inline-block text-sm font-bold text-brand-800 underline">{t.visit} →</Link> : <a href={place.url} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-bold text-brand-800 underline">{t.visit} ↗</a>}</div></article>)}</div></div></section>
        <section className="container-narrow grid gap-8 py-14 sm:py-20 lg:grid-cols-2"><div><h2 className="font-display text-3xl font-bold text-brand-950">{t.events}</h2><p className="mt-4 leading-7 text-slate-600">{t.eventsText}</p><a href="https://www.visitkimitoon.fi/fi/nae-ja-koe/tapahtumat/tapahtumakalenteri/" target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full border border-stone-300 px-5 py-3 font-bold text-brand-950">{t.visit} ↗</a></div><div><h2 className="font-display text-3xl font-bold text-brand-950">{t.plan}</h2><p className="mt-4 leading-7 text-slate-600">{t.planText}</p><a href="https://www.visitkimitoon.fi/fi/suunnittele/kemionsaareen/" target="_blank" rel="noreferrer" className="mt-5 inline-flex rounded-full border border-stone-300 px-5 py-3 font-bold text-brand-950">{t.visit} ↗</a></div></section>
      </> : null}
      <section className="container-narrow pb-12"><p className="text-xs leading-5 text-slate-500">{t.source}: <a className="underline" href="https://www.visitkimitoon.fi/fi/" target="_blank" rel="noreferrer">Visit Kemiönsaari</a> · <a className="underline" href="https://www.visitkimitoon.fi/fi/kohteet/" target="_blank" rel="noreferrer">{t.visit}</a></p></section>
    </div>
  );
}
