// EN/ES/DE translations of the caravan place descriptions in caravan.ts.
// Translated 2026-12-23 from the verified Finnish descriptions; facts unchanged.
import type { Locale } from "@/types";
import type { CaravanPlace } from "@/lib/caravan";

const translations: Record<string, { en: string; es: string; de: string }> = {
  "Ruissalo Camping": {
    en: "A seaside campsite at Saaronniemi, at the tip of Ruissalo island. The City of Turku runs the site in summer and SF-Caravan Turku in the winter season, so pitches are available in winter too.",
    es: "Camping junto al mar en Saaronniemi, en la punta de la isla de Ruissalo. La ciudad de Turku lo gestiona en verano y SF-Caravan Turku en invierno, por lo que también hay parcelas en invierno.",
    de: "Ein Campingplatz am Meer in Saaronniemi an der Spitze der Insel Ruissalo. Im Sommer betreibt ihn die Stadt Turku, in der Wintersaison SF-Caravan Turku – Stellplätze gibt es also auch im Winter.",
  },
  "Naantali Camping": {
    en: "A caravan site on the Kuparivuori rocks about half a kilometre from the centre of Naantali. There are around 50 pitches with electricity, and outside the season motorhome parking pitches with limited services are available.",
    es: "Área de caravanas sobre las rocas de Kuparivuori, a medio kilómetro del centro de Naantali. Hay unas 50 parcelas con electricidad y, fuera de temporada, plazas de pernocta con servicios limitados.",
    de: "Ein Caravanplatz auf den Felsen von Kuparivuori, etwa einen halben Kilometer vom Zentrum von Naantali. Es gibt rund 50 Stellplätze mit Strom, außerhalb der Saison Stellplätze mit eingeschränktem Service.",
  },
  "Saloranta (SF-Caravan Naantali)": {
    en: "A peaceful caravan site in the Merimasku archipelago with around 130 pitches with electricity, some of them on the seashore. The site was named Caravan Site of the Year 2026.",
    es: "Tranquila área de caravanas en el archipiélago de Merimasku, con unas 130 parcelas con electricidad, algunas junto al mar. Fue elegida área de caravanas del año 2026.",
    de: "Ein ruhiger Caravanplatz im Schärengebiet von Merimasku mit rund 130 Stellplätzen mit Strom, teils direkt am Meer. Der Platz wurde zum Caravanplatz des Jahres 2026 gewählt.",
  },
  "Vuohensaaren leirintäalue": {
    en: "A campsite on a small island about four kilometres from the centre of Salo, reachable by car all the way. There are around 50 caravan pitches, 32 of them with electricity, and the site is open from early April until the snow comes.",
    es: "Camping en una pequeña isla a unos cuatro kilómetros del centro de Salo, accesible en coche hasta la puerta. Hay unas 50 parcelas para caravanas, 32 con electricidad, y abre desde principios de abril hasta que llega la nieve.",
    de: "Ein Campingplatz auf einer kleinen Insel etwa vier Kilometer vom Zentrum von Salo, mit dem Auto direkt erreichbar. Es gibt rund 50 Caravanstellplätze, davon 32 mit Strom; geöffnet von Anfang April bis zum ersten Schnee.",
  },
  "Solliden Camping": {
    en: "A nature-close seaside campsite on the Archipelago Trail, about two kilometres from the centre of Parainen. There are around forty pitches with electricity, and the beach sauna can be booked for private sessions.",
    es: "Camping junto al mar en plena naturaleza, en la Ruta del Archipiélago, a unos dos kilómetros del centro de Parainen. Hay unas cuarenta parcelas con electricidad y la sauna de la playa se reserva para sesiones privadas.",
    de: "Ein naturnaher Campingplatz am Meer an der Schärenringstraße, etwa zwei Kilometer vom Zentrum von Parainen. Rund vierzig Stellplätze mit Strom; die Strandsauna kann privat gebucht werden.",
  },
  "Mossala Island Resort": {
    en: "A holiday resort on Mossala island in Houtskari, on the Archipelago Trail, with 27 caravan pitches with electricity. The resort also has a restaurant, a guest harbour and beach saunas.",
    es: "Complejo vacacional en la isla de Mossala, en Houtskari, junto a la Ruta del Archipiélago, con 27 parcelas con electricidad. También tiene restaurante, puerto de visitantes y saunas junto a la playa.",
    de: "Eine Ferienanlage auf der Insel Mossala in Houtskari an der Schärenringstraße mit 27 Stellplätzen mit Strom. Dazu gehören Restaurant, Gästehafen und Strandsaunen.",
  },
  "Kasnäs Caravan": {
    en: "A modern caravan site at the southern tip of Kimitoön island, next to the spa hotel, with 33 pitches. It is open all year except for a maintenance break in December, with sauna, water and wifi among the services.",
    es: "Moderna área de caravanas en el extremo sur de la isla de Kimitoön, junto al hotel spa, con 33 parcelas. Abre todo el año excepto una pausa de mantenimiento en diciembre; entre los servicios hay sauna, agua y wifi.",
    de: "Ein moderner Caravanplatz an der Südspitze der Insel Kimitoön neben dem Spa-Hotel mit 33 Stellplätzen. Ganzjährig geöffnet außer einer Wartungspause im Dezember; u. a. Sauna, Wasser und WLAN.",
  },
  "Ekniemen Lomakylä": {
    en: "A holiday village on the seashore in northern Kimitoön with pitches with electricity for motorhomes and caravans, tent pitches and cottages. The shore has a renovated sandy beach, a diving tower and a sauna building.",
    es: "Pueblo vacacional junto al mar en el norte de Kimitoön, con parcelas con electricidad para autocaravanas y caravanas, zonas de tiendas y cabañas. En la orilla hay una playa de arena renovada, torre de saltos y edificio de sauna.",
    de: "Ein Feriendorf am Meer im Norden von Kimitoön mit Stromstellplätzen für Wohnmobile und Wohnwagen, Zeltplätzen und Ferienhäusern. Am Ufer gibt es einen renovierten Sandstrand, einen Sprungturm und ein Saunagebäude.",
  },
  "Santtioranta Camping": {
    en: "A seaside campsite about one and a half kilometres from Uusikaupunki market square, with pitches for motorhomes, caravans and tents and a child-friendly swimming beach. The campsite is seasonal; the hostel is open all year.",
    es: "Camping junto al mar a kilómetro y medio de la plaza del mercado de Uusikaupunki, con parcelas para autocaravanas, caravanas y tiendas y una playa apta para niños. El camping es de temporada; el albergue abre todo el año.",
    de: "Ein Campingplatz am Meer etwa anderthalb Kilometer vom Marktplatz von Uusikaupunki, mit Plätzen für Wohnmobile, Wohnwagen und Zelte sowie kinderfreundlichem Badestrand. Der Campingplatz ist saisonal, das Hostel ganzjährig geöffnet.",
  },
  "Rairanta": {
    en: "A large caravan site on the shore of a sea bay about seven kilometres south of Uusikaupunki, with around 270 pitches with electricity. The site is open all year with a host on duty around the clock.",
    es: "Gran área de caravanas a orillas de una bahía, a unos siete kilómetros al sur de Uusikaupunki, con unas 270 parcelas con electricidad. Abre todo el año con anfitrión de guardia permanente.",
    de: "Ein großer Caravanplatz an einer Meeresbucht etwa sieben Kilometer südlich von Uusikaupunki mit rund 270 Stromstellplätzen. Ganzjährig geöffnet, mit ständigem Host-Dienst.",
  },
  "Raision matkaparkki (Hahdenniemi)": {
    en: "A motorhome stopover at Hahdenniemi by Raisio marina, with caravan pitches with electricity in the summer season. The Playa del Raisio swimming beach and the marina services are next door.",
    es: "Área de pernocta en Hahdenniemi, junto al puerto deportivo de Raisio, con parcelas con electricidad en verano. Al lado están la playa Playa del Raisio y los servicios del puerto.",
    de: "Ein Wohnmobilstellplatz in Hahdenniemi am Yachthafen von Raisio mit Stromstellplätzen in der Sommersaison. Daneben liegen der Badestrand Playa del Raisio und die Hafendienste.",
  },
  "SFC-Kuusisto": {
    en: "A peaceful, child-friendly SF-Caravan site by the sea on Kuusisto island, with around 70 pitches with electricity. It is the SF-Caravan site closest to the centre of Turku and is closed to visitors in the winter season.",
    es: "Tranquila área SF-Caravan junto al mar en la isla de Kuusisto, apta para familias, con unas 70 parcelas con electricidad. Es el área SF-Caravan más cercana al centro de Turku y cierra a los visitantes en invierno.",
    de: "Ein ruhiger, familienfreundlicher SF-Caravan-Platz am Meer auf der Insel Kuusisto mit rund 70 Stromstellplätzen. Er ist der dem Zentrum von Turku nächstgelegene SFC-Platz und im Winter für Besucher geschlossen.",
  },
  "Camping Mussalo": {
    en: "An SF-Caravan site among rocky seashore and forest in Taivassalo, with 120 pitches with electricity. There are beach saunas, a gently sloping sandy beach and activity in winter too.",
    es: "Área SF-Caravan entre costa rocosa y bosque en Taivassalo, con 120 parcelas con electricidad. Hay saunas junto a la playa, una playa de arena de pendiente suave y actividad también en invierno.",
    de: "Ein SF-Caravan-Platz zwischen felsiger Küste und Wald in Taivassalo mit 120 Stromstellplätzen. Es gibt Strandsaunen, einen flach abfallenden Sandstrand und Betrieb auch im Winter.",
  },
  "Vankkuri-Vehmas": {
    en: "A campsite by the Archipelago Trail and the Kustavi road in Rautila, Vehmaa, with around 150 pitches with electricity and no advance booking needed. The site is closed to visitors in winter; annual and seasonal pitch holders may stay in winter too.",
    es: "Camping junto a la Ruta del Archipiélago y la carretera de Kustavi en Rautila, Vehmaa, con unas 150 parcelas con electricidad y sin necesidad de reserva previa. En invierno cierra a los visitantes; los titulares de parcelas anuales y de temporada pueden quedarse también en invierno.",
    de: "Ein Campingplatz an der Schärenringstraße und der Straße nach Kustavi in Rautila, Vehmaa, mit rund 150 Stromstellplätzen, keine Vorbuchung nötig. Im Winter für Besucher geschlossen; Jahres- und Saisonplatzinhaber dürfen auch im Winter bleiben.",
  },
  "Leporanta": {
    en: "A spacious SF-Caravan site in the forest around a clear-water pond in Lieto. There are around 150 pitches with electricity and a separate shallow swimming pond for children. Open to visitors from spring to autumn.",
    es: "Amplia área SF-Caravan en el bosque, alrededor de un estanque de aguas claras en Lieto. Hay unas 150 parcelas con electricidad y un estanque infantil poco profundo. Abierto a visitantes de primavera a otoño.",
    de: "Ein großzügiger SF-Caravan-Platz im Wald rund um einen klaren Teich in Lieto. Rund 150 Stromstellplätze und ein eigener flacher Badeteich für Kinder. Für Besucher von Frühjahr bis Herbst geöffnet.",
  },
  "Hovimäki Camping": {
    en: "A camping and recreation area on the shore of Lake Hirsjärvi, about six kilometres from the centre of Somero, with cottages and caravan pitches. There is a café-restaurant, beach saunas and seasonal pitches for the winter.",
    es: "Área de camping y recreo a orillas del lago Hirsjärvi, a unos seis kilómetros del centro de Somero, con cabañas y parcelas para caravanas. Hay café-restaurante, saunas junto a la playa y parcelas de temporada para el invierno.",
    de: "Ein Camping- und Erholungsgebiet am Ufer des Sees Hirsjärvi, etwa sechs Kilometer vom Zentrum von Somero, mit Ferienhäusern und Wohnwagenstellplätzen. Café-Restaurant, Strandsaunen und Saisonplätze für den Winter.",
  },
  "Alastaro Circuit matkaparkki": {
    en: "A motorhome stopover in the lower paddock of Alastaro motor racing circuit in Virttaa, Loimaa, with around 20 pitches with electricity for motorhomes and caravans. Overnight guests have toilets, showers and a water point, and sauna is available.",
    es: "Área de pernocta en el paddock inferior del circuito de Alastaro, en Virttaa, Loimaa, con unas 20 parcelas con electricidad. Los huéspedes disponen de aseos, duchas y punto de agua, y hay sauna disponible.",
    de: "Ein Wohnmobilstellplatz im unteren Fahrerlager der Rennstrecke Alastaro in Virttaa, Loimaa, mit rund 20 Stromstellplätzen. Übernachtungsgästen stehen WC, Duschen und Wasserstelle zur Verfügung, Sauna ist möglich.",
  },
  "Lemmi-Caravan": {
    en: "A year-round caravan site in Mynämäki with around 80 pitches with electricity. Services include saunas, chemical toilet emptying and LPG sales.",
    es: "Área de caravanas abierta todo el año en Mynämäki, con unas 80 parcelas con electricidad. Los servicios incluyen saunas, vaciado de WC químico y venta de GLP.",
    de: "Ein ganzjähriger Caravanplatz in Mynämäki mit rund 80 Stromstellplätzen. Zu den Leistungen gehören Saunen, Chemie-WC-Entsorgung und Flüssiggasverkauf.",
  },
  "Turun Kaasupiste": {
    en: "An LPG sales point on Tavarakatu in Turku, supplying gas in various bottle sizes, also for motorhomes and caravans. Open all year.",
    es: "Punto de venta de GLP en Tavarakatu, Turku, con gas en varios tamaños de bombona, también para autocaravanas y caravanas. Abierto todo el año.",
    de: "Eine Flüssiggas-Verkaufsstelle in der Tavarakatu in Turku mit Gas in verschiedenen Flaschengrößen, auch für Wohnmobile und Wohnwagen. Ganzjährig geöffnet.",
  },
  "Linden palvelupiste, Paimion Vuokralaite Oy": {
    en: "A Linde service point on Pajatie in Paimio whose range includes LPG. Handy for exchanging a gas bottle on the way between Turku and Salo.",
    es: "Punto de servicio Linde en Pajatie, Paimio, cuyo surtido incluye GLP. Útil para cambiar la bombona de gas de camino entre Turku y Salo.",
    de: "Ein Linde-Servicepunkt in der Pajatie in Paimio, dessen Sortiment Flüssiggas umfasst. Praktisch für den Gasflaschentausch unterwegs zwischen Turku und Salo.",
  },
};

export function caravanDescription(place: CaravanPlace, locale: Locale): string {
  if (locale === "fi") return place.descriptionFi;
  return translations[place.name]?.[locale] ?? place.descriptionFi;
}
