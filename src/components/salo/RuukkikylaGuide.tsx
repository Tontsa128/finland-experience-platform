import Link from "next/link";
import type { Locale } from "@/types";
import { localized } from "@/lib/utils";

type Village = "mathildedal" | "teijo";

type Photo = { src: string; alt: LocalizedContent<string>; credit: string; source: string };
type Place = { name: string; type: LocalizedContent<string>; description: LocalizedContent<string>; url: string; image?: Photo["src"]; imageCredit?: string; imageSource?: string };
type EventItem = { title: string; date: string; description: LocalizedContent<string>; url: string; image?: Photo["src"]; imageCredit?: string; imageSource?: string };

const mathildedalPhotos: Photo[] = [
  { src: "https://visitmathildedal.fi/sites/default/files/bannerikuvat/kahvi-ravintolat-banneri.jpg", alt: { fi: "Mathildedalin kahvilan valoisa sisätila", en: "Bright café interior in Mathildedal", es: "Interior luminoso de una cafetería en Mathildedal", de: "Helles Café-Interieur in Mathildedal" }, credit: "Visit Mathildedal", source: "https://visitmathildedal.fi/en/restaurants-and-cafes" },
  { src: "https://www.visitmathildedal.fi/sites/default/files/styles/wide/public/listauskuvat/kesakauppa.png?itok=5_Dxm8dm", alt: { fi: "Matildan kesäkaupan käsityö- ja sisustustuotteita", en: "Handmade and homeware products at Matilda Summer Shop", es: "Artesanía y decoración en la tienda de verano Matilda", de: "Handgefertigte und Wohnprodukte im Matilda Summer Shop" }, credit: "Visit Mathildedal", source: "https://www.visitmathildedal.fi/fi/ostokset/matildan-kesakauppa" },
  { src: "https://static.wixstatic.com/media/684b51_32aaf4dc53874640808e65b45874f1a3~mv2.png/v1/fill/w_900,h_760,al_c,q_85/Matildan%20Tammipuisto%2C%20Ravintola%20Terho.png", alt: { fi: "Ravintola Terhon vehreä terassi", en: "The leafy terrace at Restaurant Terho", es: "Terraza arbolada del restaurante Terho", de: "Die begrünte Terrasse des Restaurants Terho" }, credit: "Matildan Tammipuisto", source: "https://www.matildantammipuisto.fi/mathildedal" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Anttipoffi_workers%27_quarters_in_Mathildedal.jpg/1280px-Anttipoffi_workers%27_quarters_in_Mathildedal.jpg", alt: { fi: "Mathildedalin historialliset työväenasunnot", en: "Historic workers' houses in Mathildedal", es: "Antiguas viviendas obreras de Mathildedal", de: "Historische Arbeiterhäuser in Mathildedal" }, credit: "Kotivalo · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Anttipoffi_workers%27_quarters_in_Mathildedal.jpg" },
  { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Mathildedal_harbour_sunset.jpg/1280px-Mathildedal_harbour_sunset.jpg", alt: { fi: "Mathildedalin satama ilta-auringossa", en: "Mathildedal harbour in the evening light", es: "Puerto de Mathildedal con luz del atardecer", de: "Hafen von Mathildedal im Abendlicht" }, credit: "Kotivalo · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Mathildedal_harbour_sunset.jpg" },
  { src: "https://visitmathildedal.fi/sites/default/files/galleriakuvat/2026/valimo.jpg", alt: { fi: "Mathildedalin Ruukkitehtaiden Valimo", en: "The Foundry at Mathildedal Ironworks", es: "La antigua fundición de Mathildedal", de: "Die Gießerei der Mathildedal Ironworks" }, credit: "Visit Mathildedal", source: "https://visitmathildedal.fi/fi/valimo" },
  { src: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/Kyl%C3%A4panimo-laatikko-web.jpg", alt: { fi: "Mathildedalin Kyläpanimon paikallistuotteita", en: "Local products from Mathildedal Village Brewery", es: "Productos locales de la cervecería de Mathildedal", de: "Regionale Produkte der Mathildedal Village Brewery" }, credit: "Visit Salo", source: "https://kylapanimo.fi" },
];

const teijoPhotos: Photo[] = [
  { src: "https://www.erih.net/fileadmin/Mediendatenbank/Photos/2_I_WANT_TO_GO_THERE/Members/Finland/Teijo/Hochofen.jpg", alt: { fi: "Teijon Masuunin historiallinen rakennus ja kahvilaterassi", en: "Historic Teijo blast furnace building and café terrace", es: "Edificio histórico del alto horno de Teijo y terraza de la cafetería", de: "Historisches Hochofengebäude von Teijo und Café-Terrasse" }, credit: "European Route of Industrial Heritage (ERIH)", source: "https://www.erih.net/i-want-to-go-there/site/teijo-ironworks" },
  { src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Teijon_kirkko_ja_kartano_vanha.jpg?width=1280", alt: { fi: "Teijon kirkko ja kartano historiallisessa ruukkikylässä", en: "Teijo Church and Manor in the historic ironworks village", es: "Iglesia y mansión de Teijo en el pueblo siderúrgico histórico", de: "Kirche und Gut Teijo im historischen Hüttendorf" }, credit: "Motopark · Public domain", source: "https://commons.wikimedia.org/wiki/File:Teijon_kirkko_ja_kartano_vanha.jpg" },
  { src: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Punassuo2.jpg?width=1280", alt: { fi: "Teijon alueen luonto ja suomaisema", en: "Nature and wetland scenery in the Teijo area", es: "Naturaleza y paisaje de humedal en la zona de Teijo", de: "Natur und Feuchtgebietslandschaft in der Region Teijo" }, credit: "Vnnen · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Punassuo2.jpg" },
  { src: "https://cdn.johku.com/naturaviva/largefiles/676/webp/teijo-national-park-rental-shop.webp", alt: { fi: "Teijon kansallispuiston retkeilypalvelu", en: "Outdoor services in Teijo National Park", es: "Servicios de actividades al aire libre en el Parque Nacional de Teijo", de: "Outdoor-Angebote im Nationalpark Teijo" }, credit: "Natura Viva", source: "https://naturaviva.fi/en_US/forest-hut-matildanjarvi/teijo-rental-shop" },
];

const places: Record<Village, Place[]> = {
  mathildedal: [
    { name: "Matildan kesäkauppa", type: { fi: "Käsityö- ja sisustuspuoti", en: "Craft and homeware shop", es: "Tienda de artesanía y decoración", de: "Kunsthandwerk- und Wohnladen" }, description: { fi: "Sesonkiluonteinen puoti kokoaa paikallisten tekijöiden käsitöitä, tekstiilejä ja kodin tuotteita. Tarkista aukiolo ennen vierailua.", en: "A seasonal shop bringing together local crafts, textiles and homeware. Check opening times before visiting.", es: "Tienda de temporada con artesanía local, textiles y artículos para el hogar. Consulta el horario antes de ir.", de: "Ein Saisonladen mit lokalem Kunsthandwerk, Textilien und Wohnprodukten. Prüfen Sie Öffnungszeiten vor dem Besuch." }, url: "https://www.visitmathildedal.fi/fi/ostokset/matildan-kesakauppa", image: "https://www.visitmathildedal.fi/sites/default/files/styles/wide/public/listauskuvat/kesakauppa.png?itok=5_Dxm8dm", imageCredit: "Visit Mathildedal", imageSource: "https://www.visitmathildedal.fi/fi/ostokset/matildan-kesakauppa" },
    { name: "Matildankartano / Kyläleipuri", type: { fi: "Leipomo, myymälä ja ravintola", en: "Bakery, shop and restaurant", es: "Panadería, tienda y restaurante", de: "Bäckerei, Laden und Restaurant" }, description: { fi: "Vanhan ruukinkartanon yhteydessä toimiva leipomo- ja myymäläkokonaisuus. Tarkista tuotevalikoima ja aukiolo suoraan yritykseltä.", en: "A bakery and shop in a historic ironworks manor setting. Check current products and opening times with the business.", es: "Panadería y tienda en una antigua casa solariega de la ferrería. Consulta los productos y horarios directamente con el establecimiento.", de: "Bäckerei und Laden in einem historischen Hüttengut. Prüfen Sie aktuelle Produkte und Öffnungszeiten beim Betrieb." }, url: "https://www.matildankartano.fi/" },
  ],
  teijo: [
    { name: "Teijo Café & Bakery / Ravintola Teijon Arkki", type: { fi: "Kahvila, leipomomyymälä ja lounas", en: "Café, bakery shop and lunch", es: "Cafetería, panadería y almuerzo", de: "Café, Bäckereiladen und Mittagessen" }, description: { fi: "Teijon Arkin yhteydessä toimivasta pienestä leipomomyymälästä on saatavilla leipomotuotteita ja erikoiskahveja; Arkki on myös lounaspaikka. Varmista ajantasaiset palvelut.", en: "The small bakery shop associated with Teijon Arkki offers baked goods and speciality coffee; the venue also serves lunch. Confirm current services.", es: "La pequeña tienda-panadería junto a Teijon Arkki ofrece productos horneados y café especial; el local también sirve almuerzos. Confirma los servicios actuales.", de: "Der kleine Bäckereiladen bei Teijon Arkki bietet Backwaren und Spezialitätenkaffee; der Ort serviert auch Mittagessen. Bestätigen Sie aktuelle Angebote." }, url: "https://www.teijo.fi/palveluja/kahvilat-ja-ravintolat/" },
    { name: "Teijon kirkko ja kartanomiljöö", type: { fi: "Kulttuuri ja historia", en: "Culture and history", es: "Cultura e historia", de: "Kultur und Geschichte" }, description: { fi: "Kylän historiallisia maamerkkejä ovat kirkko ja Teijon kartanon ympäristö. Tarkista kirkon vierailuajat ja mahdolliset tapahtumat etukäteen.", en: "The church and Teijo Manor surroundings are historic landmarks. Check visitor access and any events in advance.", es: "La iglesia y el entorno de la mansión de Teijo son lugares históricos. Comprueba con antelación los horarios de visita y eventos.", de: "Kirche und Umgebung des Guts Teijo sind historische Wahrzeichen. Prüfen Sie Besucherzugang und Veranstaltungen im Voraus." }, url: "https://www.teijo.fi/tervetuloakyliin/teijo/", image: teijoPhotos[1].src, imageCredit: teijoPhotos[1].credit, imageSource: teijoPhotos[1].source },
  ],
};

const events: Record<Village, EventItem[]> = {
  mathildedal: [
    { title: "Mathildedalin Joulumarkkinat", date: "21.11. ja 28.11.2026", description: { fi: "Ruukkitehtaiden joulumarkkinoilla korostuvat paikalliset herkut, käsityöt ja historiallisen kylän joulutunnelma. Tarkista tapahtuman järjestäjän sivulta mahdolliset muutokset.", en: "Christmas markets at the ironworks feature local treats, crafts and the historic village atmosphere. Check the organiser's page for updates.", es: "Los mercados navideños reúnen productos locales, artesanía y el ambiente histórico del pueblo. Consulta posibles cambios en la página oficial.", de: "Weihnachtsmärkte an den Hüttenwerken bieten regionale Leckereien, Kunsthandwerk und die Atmosphäre des historischen Dorfs. Prüfen Sie die Seite des Veranstalters auf Änderungen." }, url: "https://mathildedal.fi/2026/04/27/mathildedalin-joulumarkkinat-21-11-28-11-2026/", image: "https://mathildedal.fi/wp-content/uploads/2026/04/38SV_VPL6961-pieni-scaled-e1777271867275.jpg", imageCredit: "Hotel Mathildedal", imageSource: "https://mathildedal.fi/2026/04/27/mathildedalin-joulumarkkinat-21-11-28-11-2026/" },
    { title: "Jouluun Hiljentyminen", date: "23.12.2026", description: { fi: "Perinteinen aatonaaton tapahtuma Mathildedalin Ruukkitehtailla.", en: "A long-running Christmas-eve-eve gathering at Mathildedal Ironworks.", es: "Encuentro tradicional de víspera de Nochebuena en la antigua ferrería de Mathildedal.", de: "Ein traditionsreiches Treffen am Vorabend des Heiligabends bei den Mathildedal Ironworks." }, url: "https://mathildedal.fi/tapahtumat/" },
    { title: "Tapahtumakalenteri", date: "Päivittyvä ohjelma", description: { fi: "Kylällä järjestetään vuoden mittaan markkinoita, kulttuuriohjelmaa, musiikkia ja sesonkitapahtumia. Tarkista aina päivämäärä järjestäjältä.", en: "Markets, cultural events, music and seasonal activities take place throughout the year. Always confirm dates with the organiser.", es: "Durante el año hay mercados, cultura, música y actividades de temporada. Confirma siempre las fechas con la organización.", de: "Märkte, Kulturveranstaltungen, Musik und Saisonaktivitäten finden das ganze Jahr über statt. Bestätigen Sie Termine immer beim Veranstalter." }, url: "https://visitmathildedal.fi/fi/tapahtumat" },
  ],
  teijo: [
    { title: "Teijon Ruukkikylien Marraskalenteri", date: "1.–30.11.2026", description: { fi: "Kyläyhteisöjen maksuttomia tapahtumia eri teemoista, kuten luonnosta, musiikista, historiasta, liikunnasta ja kädentaidoista. Osaan tarvitaan ennakkoilmoittautuminen.", en: "Free community events on nature, music, history, exercise and crafts. Some activities require advance registration.", es: "Eventos comunitarios gratuitos sobre naturaleza, música, historia, actividad física y artesanía. Algunas actividades requieren inscripción previa.", de: "Kostenlose Gemeindeveranstaltungen zu Natur, Musik, Geschichte, Bewegung und Kunsthandwerk. Einige Aktivitäten erfordern Voranmeldung." }, url: "https://www.teijo.fi/taky-marraskalenteri-2026/" },
    { title: "Teijon Masuunin joulumarkkinat", date: "28.–29.11.2026", description: { fi: "Teijon Masuunin joulumarkkinat ovat Visit Salon tapahtumatiedoissa ilmoitettu tuleva tapahtuma. Tarkista ohjelma ja aukiolo järjestäjältä.", en: "Teijo Masuuni's Christmas market is listed as an upcoming event in Salo's tourism calendar. Confirm the programme with the organiser.", es: "El mercado navideño de Teijo Masuuni figura como próximo evento en el calendario turístico de Salo. Confirma el programa con la organización.", de: "Der Weihnachtsmarkt von Teijo Masuuni ist als kommende Veranstaltung im Tourismuskalender von Salo aufgeführt. Bestätigen Sie das Programm beim Veranstalter." }, url: "https://www.teijonmasuuni.fi/tapahtumat/" },
    { title: "Kylän ajankohtaiset tapahtumat", date: "Päivittyvä ohjelma", description: { fi: "Kyläyhdistys julkaisee tapahtumia, markkinoita, luentoja ja yhteisöllistä ohjelmaa. Tarkista ajantasaiset tiedot ennen matkaa.", en: "The village association publishes events, markets, talks and community activities. Check the latest details before travelling.", es: "La asociación del pueblo publica eventos, mercados, charlas y actividades comunitarias. Consulta la información actual antes del viaje.", de: "Der Dorfverein veröffentlicht Veranstaltungen, Märkte, Vorträge und Gemeindeaktivitäten. Prüfen Sie die neuesten Details vor der Reise." }, url: "https://www.teijo.fi/" },
  ],
};

const copy = {
  fi: { title: "Tutustu ruukkikylään", intro: "Historiaa, paikallisia makuja, pieniä puoteja ja tapahtumia. Tarkista palveluiden aukiolo ja tapahtumien tiedot aina järjestäjiltä.", gallery: "Kylän kuvagalleria", places: "Kahvilat, ravintolat ja paikalliset palvelut", events: "Tapahtumat ja kylän ohjelma", source: "Kuva ja lähdetiedot", visit: "Avaa virallinen sivu", eventDate: "Ajankohta", otherVillage: "Tutustu myös Teijon ruukkikylään" },
  en: { title: "Explore the ironworks village", intro: "History, local flavours, independent shops and community events. Always confirm opening times and event details with the organisers.", gallery: "Village photo gallery", places: "Cafés, restaurants and local places", events: "Events and village programme", source: "Photo and source details", visit: "Visit official website", eventDate: "Date", otherVillage: "Explore Teijo Ironworks Village too" },
  es: { title: "Descubre el pueblo siderúrgico", intro: "Historia, sabores locales, pequeñas tiendas y eventos comunitarios. Confirma siempre los horarios y detalles con los organizadores.", gallery: "Galería fotográfica del pueblo", places: "Cafeterías, restaurantes y comercios locales", events: "Eventos y actividades", source: "Datos de la foto y fuente", visit: "Abrir web oficial", eventDate: "Fecha", otherVillage: "Descubre también el pueblo siderúrgico de Teijo" },
  de: { title: "Das Hüttendorf entdecken", intro: "Geschichte, regionale Aromen, unabhängige Läden und Gemeindeveranstaltungen. Bestätigen Sie Öffnungszeiten und Veranstaltungsdetails immer bei den Veranstaltern.", gallery: "Fotogalerie des Dorfs", places: "Cafés, Restaurants und lokale Orte", events: "Veranstaltungen und Dorfprogramm", source: "Foto- und Quellendetails", visit: "Offizielle Website besuchen", eventDate: "Datum", otherVillage: "Auch das Hüttendorf Teijo entdecken" },
} satisfies LocalizedContent<Record<string, string>>;

export function RuukkikylaGuide({ village, locale }: { village: Village; locale: Locale }) {
  const t = localized(copy, locale) ?? copy.en;
  const photos = village === "mathildedal" ? mathildedalPhotos : teijoPhotos;
  const villageName = village === "mathildedal" ? "Mathildedal" : "Teijo";
  return (
    <section className="bg-stone-50 py-14 sm:py-20">
      <div className="container-narrow">
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-700">{villageName} · {locale === "fi" ? "paikallinen opas" : locale === "es" ? "guía local" : locale === "de" ? "lokaler Reiseführer" : "local guide"}</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-brand-950 sm:text-5xl">{t.title}</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-700">{t.intro}</p>
        </div>

        <div className="mt-10">
          <h3 className="mb-5 font-display text-2xl font-bold text-brand-950">{t.gallery}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {photos.map((photo) => (
              <figure key={photo.src} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-xl">
                <a href={photo.source} target="_blank" rel="noreferrer" aria-label={t.source}>
                  <img src={photo.src} alt={photo.alt[locale] ?? photo.alt.en} loading="lazy" className="h-56 w-full object-cover transition-transform duration-300 hover:scale-[1.02]" />
                </a>
                <figcaption className="p-3 text-xs leading-5 text-slate-600">
                  <span className="block font-semibold text-slate-800">{photo.alt[locale] ?? photo.alt.en}</span>
                  <span>{photo.credit}</span>
                  <a className="ml-1 underline underline-offset-2" href={photo.source} target="_blank" rel="noreferrer">{t.source}</a>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-5 font-display text-2xl font-bold text-brand-950">{t.places}</h3>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {places[village].map((place) => (
              <article key={place.name} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-xl">
                {place.image ? <figure><img src={place.image} alt={place.name} loading="lazy" className="h-56 w-full object-cover transition duration-700 group-hover:scale-[1.03]" />{place.imageCredit && place.imageSource ? <figcaption className="px-5 pt-2 text-xs text-slate-500">{t.source}: {place.imageCredit} · <a href={place.imageSource} target="_blank" rel="noreferrer" className="underline underline-offset-2">{t.visit}</a></figcaption> : null}</figure> : null}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{place.type[locale] ?? place.type.en}</p>
                  <h4 className="mt-2 font-display text-xl font-bold text-brand-950">{place.name}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{place.description[locale] ?? place.description.en}</p>
                  <a href={place.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex pt-5 text-sm font-bold text-brand-800 underline underline-offset-4">{t.visit} ↗</a>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="mb-5 font-display text-2xl font-bold text-brand-950">{t.events}</h3>
          <div className="grid gap-5 lg:grid-cols-3">
            {events[village].map((event) => (
              <article key={event.title} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-stone-300 hover:shadow-xl">
                {event.image ? <figure><img src={event.image} alt={event.title} loading="lazy" className="h-56 w-full object-cover transition duration-700 group-hover:scale-[1.03]" />{event.imageCredit && event.imageSource ? <figcaption className="px-5 pt-2 text-xs text-slate-500">{t.source}: {event.imageCredit} · <a href={event.imageSource} target="_blank" rel="noreferrer" className="underline underline-offset-2">{t.visit}</a></figcaption> : null}</figure> : null}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-700">{t.eventDate}: {event.date}</p>
                  <h4 className="mt-2 font-display text-xl font-bold text-brand-950">{event.title}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{event.description[locale] ?? event.description.en}</p>
                  <a href={event.url} target="_blank" rel="noreferrer" className="mt-auto inline-flex pt-5 text-sm font-bold text-brand-800 underline underline-offset-4">{t.visit} ↗</a>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-12 border-t border-stone-200 pt-8">
          <Link href={village === "mathildedal" ? "/" + locale + "/destinations/teijon-ruukkikyla" : "/" + locale + "/destinations/salo-mathildedal"} className="inline-flex rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-bold text-brand-950 transition hover:bg-stone-100">
            {village === "mathildedal" ? t.otherVillage : (locale === "fi" ? "Tutustu myös Mathildedalin ruukkikylään" : locale === "es" ? "Descubre también Mathildedal" : locale === "de" ? "Auch das Hüttendorf Mathildedal entdecken" : "Explore Mathildedal Ironworks Village too")} →
          </Link>
        </div>
      </div>
    </section>
  );
}
