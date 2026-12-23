import type { LocalizedList } from "@/lib/portal-content";

// Extra subpage content for every homepage card: practical tips plus how
// verified events are matched to the page. Destination picks come from the
// real catalogue search (entry.searchQuery), never from invented listings.
export type PortalSubpageExtra = {
  tips: LocalizedList;
  /** Calendar months (1-12) whose events belong on this page (seasons). */
  eventMonths?: number[];
  /** Event categories that belong on this page (themes). */
  eventCategories?: string[];
};

const tips = (fi: string[], en: string[], es: string[], de: string[]): LocalizedList => ({ fi, en, es, de });

export const portalSubpages: Record<string, PortalSubpageExtra> = {
  couples: {
    eventCategories: ["culture", "food"],
    tips: tips(
      ["Varaa sauna ja majoitus yhdessä suoraan palveluntarjoajalta, niin ilta on rauhallinen.", "Saaristossa liikutaan lautoilla – tarkista aikataulut ennen lähtöä."],
      ["Book sauna and stay together directly with the provider for a calm evening.", "In the archipelago you travel by ferry – check timetables before you go."],
      ["Reserva sauna y alojamiento juntos directamente con el proveedor para una tarde tranquila.", "En el archipiélago se viaja en ferri: comprueba los horarios antes de salir."],
      ["Sauna und Unterkunft zusammen direkt beim Anbieter buchen – für einen ruhigen Abend.", "In den Schären reist man mit Fähren – Fahrpläne vorher prüfen."],
    ),
  },
  families: {
    eventCategories: ["culture", "sport", "christmas"],
    tips: tips(
      ["Tarkista liput, ikärajat ja aukiolo aina järjestäjän sivulta.", "Lyhyet etäisyydet Turun, Naantalin ja Salon välillä helpottavat päiväretkiä."],
      ["Always check tickets, age limits and opening times on the organiser's page.", "Short distances between Turku, Naantali and Salo make day trips easy."],
      ["Comprueba siempre entradas, edades y horarios en la página del organizador.", "Las distancias cortas entre Turku, Naantali y Salo facilitan las excursiones."],
      ["Tickets, Altersgrenzen und Öffnungszeiten immer auf der Seite des Veranstalters prüfen.", "Kurze Wege zwischen Turku, Naantali und Salo erleichtern Tagesausflüge."],
    ),
  },
  countryside: {
    eventCategories: ["culture", "food"],
    tips: tips(
      ["Tilapuodit ja kyläkahvilat ovat usein kausiluonteisia – tarkista aukiolo etukäteen.", "Osta paikalliset tuotteet suoraan tekijältä, se tukee kylää."],
      ["Farm shops and village cafés are often seasonal – check opening times in advance.", "Buy local products straight from the maker; it supports the village."],
      ["Las tiendas de granja y cafés del pueblo suelen ser de temporada: comprueba horarios.", "Compra productos locales directamente al productor; apoya al pueblo."],
      ["Hofläden und Dorfcafés sind oft saisonal – Öffnungszeiten vorher prüfen.", "Lokale Produkte direkt beim Erzeuger kaufen unterstützt das Dorf."],
    ),
  },
  "sauna-wellbeing": {
    eventCategories: ["culture", "sport"],
    tips: tips(
      ["Varaa oma saunavuoro etukäteen, yleiset saunat täyttyvät viikonloppuisin.", "Avantouintiin vain ohjatusti ja oman voinnin mukaan."],
      ["Book your sauna session in advance; public saunas fill up at weekends.", "Winter swimming only with guidance and according to how you feel."],
      ["Reserva tu turno de sauna con antelación; las saunas públicas se llenan el fin de semana.", "Baño invernal solo con guía y según cómo te sientas."],
      ["Saunazeit vorher buchen; öffentliche Saunen sind am Wochenende voll.", "Winterschwimmen nur mit Anleitung und nach eigenem Befinden."],
    ),
  },
  adventure: {
    eventCategories: ["sport"],
    tips: tips(
      ["Tarkista reittien kunto ja sää ennen lähtöä, kansallispuistoissa ei ole palveluja kaikkialla.", "Vuokraa välineet paikallisesti ja kysy reittivinkit vuokraajalta."],
      ["Check trail conditions and weather before you go; national parks do not have services everywhere.", "Rent gear locally and ask the rental provider for route tips."],
      ["Comprueba el estado de las rutas y el tiempo; en los parques nacionales no hay servicios en todas partes.", "Alquila el equipo localmente y pide consejos de ruta."],
      ["Wegezustand und Wetter vorher prüfen; in Nationalparks gibt es nicht überall Service.", "Ausrüstung lokal mieten und Routentipps beim Verleiher erfragen."],
    ),
  },
  cycling: {
    eventCategories: ["sport"],
    tips: tips(
      ["Saariston rengastiellä lautat rytmittävät päivää – suunnittele etapit aikataulujen mukaan.", "Varaa majoitus reitin varrelta etukäteen sesonkina."],
      ["On the Archipelago Trail ferries set the rhythm – plan stages around timetables.", "Book stays along the route in advance in season."],
      ["En la ruta del archipiélago los ferris marcan el ritmo: planifica las etapas según horarios.", "Reserva alojamiento en la ruta con antelación en temporada."],
      ["Auf der Schärenringstraße geben Fähren den Rhythmus vor – Etappen nach Fahrplan planen.", "Unterkünfte entlang der Route in der Saison vorher buchen."],
    ),
  },
  fishing: {
    eventCategories: ["sport", "food"],
    tips: tips(
      ["Kalastusluvat kuntoon ennen lähtöä, opas auttaa vesillä ja välineissä.", "Tarkista veneen ja mökin saatavuus suoraan palveluntarjoajalta."],
      ["Sort out fishing permits before you go; a guide helps with waters and gear.", "Check boat and cottage availability directly with the provider."],
      ["Permisos de pesca antes de salir; un guía ayuda con aguas y equipo.", "Comprueba la disponibilidad de barco y cabaña directamente con el proveedor."],
      ["Angelscheine vor der Abreise klären; ein Guide hilft bei Gewässern und Ausrüstung.", "Boot- und Ferienhausverfügbarkeit direkt beim Anbieter prüfen."],
    ),
  },
  "unique-stays": {
    eventCategories: ["culture"],
    tips: tips(
      ["Erikoismajoitukset ovat pieniä ja kysyttyjä – varaa ajoissa suoraan kohteesta.", "Ulkosaaristoon pääsee vain veneellä tai yhteysaluksella, tarkista kuljetus."],
      ["Unique stays are small and popular – book early, directly with the place.", "The outer archipelago is reached only by boat or connection vessel; check transport."],
      ["Los alojamientos únicos son pequeños y demandados: reserva pronto, directamente.", "Al archipiélago exterior solo se llega en barco: comprueba el transporte."],
      ["Besondere Unterkünfte sind klein und gefragt – früh direkt buchen.", "Die Außenschären erreicht man nur per Boot oder Verbindungsschiff; Transport prüfen."],
    ),
  },
  "local-food": {
    eventCategories: ["food", "culture"],
    tips: tips(
      ["Satama- ja kyläravintolat ovat kausiluonteisia – tarkista aukiolo ja varaa pöytä.", "Kerro erityisruokavaliosta varauksen yhteydessä suoraan ravintolalle."],
      ["Harbour and village restaurants are seasonal – check opening times and book a table.", "Tell the restaurant about dietary needs when booking."],
      ["Los restaurantes del puerto y del pueblo son de temporada: comprueba horarios y reserva mesa.", "Avisa al restaurante de dietas especiales al reservar."],
      ["Hafen- und Dorfrestaurants sind saisonal – Öffnungszeiten prüfen und Tisch reservieren.", "Besondere Ernährungswünsche bei der Reservierung direkt mitteilen."],
    ),
  },
  spring: {
    eventMonths: [3, 4, 5],
    tips: tips(
      ["Keväällä sää vaihtelee – kerrospukeutuminen ja vedenpitävät kengät poluille.", "Lintujen muutto ja valon paluu ovat kevään parasta antia saaristossa."],
      ["Spring weather varies – dress in layers and wear waterproof shoes on trails.", "Bird migration and returning light are spring's best gifts in the archipelago."],
      ["El tiempo primaveral varía: vístete por capas y usa calzado impermeable en senderos.", "La migración de aves y el regreso de la luz son lo mejor de la primavera."],
      ["Frühlingswetter wechselt – Zwiebellook und wasserdichte Schuhe für die Wege.", "Vogelzug und zurückkehrendes Licht sind das Beste des Frühlings in den Schären."],
    ),
  },
  summer: {
    eventMonths: [6, 7, 8],
    tips: tips(
      ["Varaa mökit, veneet ja majoitus ajoissa – heinäkuu on sesongin huippu.", "Yöttömät yöt: nukkumiseen voi tarvita silmälaput mökillä."],
      ["Book cottages, boats and stays early – July is peak season.", "White nights: you may want an eye mask for sleeping at the cottage."],
      ["Reserva cabañas, barcos y alojamiento con tiempo: julio es temporada alta.", "Noches blancas: quizá necesites antifaz para dormir en la cabaña."],
      ["Ferienhäuser, Boote und Unterkünfte früh buchen – Juli ist Hochsaison.", "Weiße Nächte: Eine Schlafmaske kann im Ferienhaus helfen."],
    ),
  },
  autumn: {
    eventMonths: [9, 10, 11],
    tips: tips(
      ["Sienestys ja marjastus jokaisenoikeuksilla – tunnista lajit varmasti tai lähde oppaan kanssa.", "Syksyn markkinat ja sadonkorjuu näkyvät tapahtumakalenterissa."],
      ["Mushroom and berry picking under everyman's rights – identify species surely or go with a guide.", "Autumn markets and harvest show in the events calendar."],
      ["Setas y bayas con el derecho de acceso: identifica bien las especies o ve con guía.", "Los mercados de otoño y la cosecha aparecen en el calendario de eventos."],
      ["Pilze und Beeren nach Jedermannsrecht – Arten sicher bestimmen oder mit Guide gehen.", "Herbstmärkte und Ernte stehen im Veranstaltungskalender."],
    ),
  },
  winter: {
    eventMonths: [12, 1, 2],
    tips: tips(
      ["Pukeudu lämpimästi kerroksittain, talvipäivä on lyhyt ja pimeä.", "Revontulia ei voi luvata – selkeä pakkasyö antaa parhaan mahdollisuuden."],
      ["Dress warmly in layers; the winter day is short and dark.", "Northern lights cannot be promised – a clear frosty night gives the best chance."],
      ["Abrígate por capas; el día de invierno es corto y oscuro.", "Las auroras no se pueden prometer: una noche despejada y fría da la mejor oportunidad."],
      ["Warm im Zwiebellook anziehen; der Wintertag ist kurz und dunkel.", "Nordlichter kann man nicht versprechen – eine klare Frostnacht gibt die beste Chance."],
    ),
  },
  "weekend-southwest": {
    tips: tips(
      ["Juna Helsinki–Turku ja bussi Naantaliin tekevät viikonlopusta helpon ilman autoa.", "Varaa jokainen yö ja palvelu suoraan paikalliselta tekijältä."],
      ["The Helsinki–Turku train and bus to Naantali make the weekend easy without a car.", "Book every night and service directly with local providers."],
      ["El tren Helsinki–Turku y el autobús a Naantali hacen el fin de semana fácil sin coche.", "Reserva cada noche y servicio directamente con proveedores locales."],
      ["Zug Helsinki–Turku und Bus nach Naantali machen das Wochenende ohne Auto leicht.", "Jede Nacht und Leistung direkt bei lokalen Anbietern buchen."],
    ),
  },
  "seven-days-archipelago": {
    tips: tips(
      ["Tarkista lauttojen ja yhteysalusten aikataulut ennen reitin lukitsemista.", "Pyörällä tai caravaanilla etapit kannattaa varata majoituksineen etukäteen."],
      ["Check ferry and connection-boat timetables before locking the route.", "By bike or caravan, book stages and stays in advance."],
      ["Comprueba los horarios de ferris antes de cerrar la ruta.", "En bici o caravana, reserva etapas y alojamientos con antelación."],
      ["Fähr- und Verbindungszeiten vor dem Festlegen der Route prüfen.", "Mit Rad oder Wohnmobil Etappen und Unterkünfte vorher buchen."],
    ),
  },
  "fourteen-days-finland": {
    tips: tips(
      ["Jätä matkaan väljyyttä: kaksi viikkoa riittää rannikkoon, saaristoon ja järville ilman kiirettä.", "Jokainen yö varataan suoraan paikalliselta – tämä ei ole matkapaketti."],
      ["Leave room in the journey: two weeks cover coast, archipelago and lakes without rushing.", "Every night is booked directly with locals – this is not a package tour."],
      ["Deja aire en el viaje: dos semanas cubren costa, archipiélago y lagos sin prisas.", "Cada noche se reserva directamente con locales: no es un paquete turístico."],
      ["Lassen Sie Luft in der Reise: Zwei Wochen reichen für Küste, Schären und Seen ohne Eile.", "Jede Nacht wird direkt bei Einheimischen gebucht – keine Pauschalreise."],
    ),
  },
  "arriving-in-finland": {
    tips: tips(
      ["Tarkista lennot, laivat ja junat aina liikennöitsijän omalta sivulta.", "Helsinki-Vantaalta pääsee junalla kaupunkiin ja edelleen Turkuun."],
      ["Always check flights, ferries and trains on the operator's own page.", "From Helsinki Airport a train takes you to the city and onward to Turku."],
      ["Comprueba vuelos, ferris y trenes siempre en la página del operador.", "Desde el aeropuerto de Helsinki un tren te lleva a la ciudad y a Turku."],
      ["Flüge, Fähren und Züge immer auf der Seite des Betreibers prüfen.", "Vom Flughafen Helsinki fährt ein Zug in die Stadt und weiter nach Turku."],
    ),
  },
  "finland-without-a-car": {
    tips: tips(
      ["Kaupungit ja satamat ovat käveltäviä, saaristoon kuljetaan lautoilla.", "Kysy majoitukselta noutoa tai vuokrapyörää varauksen yhteydessä."],
      ["Towns and harbours are walkable; the archipelago is reached by ferry.", "Ask your stay about pickups or rental bikes when booking."],
      ["Las ciudades y puertos se recorren a pie; al archipiélago se va en ferri.", "Pregunta a tu alojamiento por recogida o alquiler de bicis al reservar."],
      ["Städte und Häfen sind zu Fuß erkundbar; in die Schären geht es mit Fähren.", "Bei der Buchung nach Abholung oder Leihrad fragen."],
    ),
  },
  "practical-finland": {
    tips: tips(
      ["Korttimaksu toimii lähes kaikkialla, pieni käteinen on hyvä varalla maaseudulla.", "Hätänumero on 112, ja jokaisenoikeudet edellyttävät luonnon kunnioitusta."],
      ["Card payment works almost everywhere; a little cash is a good backup in the countryside.", "The emergency number is 112, and everyman's rights require respect for nature."],
      ["El pago con tarjeta funciona casi en todas partes; algo de efectivo ayuda en el campo.", "El número de emergencias es el 112 y el derecho de acceso exige respetar la naturaleza."],
      ["Kartenzahlung geht fast überall; etwas Bargeld hilft auf dem Land.", "Notruf ist 112, und das Jedermannsrecht verlangt Respekt vor der Natur."],
    ),
  },
  "first-trip-to-finland": {
    tips: tips(
      ["Aloita rannikolta ja jätä päiviin väljyyttä – etäisyydet ovat pidempiä kuin kartalla näyttää.", "Englannilla pärjää lähes kaikkialla, sauna kuuluu matkaan."],
      ["Start on the coast and leave room in your days – distances are longer than they look on the map.", "English works almost everywhere, and sauna belongs to the trip."],
      ["Empieza por la costa y deja aire en los días: las distancias son mayores de lo que parece.", "El inglés funciona casi en todas partes y la sauna forma parte del viaje."],
      ["Beginnen Sie an der Küste und lassen Sie Luft in den Tagen – Wege sind länger als auf der Karte.", "Englisch geht fast überall, und die Sauna gehört zur Reise."],
    ),
  },
};
