import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FeaturedSaunas } from "@/components/sauna/FeaturedSaunas";
import { LegacySaunaContent } from "@/components/sauna/LegacySaunaContent";
import { SaunaCarousel } from "@/components/sauna/SaunaCarousel";
import { photoLibrary } from "@/lib/photo-library";
import { buildLocalizedMetadata } from "@/lib/seo";
import type { Locale } from "@/types";
import { locales } from "@/lib/utils";

type Localized = LocalizedContent<string>;
type Slide = { image: string; title: Localized; text: Localized; credit: string; source: string };

const copy: LocalizedContent<{
  title: string; description: string; eyebrow: string; heading: string; intro: string;
  listTitle: string; listIntro: string; note: string; explore: string;
}> = {
  fi: {
    title: "Saunat Salossa – yleiset saunat ja vuokrasaunat | Finland Experience",
    description: "Löydä Salon ja lähialueen yleiset saunat, saunalliset uimapaikat ja vuokrattavat saunaelämykset. Tarkista tiedot ja varaa suoraan palveluntarjoajalta.",
    eyebrow: "SAUNAT · SALO JA LÄHIALUE",
    heading: "Löylyjä järven rannalla, merellisessä saaristossa ja vanhoissa saunaperinteissä",
    intro: "Tutustu Salon seudun yleisiin saunavuoroihin, yksityisesti varattaviin saunoihin ja saunallisiin uimapaikkoihin. Valitse oma elämyksesi ja jatka suoraan saunan järjestäjän sivuille.",
    listTitle: "Löydä sauna ja tarkista varaustapa",
    listIntro: "Erotamme yleiset saunavuorot, yksityisvuokrauksen ja saunalliset uimapaikat toisistaan. Aukioloajat, hinnat ja käyttötilanne voivat muuttua, joten tarkista ajantasaiset tiedot aina järjestäjältä.",
    note: "Finland Experience esittelee kohteet ja ohjaa suoraan palveluntarjoajalle. Varaus, maksu ja sopimus tehdään palveluntarjoajan kanssa.",
    explore: "Tutustu kaikkiin elämyksiin",
  },
  en: {
    title: "Saunas in Salo – Public Saunas and Rentals | Finland Experience",
    description: "Discover public saunas, sauna beaches and rentable sauna experiences in Salo, Finland. Check current details and book directly with each provider.",
    eyebrow: "SAUNAS · SALO & SURROUNDINGS",
    heading: "Steam by the lake, beside the sea and in Finland’s living sauna traditions",
    intro: "Explore public sauna sessions, private sauna rentals and swimming spots with saunas around Salo. Choose your experience and continue directly to the organiser’s website.",
    listTitle: "Find a sauna and check how to visit",
    listIntro: "Public sessions, private rentals and swimming beaches with saunas are listed separately. Hours, prices and access may change, so confirm current information with the organiser.",
    note: "Finland Experience showcases destinations and directs visitors to providers. Booking, payment and contracts are handled directly by the provider.",
    explore: "Explore all experiences",
  },
  es: {
    title: "Saunas en Salo – públicas y de alquiler | Finland Experience",
    description: "Descubre saunas públicas, playas con sauna y experiencias de sauna de alquiler en Salo, Finlandia. Consulta los datos actuales y reserva directamente con cada proveedor.",
    eyebrow: "SAUNAS · SALO Y ALREDEDORES",
    heading: "Vapor junto al lago, junto al mar y entre las tradiciones finlandesas",
    intro: "Explora turnos públicos, saunas privadas de alquiler y zonas de baño con sauna en la región de Salo. Elige tu experiencia y continúa directamente en la web del organizador.",
    listTitle: "Encuentra una sauna y consulta cómo acceder",
    listIntro: "Separamos los turnos públicos, los alquileres privados y las zonas de baño con sauna. Los horarios, precios y condiciones pueden cambiar; confirma siempre los datos con el organizador.",
    note: "Finland Experience presenta destinos y dirige a los visitantes a los proveedores. La reserva, el pago y el contrato se gestionan directamente con el proveedor.",
    explore: "Descubrir todas las experiencias",
  },
  de: { title: "Saunen in Salo – öffentliche Saunen und Miet-Saunen | Finland Experience", description: "Entdecken Sie öffentliche Saunen, Saunastrände und mietbare Saunaerlebnisse in Salo, Finnland. Prüfen Sie aktuelle Details und buchen Sie direkt beim Anbieter.", eyebrow: "SAUNEN · SALO & UMGEBUNG", heading: "Dampf am See, am Meer und in Finnlands lebendigen Saunatraditionen", intro: "Entdecken Sie öffentliche Saunazeiten, private Saunamieten und Badestellen mit Sauna rund um Salo. Wählen Sie Ihr Erlebnis und gehen Sie direkt weiter zur Website des Veranstalters.", listTitle: "Sauna finden und Besuchsart prüfen", listIntro: "Öffentliche Zeiten, private Mieten und Badestrände mit Sauna sind getrennt aufgeführt. Zeiten, Preise und Zugang können sich ändern, bestätigen Sie aktuelle Informationen beim Veranstalter.", note: "Finland Experience stellt Ziele vor und führt Besucher zu Anbietern. Buchung, Zahlung und Verträge erfolgen direkt beim Anbieter.", explore: "Alle Erlebnisse entdecken" },
};

function normalizeLocale(value: string): Locale {
  return locales.includes(value as Locale) ? value as Locale : "en";
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const c = copy[locale] ?? copy.en;
  return buildLocalizedMetadata({ locale, title: c.title, description: c.description, path: "sauna", image: photoLibrary.naturaVivaTeijo });
}

const heroSlides: Slide[] = [
  {
    image: "https://cdn.johku.com/naturaviva/files/761/w374-h237-s/image.matildanj%C3%A4rven%20sauna.jpg",
    title: { fi: "Matildanjärven rantasauna", en: "Matildanjärvi lakeside sauna", es: "Sauna junto al lago Matildanjärvi", de: "Sauna am See Matildanjärvi" },
    text: { fi: "Varaa oma saunavuoro kansallispuiston järvimaisemassa.", en: "Book a private sauna session beside a lake in the national park.", es: "Reserva una sesión privada junto al lago del parque nacional.", de: "Buchen Sie eine private Saunazeit an einem See im Nationalpark." },
    credit: "Natura Viva",
    source: "https://tervarumpu.fi/fi_FI/naturaviva-sauna-teijon-kansallispuisto",
  },
  {
    image: "https://cdn-datahub.visitfinland.com/images/e6b2c520-c1cf-11ed-8fb6-cd05a147400e.jpeg?s=1280",
    title: { fi: "Mathildan Marinan sauna & lounge", en: "Mathildan Marina sauna & lounge", es: "Sauna y lounge de Mathildan Marina", de: "Sauna & Lounge der Mathildan Marina" },
    text: { fi: "Yksityinen saunahetki satamassa – kaksi saunaa, meriterassi ja varattava ulkoporeallas.", en: "A private sauna session by the harbour, with two saunas, a sea-view terrace and a bookable hot tub.", es: "Una sesión privada junto al puerto, con dos saunas, terraza con vistas al mar y jacuzzi reservable.", de: "Eine private Saunazeit am Hafen, mit zwei Saunen, Terrasse mit Meerblick und buchbarem Badezuber." },
    credit: "Mathildan Marina / Visit Finland DataHub",
    source: "https://mathildanmarina.fi/saunat/",
  },
  {
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2026/03/Niksaari-2-1024x768.jpg",
    title: { fi: "Niksaaren merellinen sauna", en: "Niksaari sauna by the sea", es: "Sauna marítima de Niksaari", de: "Sauna Niksaari am Meer" },
    text: { fi: "Saaristomaisema, yleisiä kesävuoroja ja erikseen varattava yksityiskäyttö.", en: "Archipelago scenery, public summer sessions and separate private bookings.", es: "Paisaje de archipiélago, turnos públicos de verano y reservas privadas.", de: "Schärenlandschaft, öffentliche Sommerzeiten und separate private Buchungen." },
    credit: "Visit Salo / Salon kaupunki",
    source: "https://kohteet.visitsalo.fi/niksaaren-sauna/",
  },
];

const galleries: { id: string; title: Localized; intro: Localized; items: Slide[] }[] = [
  {
    id: "sauna-history",
    title: { fi: "Saunan pitkä historia", en: "The long history of sauna", es: "La larga historia de la sauna", de: "Die lange Geschichte der Sauna" },
    intro: { fi: "Savupirtistä nykypäivän löylyihin – sauna on ollut suomalaisille peseytymisen, levon ja yhdessäolon paikka sukupolvien ajan.", en: "From smoke saunas to modern bathing, sauna has long been a place for washing, rest and togetherness in Finland.", es: "Desde las saunas de humo hasta las modernas, la sauna ha sido durante generaciones un lugar de higiene, descanso y convivencia.", de: "Von Rauchsaunen bis zum modernen Baden war Sauna in Finnland lange ein Ort für Waschen, Ruhe und Zusammensein." },
    items: [
      { image: photoLibrary.saunaTraditionalSmoke, title: { fi: "Savusaunan hämärä", en: "The glow of a smoke sauna", es: "La penumbra de la sauna de humo", de: "Das Glühen einer Rauchsauna" }, text: { fi: "Pehmeä, pitkäkestoinen lämpö ja puun tumma patina luovat ajattoman tunnelman.", en: "Gentle lasting heat and darkened timber create a timeless atmosphere.", es: "El calor suave y la madera oscurecida crean una atmósfera atemporal.", de: "Sanfte, anhaltende Wärme und dunkles Holz schaffen eine zeitlose Atmosphäre." }, credit: "JP Korpi-Vartiainen · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Traditional_Finnish_smoke_sauna.jpg" },
      { image: photoLibrary.saunaRajaportti, title: { fi: "Elävä saunaperinne", en: "A living sauna tradition", es: "Una tradición viva", de: "Eine lebendige Saunatradition" }, text: { fi: "Sauna ei ole vain rakennus, vaan tapa pysähtyä ja olla yhdessä.", en: "A sauna is more than a building: it is a way to slow down and be together.", es: "La sauna es más que un edificio: es una forma de parar y compartir.", de: "Eine Sauna ist mehr als ein Gebäude: Sie ist eine Art, langsamer zu werden und zusammen zu sein." }, credit: "Visa580 · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Rajaportti_sauna1.jpg" },
    ],
  },
  {
    id: "sauna-spa",
    title: { fi: "Saunasta spa-hetkeen", en: "From sauna to spa", es: "De la sauna al spa", de: "Von der Sauna zum Spa" },
    intro: { fi: "Yhdistä lempeät löylyt, vilvoittelu, lämmin vesi ja rauhallinen hetki. Salon seudulla esimerkiksi Mathildan Marinan saunatilat ja ulkoporeallas tarjoavat varattavan merellisen saunaelämyksen.", en: "Pair gentle steam with cooling off, warm water and time to unwind. Mathildan Marina, for example, offers bookable sauna facilities and an outdoor hot tub by the harbour.", es: "Combina el vapor suave con agua caliente y un momento de calma. Mathildan Marina ofrece sauna reservable y bañera de hidromasaje exterior junto al puerto.", de: "Verbinden Sie sanften Dampf mit Abkühlung, warmem Wasser und Zeit zum Entspannen. Mathildan Marina zum Beispiel bietet buchbare Saunaeinrichtungen und einen Badezuber im Freien am Hafen." },
    items: [
      { image: photoLibrary.herrankukkaroSauna, title: { fi: "Lämpöä ja lepoa", en: "Warmth and rest", es: "Calor y descanso", de: "Wärme und Ruhe" }, text: { fi: "Varaa oma hetki ja anna kiireen jäädä ulkopuolelle.", en: "Book a moment for yourself and leave the rush behind.", es: "Reserva un momento para ti y deja atrás las prisas.", de: "Buchen Sie einen Moment für sich und lassen Sie die Eile hinter sich." }, credit: "Herrankukkaro", source: "https://www.herrankukkaro.fi/kokous/saunat-ja-kylvyt" },
      { image: photoLibrary.naturaVivaTeijo, title: { fi: "Luonnon rauha", en: "Calm in nature", es: "Calma en la naturaleza", de: "Ruhe in der Natur" }, text: { fi: "Järvimaisema ja ulkoilma täydentävät saunakokemusta.", en: "Lake views and fresh air complete the sauna experience.", es: "El paisaje del lago y el aire fresco completan la experiencia.", de: "Seeblick und frische Luft vervollständigen das Saunaerlebnis." }, credit: "Natura Viva", source: "https://naturaviva.fi/en_US/forest-hut-matildanjarvi/teijo-rental-shop" },
    ],
  },
  {
    id: "savusauna",
    title: { fi: "Savusauna – puun ja savun taikaa", en: "Smoke sauna – the magic of wood and smoke", es: "Sauna de humo: magia de madera y humo", de: "Rauchsauna – die Magie von Holz und Rauch" },
    intro: { fi: "Savusaunan valmistelu vaatii aikaa ja osaamista. Palkintona on syvä, pehmeä löyly ja puun tuoksu, joka kuuluu perinteiseen suomalaiseen saunakokemukseen.", en: "Preparing a smoke sauna takes time and skill. The reward is deep, gentle steam and the scent of wood, a hallmark of Finnish sauna culture.", es: "Preparar una sauna de humo requiere tiempo y experiencia. La recompensa es un vapor profundo y suave y el aroma de la madera.", de: "Eine Rauchsauna vorzubereiten erfordert Zeit und Können. Die Belohnung ist tiefer, sanfter Dampf und der Duft von Holz, ein Kennzeichen finnischer Saunakultur." },
    items: [
      { image: photoLibrary.saunaTraditionalSmoke, title: { fi: "Pehmeät savulöylyt", en: "Gentle smoke-sauna steam", es: "Vapor suave de la sauna de humo", de: "Sanfter Rauchsauna-Dampf" }, text: { fi: "Hämärä, lämmin puupinta ja kiireetön rytmi tekevät kokemuksesta erityisen.", en: "Dim light, warm timber and an unhurried rhythm make the experience special.", es: "La luz tenue, la madera cálida y el ritmo pausado hacen especial la experiencia.", de: "Gedämpftes Licht, warmes Holz und ein unaufgeregter Rhythmus machen das Erlebnis besonders." }, credit: "JP Korpi-Vartiainen · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Traditional_Finnish_smoke_sauna.jpg" },
      { image: photoLibrary.storfinnhova, title: { fi: "Erilaisia savusaunoja", en: "Distinctive smoke saunas", es: "Saunas de humo singulares", de: "Besondere Rauchsaunen" }, text: { fi: "Tutustu savusaunojen erilaisiin rakennustapoihin ja perinteisiin.", en: "Discover different smoke-sauna structures and traditions.", es: "Descubre diferentes construcciones y tradiciones de saunas de humo.", de: "Entdecken Sie verschiedene Rauchsauna-Bauweisen und Traditionen." }, credit: "Storfinnhova Gård", source: "https://www.storfinnhova.com/savusauna/" },
    ],
  },
  {
    id: "vasta",
    title: { fi: "Vasta, vihta ja koivun tuoksu", en: "Birch vihta and the scent of summer", es: "Abedul, vihta y aroma de verano", de: "Birken-Vihta und der Duft des Sommers" },
    intro: { fi: "Tuore koivuvihta kuuluu monen kesäsaunaan. Kevyt taputtelu ja koivun raikas tuoksu tuovat löylyihin oman, vuodenaikaan sidotun rituaalinsa.", en: "A fresh birch whisk is part of many Finnish summer saunas. Gentle whisking and the fresh scent of birch add a seasonal ritual to the steam.", es: "La rama de abedul fresca forma parte de muchas saunas de verano. Su aroma y el suave golpeteo añaden un ritual estacional.", de: "Ein frischer Birkenquast gehört zu vielen finnischen Sommersaunen. Sanftes Schlagen und der frische Birkenduft bringen ein saisonales Ritual in den Dampf." },
    items: [
      { image: photoLibrary.saunaVasta, title: { fi: "Koivuvihta", en: "Birch whisk", es: "Ramillete de abedul", de: "Birkenquast" }, text: { fi: "Kesän tuoksu ja perinteinen saunarituaali.", en: "The scent of summer and a traditional sauna ritual.", es: "El aroma del verano y un ritual tradicional.", de: "Der Duft des Sommers und ein traditionelles Saunaritual." }, credit: "Michael Niederdorfer · CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Finnish_Vasta_(Vihta).jpg" },
      { image: photoLibrary.saunaWhisking, title: { fi: "Vihtomisen perinne", en: "The tradition of whisking", es: "La tradición de la vihta", de: "Die Tradition des Schlagens mit Vihta" }, text: { fi: "Vihta ja vasta ovat saman koivunoksista sidotun saunavihdan alueellisia nimiä.", en: "Vihta and vasta are regional names for a whisk made from birch branches.", es: "Vihta y vasta son nombres regionales de un manojo de ramas de abedul.", de: "Vihta und Vasta sind regionale Namen für einen Quast aus Birkenzweigen." }, credit: "Ville Kurki · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Traditional_Finnish_sauna_whisking_and_l%C3%B6yly.jpg" },
    ],
  },
  {
    id: "kiuasnakki",
    title: { fi: "Kiuasnakki – saunan herkullinen klassikko", en: "Kiuasnakki – a Finnish sauna classic", es: "Kiuasnakki: un clásico finlandés", de: "Kiuasnakki – ein finnischer Saunaklassiker" },
    intro: { fi: "Saunan jälkeen maistuu usein makkara ja sinappi ulkoilmassa. Kiuasmakkara on osa suomalaista mökki- ja saunaperinnettä – valmistuksessa on kuitenkin noudatettava kiuasvalmistajan ohjeita, eikä ruokaa tai rasvaa pidä asettaa suoraan kiukaalle.", en: "After sauna, sausage and mustard outdoors are a Finnish favourite. Sauna sausage is part of cottage culture, but always follow the stove manufacturer's guidance and never place food or fat directly on the heater.", es: "Después de la sauna, una salchicha con mostaza al aire libre es un clásico finlandés. Sigue siempre las instrucciones del fabricante y no pongas comida ni grasa directamente sobre el calentador.", de: "Nach der Sauna sind Wurst und Senf im Freien ein finnischer Favorit. Saunawurst gehört zur Ferienhauskultur, befolgen Sie aber immer die Hinweise des Ofenherstellers und legen Sie nie Essen oder Fett direkt auf den Ofen." },
    items: [
      { image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Sausage,_beer_and_cake_at_Uusi_Sauna.jpg", title: { fi: "Saunamakkara", en: "Sauna sausage", es: "Salchicha de sauna", de: "Saunawurst" }, text: { fi: "Yksinkertainen herkku kruunaa mökki-illan – turvallisesti valmistettuna.", en: "A simple treat to finish a cottage evening – prepared safely.", es: "Un sencillo capricho para terminar la tarde – preparado de forma segura.", de: "Ein einfacher Genuss zum Abschluss eines Ferienhausabends – sicher zubereitet." }, credit: "JIP · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Sausage,_beer_and_cake_at_Uusi_Sauna.jpg" },
      { image: "https://finnmarksauna.com/cdn/shop/products/finnish-soapstone-sauna-sausagehot-dog-cooker-makkaraputki-soapstone-sauna-sausage-cooker-hukka-design-oy-soapstone-sauna-sausage-cooker-finnmark-sauna-911176.png?v=1698765598&width=1946", title: { fi: "Makkaraputki", en: "Soapstone sausage cooker", es: "Cocedor de salchichas de esteatita", de: "Speckstein-Wurstkocher" }, text: { fi: "Erillinen saunamakkaran valmistusväline on yksi tapa pitää ruoka erillään kiukaan kivistä.", en: "A dedicated sausage cooker is one way to keep food separate from the heater stones.", es: "Un utensilio específico permite mantener la comida separada de las piedras del calentador.", de: "Ein spezieller Wurstkocher ist eine Möglichkeit, Essen von den Ofensteinen getrennt zu halten." }, credit: "Finnmark Sauna", source: "https://finnmarksauna.com/products/finnish-soapstone-sauna-sausage-hot-dog-cooker-makkaraputki" },
    ],
  },
  {
    id: "saunatherapy",
    title: { fi: "Saunaterapia ja aistien rauhoittaminen", en: "Sauna rituals for wellbeing", es: "Rituales de sauna para el bienestar", de: "Saunarituale fürs Wohlbefinden" },
    intro: { fi: "Lämpö, hiljaisuus, luonnon tuoksut ja kiireetön hengähdys voivat tehdä saunasta palauttavan hyvinvointihetken. Kuuntele omaa oloasi ja pidä taukoja.", en: "Warmth, quiet, natural scents and an unhurried pause can turn sauna into a restorative wellbeing ritual. Listen to your body and take breaks.", es: "El calor, el silencio, los aromas naturales y una pausa sin prisas pueden convertir la sauna en un ritual reparador. Escucha a tu cuerpo y descansa.", de: "Wärme, Stille, natürliche Düfte und eine unaufgeregte Pause können Sauna in ein erholsames Wohlfühlritual verwandeln. Hören Sie auf Ihren Körper und machen Sie Pausen." },
    items: [
      { image: photoLibrary.saunaWhisking, title: { fi: "Lempeä saunarituaali", en: "A gentle sauna ritual", es: "Un ritual suave", de: "Ein sanftes Saunaritual" }, text: { fi: "Pysähdy, hengitä rauhassa ja nauti lämmöstä omaan tahtiisi.", en: "Pause, breathe calmly and enjoy the warmth at your own pace.", es: "Haz una pausa, respira con calma y disfruta del calor a tu ritmo.", de: "Halten Sie inne, atmen Sie ruhig und genießen Sie die Wärme in Ihrem eigenen Tempo." }, credit: "Ville Kurki · CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Traditional_Finnish_sauna_whisking_and_l%C3%B6yly.jpg" },
      { image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Traditional_Finnish_sauna_healing.jpg", title: { fi: "Luonnon tuoksut", en: "Natural aromas", es: "Aromas naturales", de: "Natürliche Düfte" }, text: { fi: "Koivun, tervan ja eukalyptuksen tuoksut tuovat saunaan oman tunnelmansa. Käytä vain saunaan tarkoitettuja tuotteita ohjeiden mukaan.", en: "Birch, tar and eucalyptus scents create atmosphere. Use only sauna-approved products as directed.", es: "Los aromas de abedul, alquitrán y eucalipto crean ambiente. Usa solo productos aptos para sauna siguiendo las instrucciones.", de: "Birken-, Teer- und Eukalyptusduft schaffen Atmosphäre. Verwenden Sie nur für Sauna zugelassene Produkte nach Anweisung." }, credit: "Kaisu Mokkila · Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Traditional_Finnish_sauna_healing.jpg" },
    ],
  },
];

export default async function SaunaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = normalizeLocale(rawLocale);
  const c = copy[locale] ?? copy.en;

  return (
    <div className="bg-white text-brand-950">
      <section className="relative isolate min-h-[48svh] sm:min-h-[56svh] overflow-hidden bg-brand-950 text-white">
        <Image src="https://cdn.johku.com/naturaviva/files/589/w374-h237-s/image.Matildanj%C3%A4rvensauna-2.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/95 via-brand-950/45 to-brand-950/10" />
        <div className="container-narrow relative flex min-h-[48svh] min-w-0 items-end py-7 sm:min-h-[56svh] sm:py-12 lg:py-16">
          <div className="min-w-0 max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[.24em] text-gold-300">{c.eyebrow}</p>
            <h1 className="mt-3 max-w-[18ch] break-words font-display text-3xl font-bold leading-[1.1] tracking-tight [overflow-wrap:anywhere] sm:text-4xl md:text-5xl lg:text-6xl">{c.heading}</h1>
            <p className="mt-4 max-w-3xl break-words text-sm leading-6 text-white/90 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg lg:leading-8">{c.intro}</p>
            <Link href="#sauna-rentals" className="mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-full bg-gold-300 px-4 py-3 text-left text-xs font-bold text-brand-950 hover:bg-gold-200 sm:mt-6 sm:px-5 sm:py-3.5 sm:text-sm">
              {c.listTitle}<ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="container-narrow py-5 sm:py-8 lg:py-12" aria-label="Sauna experience carousel">
        <SaunaCarousel items={heroSlides} locale={locale} imageLabel={locale === "fi" ? "Kuva" : locale === "es" ? "Imagen" : locale === "de" ? "Bild" : "Image"} />
      </section>

      <section id="sauna-rentals" className="scroll-mt-20 py-7 sm:py-12 lg:py-16">
        <FeaturedSaunas locale={locale} />
      </section>

      {galleries.map((gallery) => (
        <section key={gallery.id} id={gallery.id} className="border-t border-brand-100 py-8 sm:py-12 lg:py-16">
          <div className="container-narrow grid gap-5 lg:grid-cols-[.75fr_1.25fr] lg:items-start">
            <div className="lg:sticky lg:top-24">
              <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{gallery.title[locale] ?? gallery.title.en}</h2>
              <p className="mt-4 leading-7 text-slate-600">{gallery.intro[locale] ?? gallery.intro.en}</p>
            </div>
            <div className="min-w-0">
              <SaunaCarousel items={gallery.items} locale={locale} imageLabel={locale === "fi" ? "Kuvan lähde" : locale === "es" ? "Fuente de imagen" : locale === "de" ? "Bildquelle" : "Image source"} />
            </div>
          </div>
        </section>
      ))}

      <section className="bg-brand-50 py-12 sm:py-16">
        <div className="container-narrow flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-3xl leading-7 text-slate-700">{c.note}</p>
          <Link href={`/${locale}/experiences`} className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-900 px-5 py-3.5 text-sm font-bold text-white hover:bg-brand-800">
            {c.explore}<ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section id="sauna-heritage" className="border-t-4 border-gold-300 bg-white pt-12 sm:pt-16" aria-labelledby="sauna-heritage-heading">
        <div className="container-narrow mb-8">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-600">{locale === "fi" ? "SAUNAN PERINNE JA HYVINVOINTI" : locale === "es" ? "TRADICIÓN Y BIENESTAR DE LA SAUNA" : locale === "de" ? "SAUNAERBE & WOHLBEFINDEN" : "SAUNA HERITAGE & WELLBEING"}</p>
          <h2 id="sauna-heritage-heading" className="mt-3 font-display text-3xl font-bold sm:text-4xl">{locale === "fi" ? "Tutustu myös saunan historiaan ja elämyksiin" : locale === "es" ? "Descubre también la historia y las experiencias de la sauna" : locale === "de" ? "Auch Saunageschichte und -erlebnisse entdecken" : "Explore sauna history and experiences"}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-600">{locale === "fi" ? "Uuden saunahaun jälkeen säilyvät myös aiemman saunasivun tarinat, suomalainen saunaperinne, hyvinvointi ja lähteet." : locale === "es" ? "Después del directorio de saunas, conservamos también las historias, la tradición finlandesa, el bienestar y las fuentes de la página anterior." : locale === "de" ? "Nach dem neuen Saunaverzeichnis bleiben die Geschichten, finnisches Saunaerbe, Wohlbefinden-Inhalte und Quellen der früheren Seite unten verfügbar." : "After the new sauna directory, the previous page's stories, Finnish sauna heritage, wellbeing content and sources remain available below."}</p>
        </div>
        <LegacySaunaContent locale={locale} />
      </section>
    </div>
  );
}
