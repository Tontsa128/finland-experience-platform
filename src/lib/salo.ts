import type { Locale } from "@/types";
import { photoLibrary } from "@/lib/photo-library";
import { varsinaissuomiEvents } from "@/lib/varsinaissuomi-events";
import { applyProviderImage } from "@/lib/provider-images";

export type SaloProvider = {
  id: string;
  category: "tourism" | "stay" | "experience" | "nature" | "food";
  name: string;
  nameByLocale?: Partial<LocalizedContent<string>>;
  description: LocalizedContent<string>;
  url: string;
  price?: string;
  priceByLocale?: Partial<LocalizedContent<string>>;
  image?: string;
  imageCredit?: string;
  imageSource?: string;
  officialGuide?: boolean;
};

export type SaloEvent = {
  id: string;
  start: string;
  end?: string;
  title: LocalizedContent<string>;
  location: string;
  description: LocalizedContent<string>;
  url: string;
  image?: string;
  category: "autumn" | "christmas" | "new-year" | "culture" | "food" | "sport";
  locality?: string;
};

const cdn = "https://cdn-datahub.visitfinland.com/images/";
const providerImages = {
  marina: `${cdn}e6b2c520-c1cf-11ed-8fb6-cd05a147400e.jpeg?s=1280`,
  villas: `${cdn}2c7e7830-f614-11f0-ad78-29bd5b45e175.jpeg?s=1280`,
  hotel: `${cdn}67490c50-bc54-11ef-9fcc-d37cec752366.jpeg?s=1280`,
  matri: `${cdn}532d5770-1b9a-11f1-b3a4-6d11235fc921.jpeg?s=1280`,
  cabins: `${cdn}40f256f0-6b21-11ed-8b5d-750472ef9a58.jpeg?s=1280`,
  sauna: `${cdn}a2446f90-7cba-11ef-a1fa-c33120773bf0.png?s=1280`,
  actionPark: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/P1040591-1-1339x768.jpg",
  brewery: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/Kyl%C3%A4panimo-laatikko-web.jpg",
};

export const saloProviders: SaloProvider[] = [
  {
    id: "visit-salo",
    category: "tourism",
    name: "Visit Salo",
    description: {
      fi: "Salon virallinen matkailusivusto: kohteet, tapahtumat, lähiruoka, majoitus ja retkeily.",
      es: "Sitio oficial de turismo de Salo: destinos, eventos, gastronomía local, alojamiento y naturaleza.",
      en: "Salo's official tourism site for destinations, events, local food, stays and nature.",
    },
    url: "https://visitsalo.fi",
    image: photoLibrary.saloVeturitalli,
    imageCredit: "Motopark / Wikimedia Commons — Veturitalli, Salo (public domain)",
  },
  {
    id: "visit-mathildedal",
    category: "tourism",
    name: "Visit Mathildedal",
    description: {
      fi: "Mathildedalin ruukkukylän oma matkailu- ja tapahtumainfo.",
      es: "Guía local de turismo y eventos de Mathildedal.",
      en: "Local tourism and events guide for Mathildedal.",
    },
    url: "https://visitmathildedal.fi",
    image: photoLibrary.mathildedalChristmas,
    imageCredit: "Visit Mathildedal",
  },
  {
    id: "hotel-mathildedal",
    category: "stay",
    name: "Hotel Mathildedal",
    description: {
      fi: "Hotel Mathildedal on 13 huoneen boutique-hotelli Salon Mathildedalin historiallisessa ruukkikylässä. Hotellissa yhdistyvät vanhan teollisuusmiljöön tunnelma, rauhallinen sisustus ja modernit mukavuudet. Huonetyyppeihin kuuluvat Premium-, Comfort-, Cosy- ja Rooftop-huoneet, ja hotelliaamiainen sisältyy huonehintaan. Vastaanotto palvelee Café Mathildedalin yhteydessä. Lähellä ovat kylän ravintolat, kahvilat ja putiikit sekä Teijon kansallispuiston luontoreitit. Hotelli järjestää myös ryhmä- ja kokouspalveluja. Tarkista ajantasaiset huonekuvaukset, hinnat, palvelut ja saatavuus suoraan hotellilta.",
      en: "Hotel Mathildedal is a 13-room boutique hotel in the historic ironworks village of Mathildedal in Salo. It combines the character of the former industrial setting with calm interiors and modern comforts. Room categories include Premium, Comfort, Cosy and Rooftop, and breakfast is included in the room rate. Reception is located at Café Mathildedal. Restaurants, cafés and independent shops are within the village, while the trails and lakes of Teijo National Park are close by. The hotel also offers services for groups and meetings. Check current room details, rates, services and availability directly with the hotel.",
      es: "Hotel Mathildedal es un hotel boutique de 13 habitaciones situado en el histórico pueblo siderúrgico de Mathildedal, en Salo. Combina el carácter del antiguo entorno industrial con interiores tranquilos y comodidades modernas. Ofrece habitaciones de las categorías Premium, Comfort, Cosy y Rooftop; el desayuno está incluido en el precio de la habitación. La recepción se encuentra en Café Mathildedal. En el pueblo hay restaurantes, cafeterías y pequeñas tiendas, y cerca se encuentran los senderos y lagos del Parque Nacional de Teijo. El hotel también ofrece servicios para grupos y reuniones. Consulta directamente con el hotel los detalles actuales de las habitaciones, tarifas, servicios y disponibilidad.",
    },
    url: "https://mathildedal.fi/",
    image: "https://mathildedal.fi/wp-content/uploads/2026/03/Hotel-Mathildedal-Premium-1024x1024.jpg",
    imageCredit: "Hotel Mathildedal — official provider website",
    imageSource: "https://mathildedal.fi/majoitus/",
  },
  {
    id: "mathildan-marina",
    category: "stay",
    name: "Mathildan Marina",
    description: {
      fi: "Mathildan Marina on Mathildedalin ruukkikylässä toimiva saaristohotelli ja täyden palvelun vierasvenesatama. Kuuden huoneen hotellissa on neljä alakerran huonetta sekä kaksi yläkerran parvekkeellista huonetta, joista toisesta avautuu merinäköala ja toisesta kylänäkymä. Huoneissa on oma wc ja suihku, Wi-Fi, televisio, minijääkaappi ja vedenkeitin; aamiainen sisältyy huonehintaan. Satamassa on noin 300 venepaikkaa, joista 40 vierasveneille, sekä 12 sähköistetyn paikan matkaparkki. Palveluihin kuuluvat satamaravintola ja meriterassi, kaksi yksityistä saunaa, lounge, katettu terassi ja erikseen varattava ulkoporeallas. Alueella on maksuton pysäköinti, ulkokuntosali ja rantalentopallokenttä. Tarkista hinnat, aukioloajat ja saatavuus suoraan Marinasta.",
      en: "Mathildan Marina is an archipelago hotel and full-service guest harbour in the historic ironworks village of Mathildedal. The six-room hotel has four ground-floor rooms and two upstairs rooms with balconies; one overlooks the sea and the other the village. Rooms include a private bathroom, Wi-Fi, TV, mini-fridge and kettle, and breakfast is included. The harbour has around 300 berths, including 40 for visiting boats, and a motorhome area with 12 powered pitches. Facilities include a waterfront restaurant and terrace, two private saunas, a lounge, a covered terrace and an outdoor hot tub available by separate booking. Free parking, an outdoor gym and a beach volleyball court are also available. Confirm current rates, opening hours and availability directly with the Marina.",
      es: "Mathildan Marina es un hotel del archipiélago y un puerto deportivo con servicios completos, situado en el histórico pueblo siderúrgico de Mathildedal. El hotel dispone de seis habitaciones: cuatro en la planta baja y dos en la planta superior con balcón; una ofrece vistas al mar y la otra al pueblo. Las habitaciones cuentan con baño privado, wifi, televisión, mininevera y hervidor; el desayuno está incluido. El puerto tiene unos 300 amarres, 40 de ellos para embarcaciones visitantes, y una zona para autocaravanas con 12 plazas con electricidad. Sus servicios incluyen restaurante y terraza junto al mar, dos saunas privadas, un salón, una terraza cubierta y una bañera de hidromasaje exterior que se reserva por separado. También hay aparcamiento gratuito, gimnasio al aire libre y pista de vóley-playa. Confirma directamente con Marina las tarifas, los horarios y la disponibilidad actuales.",
    },
    url: "https://mathildanmarina.fi/",
    price: "2026: huoneet 149–269 €/vrk huoneen ja henkilömäärän mukaan; aamiainen sisältyy",
    priceByLocale: { fi: "2026: huoneet 149–269 €/vrk huoneen ja henkilömäärän mukaan; aamiainen sisältyy", en: "2026: rooms €149–269/night depending on room and occupancy; breakfast included", es: "2026: habitaciones 149–269 €/noche según habitación y ocupación; desayuno incluido" },
    image: providerImages.marina,
    imageCredit: "Visit Finland DataHub / Visit Salo — Mathildan Marina",
    imageSource: "https://kohteet.visitsalo.fi/mathildan-marinan-hotelli-meren-ja-kansallispuiston-syleilyssa/",
  },
  {
    id: "matilda-villas",
    category: "stay",
    name: "Matilda Villas",
    description: {
      fi: "Matilda Villas on 18 ympärivuotiseen käyttöön tarkoitetun loma-asunnon kokonaisuus Mathildedalin vanhassa ruukkikylässä, meren tuntumassa. Valittavana on kaksi huvilatyyppiä: kaksikerroksinen 120 m²:n Villa Kukka kolmella erillisellä makuuhuoneella sekä yhdessä tasossa oleva 83 m²:n Villa Taimi kahdella makuuhuoneella. Huviloissa on lisämajoitustilaa olohuoneessa, hyvin varusteltu keittiö, oma sauna, takka ja terassi. Isommissa huviloissa on lisäksi patio, parveke ja kaasugrilli. Yhteisiin alueisiin kuuluvat pieni uimaranta, suojaisa grillikota, rantatulipaikka ja leikkialue. Kesäisin rannalla voi käyttää rantapunttista ja vesitrampoliinia. Majoittujille on maksuttomia polkupyöriä kylän palveluille kulkemiseen, ja alueella on sähköauton latauspiste. Lemmikit ovat tervetulleita. Kohde sopii perhelomien lisäksi ryhmille, juhliin, yritysten virkistyspäiviin ja etätyöhön. Rannalle kuljetaan mäen alta portaita pitkin. Tarkista huvilan kapasiteetti, varustelu, hinnat ja saatavuus suoraan Matilda Villasista.",
      en: "Matilda Villas is a collection of 18 year-round holiday cottages in the historic ironworks village of Mathildedal, close to the sea. Choose between two cottage types: the two-storey 120 m² Villa Kukka with three separate bedrooms, or the single-level 83 m² Villa Taimi with two bedrooms. The cottages offer additional sleeping space in the living room, a well-equipped kitchen, private sauna, fireplace and terrace. The larger cottages also have a patio, balcony and gas barbecue. Shared outdoor facilities include a small beach, sheltered barbecue hut, seaside fire pit and children's play area. In summer, guests can use the beach gym equipment and water trampoline. Complimentary bicycles make it easy to reach the village services, and an EV charging point is available on site. Pets are welcome. The setting also suits groups, celebrations, company recreation days and remote work. The beach is below the hillside and reached by steps. Confirm the capacity, facilities, rates and availability of your chosen cottage directly with Matilda Villas.",
      es: "Matilda Villas es un conjunto de 18 alojamientos vacacionales disponibles todo el año, en el histórico pueblo siderúrgico de Mathildedal, cerca del mar. Hay dos tipos de alojamiento: Villa Kukka, de 120 m² y dos plantas con tres dormitorios independientes, y Villa Taimi, de 83 m² en una sola planta con dos dormitorios. Las casas ofrecen plazas adicionales para dormir en el salón, cocina bien equipada, sauna privada, chimenea y terraza. Las casas más grandes también cuentan con patio, balcón y barbacoa de gas. Las zonas compartidas incluyen una pequeña playa, una kota cubierta para barbacoas, una hoguera junto al mar y un área de juegos infantil. En verano se puede utilizar el equipamiento de ejercicio de la playa y el trampolín acuático. Hay bicicletas gratuitas para llegar a los servicios del pueblo y un punto de carga para vehículos eléctricos. Se admiten mascotas. El lugar también es adecuado para grupos, celebraciones, jornadas de empresa y teletrabajo. La playa está al pie de la pendiente y se accede por escaleras. Confirma directamente con Matilda Villas la capacidad, el equipamiento, las tarifas y la disponibilidad del alojamiento elegido.",
    },
    url: "https://www.matildavillas.fi/",
    image: providerImages.villas,
    imageCredit: "Visit Finland DataHub / Matilda Villas — Salon Kohteet",
    imageSource: "https://kohteet.visitsalo.fi/matilda-villas-kaunis-mokkikyla-mathildedalissa-joka-majoittaa-isommankin-seurueen-laadukkaasti/",
  },
  {
    id: "matri-house",
    category: "stay",
    name: "Matri House",
    description: {
      fi: "Matri House on vuonna 1840 rakennettu ja huolellisesti kunnostettu puutalo Mathildedalin historiallisessa ruukkikylässä. Talossa on kuusi yksilöllisesti sisustettua 25–32 m²:n huonetta, joissa jokaisessa on oma kylpyhuone ja laadukas Matri-vuode. Huoneiden lisäksi vieraiden käytössä ovat yhteinen hyvin varusteltu keittiö, valoisa aamiaishuone, veranta, oleskelutila, yläkerran kirjasto ja omenapuiden ympäröimä puutarha. Huoneet sopivat 2–4 yöpyjälle, ja Edla- ja Selma-huoneet voidaan yhdistää väliovella keittiölliseksi perhesviitiksi. Koko talo majoittaa noin 16–18 henkilöä ja on varattavissa yksityisiin juhliin, kokouksiin ja yritystilaisuuksiin. Koko talon varaukseen kuuluu myös mahdollisuus käyttää erillistä puulämmitteistä pihasaunaa palveluntarjoajan ehtojen mukaisesti. Matri House sijaitsee kävelyetäisyydellä kylän ravintoloista, kahviloista ja putiikeista sekä lähellä Teijon kansallispuistoa. Tarkista huoneiden kausittainen saatavuus, hinnat ja varausehdot suoraan Matri Houselta.",
      en: "Matri House is a carefully restored wooden house dating from 1840, located in the historic ironworks village of Mathildedal. It has six individually designed rooms measuring 25–32 m², each with a private bathroom and a high-quality Matri bed. Guests can also use the shared, well-equipped kitchen, bright breakfast room, veranda, lounge, upstairs library and peaceful garden with apple trees. Rooms accommodate 2–4 guests, and the upstairs Edla and Selma rooms can be connected through an adjoining door to create a family suite with a kitchen. The entire house accommodates approximately 16–18 guests and can be reserved for private celebrations, meetings and corporate gatherings. Whole-house reservations also offer access to a separate wood-fired garden sauna, subject to the provider's terms. Matri House is within walking distance of the village's restaurants, cafés and boutiques, and close to Teijo National Park. Check seasonal room availability, rates and booking terms directly with Matri House.",
      es: "Matri House es una casa de madera construida en 1840 y cuidadosamente restaurada, situada en el histórico pueblo siderúrgico de Mathildedal. Cuenta con seis habitaciones decoradas individualmente, de 25–32 m², cada una con baño privado y una cama Matri de alta calidad. Los huéspedes también pueden utilizar la cocina compartida totalmente equipada, el luminoso comedor de desayunos, la veranda, el salón, la biblioteca de la planta superior y el tranquilo jardín con manzanos. Las habitaciones tienen capacidad para 2–4 personas; las habitaciones Edla y Selma, situadas en la planta superior, pueden comunicarse mediante una puerta interior para formar una suite familiar con cocina. La casa completa tiene capacidad aproximada para 16–18 personas y se puede reservar para celebraciones privadas, reuniones y eventos de empresa. Las reservas de la casa completa también permiten utilizar una sauna exterior de leña independiente, según las condiciones del proveedor. Matri House está a poca distancia a pie de los restaurantes, cafeterías y tiendas del pueblo, y cerca del Parque Nacional de Teijo. Consulta directamente con Matri House la disponibilidad estacional, las tarifas y las condiciones de reserva.",
    },
    url: "https://matrihouse.fi/",
    image: providerImages.matri,
    imageCredit: "Visit Finland DataHub / Matri House — Salon Kohteet",
    imageSource: "https://kohteet.visitsalo.fi/en/matri-house-a-boutique-stay-in-the-beautiful-village-of-mathildedal/",
  },
  {
    id: "majoitus-mathildedal",
    category: "stay",
    name: "Majoitus Mathildedal",
    nameByLocale: { fi: "Majoitus Mathildedal", en: "Accommodation in Mathildedal", es: "Alojamiento en Mathildedal" },
    description: {
      fi: "Hyvin varusteltu 84 m²:n lomamökki merenrantakylässä Mathildedalissa. Mökissä on kaksi makuuhuonetta, parvi, olohuone-keittiö, sauna ja terassi. Majoitus sopii kahdeksalle hengelle, ja erillisestä piharakennuksesta voi tiedustella lisämajoitusta kolmelle. Vuokraan kuuluu ulkoporeammeen käyttö ja mökillä on yksityinen hiekkaranta. Tarkista ehdot ja saatavuus suoraan majoittajalta.",
      es: "Casa de vacaciones bien equipada de 84 m² en el pueblo costero de Mathildedal. Dispone de dos dormitorios, un altillo, salón con cocina, sauna y terraza. Tiene capacidad para ocho personas; se puede consultar al anfitrión sobre alojamiento adicional para tres personas en un edificio independiente. El alquiler incluye el uso de una bañera de hidromasaje exterior y hay una playa privada de arena. Consulta directamente con el proveedor las condiciones y la disponibilidad.",
      en: "A well-equipped 84 m² holiday cottage in the coastal village of Mathildedal. It has two bedrooms, a loft, an open-plan living room and kitchen, a sauna and a terrace. The cottage sleeps eight, with additional accommodation for three available by enquiry in a separate garden building. Use of an outdoor hot tub is included, and the property has a private sandy beach. Confirm terms and availability directly with the provider.",
    },
    url: "https://www.majoitusmathildedal.com/",
    image: "https://d4d4e74ade.clvaw-cdnwnd.com/eabd10f3c41b97fc14c0a19b87f7a10b/200000047-d9a21d9a24/85cc8050-12ed-4a1d-8572-68241e7ab62c.JPG?ph=d4d4e74ade",
    imageCredit: "Majoitus Mathildedal — official provider website",
  },
  {
    id: "teijon-masuuni",
    category: "experience",
    name: "Teijon Masuuni",
    nameByLocale: { fi: "Teijon Masuuni", en: "Teijo Masuuni", es: "Teijo Masuuni" },
    description: {
      fi: "Vuonna 1686 perustetun Teijon ruukin historiallisessa miljöössä toimiva taiteen ja kädentaitojen keskus: vaihtuvia näyttelyitä, kahvila, taide- ja käsityöputiikki sekä tapahtumia.",
      en: "An arts and crafts centre in the historic Teijo ironworks, founded in 1686, with changing exhibitions, a café, an art and craft shop and events.",
      es: "Centro de arte y artesanía en el histórico recinto siderúrgico de Teijo, fundado en 1686, con exposiciones temporales, cafetería, tienda de arte y artesanía y eventos."
    },
    url: "https://www.teijonmasuuni.fi/",
    image: "https://www.teijonmasuuni.fi/wp-content/uploads/2020/01/kahvila_masuuni-1-839x1024.jpg",
    imageCredit: "Teijon Masuuni — official website",
  },
  {
    id: "teijo-action-park",
    category: "experience",
    name: "Teijo Ski & Action Park",
    description: {
      fi: "Rinneautoilua, pyöräilyä, golfia ja talvikaudella laskettelua Teijolla.",
      es: "Actividades de acción, ciclismo, golf y esquí durante la temporada de nieve.",
      en: "Action activities, cycling, golf and skiing during the snow season in Teijo.",
    },
    url: "https://www.meriteijo.fi",
    price: "Rinneautoilu: 2 kierrosta 16 €, 4 kierrosta 26 €, 5 kierrosta 32 €/hlö",
    priceByLocale: { fi: "Rinneautoilu: 2 kierrosta 16 €, 4 kierrosta 26 €, 5 kierrosta 32 €/hlö", en: "Mountain carting: 2 rides €16, 4 rides €26, 5 rides €32 per person", es: "Kart de montaña: 2 vueltas 16 €, 4 vueltas 26 €, 5 vueltas 32 € por persona" },
    image: providerImages.actionPark,
    imageCredit: "Visit Salo",
  },
  {
    id: "chill-out-fishing",
    category: "experience",
    name: "Chill Out Fishing",
    description: {
      fi: "Ohjattuja kalastus-, vene- ja saariretkiä Saaristomerellä. Hinnat ja saatavuus verkkokaupassa tai tarjouspyynnöllä.",
      es: "Pesca guiada, excursiones en barco y visitas a islas en el Mar del Archipiélago.",
      en: "Guided fishing, boat and island trips in the Archipelago Sea.",
    },
    url: "https://chilloutfishing.fi/",
    image: "https://cdn-datahub.visitfinland.com/images/f398fd30-e7a3-11ef-a1a5-c5de292a73ba.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub — Chill Out Fishing boat trip listing",
    imageSource: "https://kohteet.visitsalo.fi/en/chill-grill-boat-trip-excursion/",
    price: "Hinta retken ja ryhmän mukaan – tarkista palveluntarjoajalta",
    priceByLocale: { fi: "Hinta retken ja ryhmän mukaan – tarkista palveluntarjoajalta", en: "Price depends on the trip and group size — check with the provider", es: "El precio depende de la excursión y del tamaño del grupo; consúltalo con el proveedor" },
  },
  {
    id: "salon-oppaat",
    category: "experience",
    name: "Salon Oppaat",
    description: {
      fi: "Paikallisia opastuksia ja retkiä Salossa. Hinta riippuu valitusta retkestä.",
      es: "Visitas guiadas y experiencias locales en Salo.",
      en: "Local guided tours and experiences in Salo.",
    },
    url: "https://salonoppaat.johku.com",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2026/04/VISITSALO-SalonOppaat-paakuva-1920-x-1080-px-1366x768.jpg",
    imageCredit: "Salon Kohteet — Salon Oppaat ry:n opasryhmäkuva",
  },
  {
    id: "teijo-national-park",
    category: "nature",
    name: "Teijon kansallispuisto",
    nameByLocale: { fi: "Teijon kansallispuisto", en: "Teijo National Park", es: "Parque Nacional de Teijo" },
    description: {
      fi: "Järviä, metsiä, kallioita ja reittejä ympäri vuoden. Kansallispuiston perusluonto on maksuton; vuokrattavista palveluista veloitetaan erikseen.",
      es: "Lagos, bosques, rocas y senderos durante todo el año. El acceso básico al parque es gratuito; los servicios de alquiler se cobran aparte.",
      en: "Lakes, forests, rocks and trails year-round. Basic access to the national park is free; rental services are charged separately.",
    },
    url: "https://www.luontoon.fi/teijo",
    image: "https://commons.wikimedia.org/wiki/Special:Redirect/file/Punassuo2.jpg",
    imageCredit: "Vnnen · CC BY-SA 4.0 / Wikimedia Commons",
  },
  {
    id: "meri-teijo-golf",
    category: "experience",
    name: "Meri-Teijo Golf",
    description: {
      fi: "Golfia Teijon merellisissä maisemissa. Ajantasainen green fee kannattaa tarkistaa suoraan kentältä.",
      es: "Golf en el paisaje costero de Teijo. Consulta directamente el green fee actual.",
      en: "Golf in the coastal landscape of Teijo. Check the current green fee directly with the club.",
    },
    url: "https://meriteijogolf.com",
  },
  {
    id: "ravintola-terho",
    category: "food",
    name: "Ravintola Terho",
    nameByLocale: { fi: "Ravintola Terho", en: "Restaurant Terho", es: "Restaurante Terho" },
    description: {
      fi: "Mathildedalin kyläravintola tunnetaan kiviarinauunissa paistetuista pizzoista, oman paahtimon kahvista, paikallisista juomista ja takapihan keikoista.",
      en: "A village restaurant in Mathildedal known for stone-deck oven pizzas, coffee from its own roastery, local drinks and live music in the backyard.",
      es: "Restaurante local en Mathildedal, conocido por sus pizzas al horno de piedra, el café de su propio tostador, las bebidas locales y la música en directo en el patio."
    },
    url: "https://www.ravintolaterho.fi/",
    image: "https://static.wixstatic.com/media/5e5929_9e5a4f06a1794080a2b8d42c24e055d2~mv2.jpg/v1/crop/x_0%2Cy_461%2Cw_1365%2Ch_948/fill/w_829%2Ch_542%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/terho-web-85.jpg",
    imageCredit: "Ravintola Terho — official website",
  },
  {
    id: "mathildedal-brewery",
    category: "food",
    name: "Mathildedalin Kyläpanimo",
    nameByLocale: { fi: "Mathildedalin Kyläpanimo", en: "Mathildedal Village Brewery", es: "Cervecería del pueblo de Mathildedal" },
    description: {
      fi: "Kyläläisten perustama pienpanimo Mathildedalin sydämessä. Ryhmille järjestetään panimoesittelyjä.",
      es: "Microcervecería local en el corazón de Mathildedal, con visitas para grupos.",
      en: "A village brewery in the heart of Mathildedal, with brewery introductions for groups.",
    },
    url: "https://kylapanimo.fi",
    image: providerImages.brewery,
    imageCredit: "Visit Salo",
  },
  {
    id: "saaristomokit-sarkisalo",
    category: "stay",
    name: "Saaristomökit Särkisalossa",
    nameByLocale: { fi: "Saaristomökit Särkisalossa", en: "Archipelago Cottages in Särkisalo", es: "Cabañas del archipiélago en Särkisalo" },
    description: {
      fi: "Kahdeksan merenrantamökkiä Salon eteläisessä saaristossa. Vaihtoehtoja pienistä mökeistä suurempiin huviloihin, puusauna, laituri ja terassi.",
      es: "Ocho cabañas junto al mar en el archipiélago de Särkisalo, desde pequeñas cabañas hasta villas, con sauna de leña y embarcadero.",
      en: "Eight seaside cottages in the Särkisalo archipelago, from compact cabins to larger villas, with wood-fired sauna and pier.",
    },
    url: "https://www.ylostalo.fi/vuokramokit",
    image: "https://cdn-datahub.visitfinland.com/images/2d04f3d0-d2bb-11ed-8ed8-859d0a6307f5.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "matildanjarven-kampat",
    category: "stay",
    name: "Matildanjärven kämpät",
    nameByLocale: { fi: "Matildanjärven kämpät", en: "Matildanjärvi Rental Cabins", es: "Cabañas de alquiler de Matildanjärvi" },
    description: {
      fi: "Kaksi vuokrattavaa kämppää Teijon kansallispuistossa Luontokeskuksen lähellä. Kummassakin majoittuu enintään kuusi; saunavuoro kuuluu majoitukseen.",
      es: "Dos alojamientos de alquiler cerca del centro de visitantes del Parque Nacional de Teijo, con capacidad para seis personas cada uno y sauna incluida.",
      en: "Two rental cabins near the Teijo National Park visitor centre, each sleeping up to six, with a sauna session included.",
    },
    url: "https://naturaviva.fi/fi_FI/majoituskohteet-etela-suomessa/matildanjarven-kampat",
    image: "https://cdn-datahub.visitfinland.com/images/40f256f0-6b21-11ed-8b5d-750472ef9a58.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "forby-marina",
    category: "nature",
    name: "Förby Marina",
    description: {
      fi: "Suojaisa pienvenesatama Särkisalon Förbyssä. Vierasvenelaituri, veneilypalvelut, kesäkahvila ja uimapaikka.",
      es: "Puerto deportivo protegido en Förby, Särkisalo, con muelle de visitantes, servicios náuticos, café de verano y zona de baño.",
      en: "A sheltered marina in Förby, Särkisalo, with guest berths, boating services, a summer café and a nearby swimming spot.",
    },
    url: "https://www.karlforsstrom.fi/fi/forby-marina/",
    image: "https://cdn-datahub.visitfinland.com/images/bab40950-5e6d-11ec-958a-e368ec3fe4d5-DJI_0586.jpg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "cafe-vinssi",
    category: "food",
    name: "Café Vinssi",
    description: {
      fi: "Merenrantainen kesäkahvila Förby Marinassa, jossa tarjotaan itse tehtyjä suolaisia ja makeita herkkuja, salaatteja ja erikoiskahveja.",
      es: "Café de verano junto al mar en Förby Marina, con repostería y salados caseros, ensaladas y cafés especiales.",
      en: "A seaside summer café at Förby Marina with homemade sweet and savoury treats, salads and speciality coffee.",
    },
    url: "https://www.cafevinssi.fi/",
    image: "https://cdn-datahub.visitfinland.com/images/2ed8ed20-f83c-11f0-ad78-29bd5b45e175.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "saaristoravintola-nixor",
    category: "food",
    name: "Saaristoravintola Nixor",
    nameByLocale: { fi: "Saaristoravintola Nixor", en: "Nixor Archipelago Restaurant", es: "Restaurante del archipiélago Nixor" },
    description: {
      fi: "Rento terassiravintola Särkisalon Niksaaressa. Kesäruokaa, saaristomaisemaa ja ohjelmaa kuten livemusiikkia.",
      es: "Restaurante-terraza relajado en Niksari, Särkisalo, con comida de verano, vistas del archipiélago y música en directo.",
      en: "A relaxed terrace restaurant in Niksari, Särkisalo, with summer food, archipelago views and live music.",
    },
    url: "https://www.ylostalo.fi/nixor",
    image: "https://cdn-datahub.visitfinland.com/images/4c038a70-b547-11ee-895e-65eccdb2f013.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "villa-meri-sarkisalo",
    category: "experience",
    name: "Villa Meri",
    description: {
      fi: "Merellinen juhla- ja kokoushuvila Särkisalossa. Tilat ryhmille, merinäköalasauna ja kaksi majoitushuonetta.",
      es: "Villa junto al mar para eventos y reuniones en Särkisalo, con sauna panorámica y dos habitaciones.",
      en: "A seaside event and meeting villa in Särkisalo with a sea-view sauna and two accommodation rooms.",
    },
    url: "https://www.ylostalo.fi/villameri",
    image: "https://cdn-datahub.visitfinland.com/images/af8f7080-da9c-11ed-b082-c12bd48bf823.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "krailan-sabrina",
    category: "experience",
    name: "Krailan tila – tilausristeilyt",
    nameByLocale: { fi: "Krailan tila – tilausristeilyt", en: "Kraila Farm – Private Cruises", es: "Granja Kraila – Cruceros privados" },
    description: {
      fi: "Tilausristeilyjä m/s Sabrinalla Särkisalon ja lähialueiden vesillä. Ryhmille suunniteltu tapa kokea saariston maisemat mereltä.",
      es: "Cruceros privados en el m/s Sabrina por las aguas de Särkisalo y sus alrededores, pensados para grupos.",
      en: "Private cruises aboard m/s Sabrina around Särkisalo and nearby waters, designed for groups.",
    },
    url: "https://www.krailantila.fi/tilausristeilyt/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2022/04/Ms-Sabrina-Kuva-%C2%A9Ville-Soderman_.jpg",
    imageCredit: "Ville Söderman / Salon Kohteet — Krailan tilan tilausristeilyt",
  },
  {
    id: "tiiranta",
    category: "food",
    name: "Tiiranta",
    description: {
      fi: "Ympäri vuoden avoinna oleva kahvila, ravintola ja elintarvikemyymälä Särkisalon keskustassa sekä vierasvenelaituri.",
      es: "Café, restaurante y tienda de alimentación abierta todo el año en el centro de Särkisalo, además de muelle de visitantes.",
      en: "A year-round café, restaurant and grocery shop in central Särkisalo, with a guest pier.",
    },
    url: "https://tiiranta.fi/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/07/20200610_110048_resized-1-576x768.jpg",
    imageCredit: "Salon Kohteet — Tiirannan terassi ja merimaisema",
  },
  {
    id: "vuorovetten-jaatelo",
    category: "food",
    name: "Vuorovetten Jäätelö",
    description: {
      fi: "Pienissä erissä valmistettua laktoositonta jäätelöä Strömman, Mathildedalin ja Särkisalon kesäkioskeissa.",
      es: "Helado sin lactosa elaborado en pequeños lotes y servido en kioscos de verano de Strömma, Mathildedal y Särkisalo.",
      en: "Small-batch lactose-free ice cream served at summer kiosks in Strömma, Mathildedal and Särkisalo.",
    },
    url: "https://vuorovettenjaatelo.fi/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2025/01/viettelysten-vaunu-1024x768.jpeg",
    imageCredit: "Vuorovetten Jäätelö / Salon Kohteet",
  },
  {
    id: "niksaaren-sauna",
    category: "nature",
    name: "Niksaaren sauna",
    nameByLocale: { fi: "Niksaaren sauna", en: "Niksari Sauna", es: "Sauna de Niksari" },
    description: {
      fi: "Salon kaupungin ylläpitämä pieni merellinen sauna Förbyssä, noin 7–8 henkilölle, suihku- ja pukutiloineen.",
      es: "Pequeña sauna junto al mar en Förby gestionada por la ciudad de Salo, para unas 7–8 personas.",
      en: "A small seaside sauna in Förby managed by the City of Salo, for about 7–8 people.",
    },
    url: "https://www.salo.fi/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2026/03/Niksaari-2-1024x768.jpg",
    imageCredit: "Salon Kohteet / Salon kaupunki — Niksaaren sauna",
  },
  {
    id: "sarkisalo-fishing",
    category: "experience",
    name: "Ylöstalo – saaristokalastus",
    nameByLocale: { fi: "Ylöstalo – saaristokalastus", en: "Ylöstalo – Archipelago Fishing", es: "Ylöstalo – Pesca en el archipiélago" },
    description: {
      fi: "Saaristokalastuslomia Särkisalossa Ylöstalon mökeissä. Kohteisiin voi yhdistää veneen ja kalastusoppaan.",
      es: "Estancias de pesca en las cabañas de Ylöstalo en Särkisalo, con opciones de barco y guía.",
      en: "Archipelago fishing stays at Ylöstalo cottages in Särkisalo, with boat and guide options.",
    },
    url: "https://www.ylostalo.fi/fi/vuokraveneet",
    image: "https://www.ylostalo.fi/wp-content/uploads/2025/11/30hp-768x576.webp",
    imageCredit: "Ylöstalon matkailutila — 30 hv vuokravene",
  },
  {
    id: "forby-rantajooga",
    category: "experience",
    name: "Lempeä rantajooga – Förby",
    nameByLocale: { fi: "Lempeä rantajooga – Förby", en: "Gentle Beach Yoga – Förby", es: "Yoga suave en la playa – Förby" },
    description: {
      fi: "Rantajoogaa Förbyn rauhallisessa merellisessä ympäristössä, veden ja luonnon äänien keskellä.",
      es: "Yoga suave junto al mar en el tranquilo entorno de Förby, acompañado por los sonidos del agua y la naturaleza.",
      en: "Gentle beach yoga in the calm coastal setting of Förby, surrounded by the sounds of water and nature.",
    },
    url: "https://hoitolakukkuvilla.fi/kesan-joogatunnit/",
    image: photoLibrary.hankoRegattaBeach,
    imageCredit: "Wikimedia Commons, CC BY-SA 4.0",
  },
  {
    id: "vuohensaari-camping",
    category: "stay",
    name: "Vuohensaaren leirintäalue",
    nameByLocale: { fi: "Vuohensaaren leirintäalue", en: "Vuohensaari Camping", es: "Camping Vuohensaari" },
    description: {
      fi: "Meren ympäröimä majoituskohde lähellä Salon keskustaa. Leirintämökkejä ja -huoneita, sauna, uimaranta sekä kesäkauden ravintola ja aktiviteetteja.",
      es: "Alojamiento junto al mar cerca del centro de Salo, con cabañas y habitaciones, sauna, playa y actividades de verano.",
      en: "Seaside accommodation close to Salo centre, with camping cabins and rooms, sauna, beach and summer activities.",
    },
    url: "https://www.visitvuohensaari.fi",
    image: "https://cdn-datahub.visitfinland.com/images/0eed73e0-0120-11f1-ad78-29bd5b45e175.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "teijo-tentsile",
    category: "stay",
    name: "Tentsile-majoitus Teijon kansallispuistossa",
    nameByLocale: { fi: "Tentsile-majoitus Teijon kansallispuistossa", en: "Tentsile Tree Tent in Teijo National Park", es: "Alojamiento Tentsile en el Parque Nacional de Teijo" },
    description: {
      fi: "Kolmen hengen Tentsile-puumajoite Matildanjärven lähellä. Majoitukseen kuuluu Luontokeskuksen peseytymistilojen käyttö ja saunavuoroalennus.",
      es: "Alojamiento Tentsile para hasta tres personas junto al lago Matildanjärvi, cerca del Parque Nacional de Teijo.",
      en: "A Tentsile tree tent for up to three guests beside Lake Matildanjärvi, near Teijo National Park.",
    },
    url: "https://naturaviva.fi/fi_FI/tutustu-palveluihin/majoitus/tentsile-majoitus-teijon-luontokeskuksessa",
    image: "https://cdn-datahub.visitfinland.com/images/7dc2c5b0-053b-11ee-8a3c-a9c9986204a3.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "kattohuone-mathildedal",
    category: "stay",
    name: "Kattohuone – Elämysmajoitus",
    nameByLocale: { fi: "Kattohuone – Elämysmajoitus", en: "Rooftop Container Accommodation", es: "Alojamiento en contenedores en la azotea" },
    description: {
      fi: "Mathildedalin vanhan kokoonpanohallin katolle rakennettu merikonttimajoitus. Maisemaikkuna, oma kylpyhuone ja hotellin aamiainen.",
      es: "Alojamiento en contenedores sobre un antiguo edificio industrial de Mathildedal, con gran ventana panorámica, baño privado y desayuno.",
      en: "Container rooms on the roof of a historic industrial building in Mathildedal, with a large view window, private bathroom and breakfast.",
    },
    url: "https://www.mathildedal.fi",
    image: "https://cdn-datahub.visitfinland.com/images/afeb54a0-c30d-11ed-8fb6-cd05a147400e.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub — Kattohuoneen kohdekuva",
  },
  {
    id: "villa-signell",
    category: "stay",
    name: "Villa Signell",
    description: {
      fi: "1950-luvun kaksikerroksinen huvila Särkisalon Förbyssä. Neljä makuuhuonetta, merinäköala ja tilavat yhteiset tilat jopa seitsemälle.",
      es: "Villa de dos plantas de los años 50 en Förby, Särkisalo. Cuatro dormitorios, vistas al mar y espacio para hasta siete huéspedes.",
      en: "A two-storey 1950s villa in Förby, Särkisalo, with four bedrooms, sea views and space for up to seven guests.",
    },
    url: "https://www.karlforsstrom.fi/fi/villasignell/",
    image: "https://cdn-datahub.visitfinland.com/images/ff433090-0627-11f0-87ff-4128062e9bec.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub",
  },
  {
    id: "finnholm-strandbo",
    category: "stay",
    name: "Finnholm – Strandbo",
    description: {
      fi: "Ympärivuotinen 1–6 hengen merenrantahuvila Ulkoluodolla. Oma laituri, poiju, soutuvene ja länteen avautuva ranta.",
      es: "Villa junto al mar para 1–6 personas durante todo el año en Ulkoluoto, con embarcadero, bote de remos y costa orientada al oeste.",
      en: "Year-round seaside villa for 1–6 guests on Ulkoluoto, with a private pier, rowing boat and west-facing shore.",
    },
    url: "https://www.finnholm.net",
    image: "https://cdn-datahub.visitfinland.com/images/de37d4a0-d7d9-11ee-ab44-79c504d53bde.jpeg?s=1280",
    imageCredit: "Visit Finland DataHub — Finnholmenin Strandbo-kohdekuva",
  },
  {
    id: "aava-adventures",
    category: "stay",
    name: "Aava Adventures",
    description: {
      fi: "Saunallinen mökkimajoitus Särkisalon Förbyssä. Samalta palveluntarjoajalta löytyy kajakkivuokrausta ja opastettuja saaristoretkiä.",
      es: "Cabaña con sauna en Förby, Särkisalo. El mismo proveedor ofrece alquiler de kayaks y excursiones guiadas por el archipiélago.",
      en: "A sauna cottage in Förby, Särkisalo. The provider also offers kayak rental and guided archipelago trips.",
    },
    url: "https://www.aavaadventures.fi",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2022/06/20220527_125816-2-1366x615.jpg",
    imageCredit: "Salon Kohteet — Aava Adventuresin mökki",
  },
  {
    id: "katiskanmaeki",
    category: "stay",
    name: "Katiskanmäki",
    description: {
      fi: "Rauhallisia rantamökkejä järven ja pienen metsälammen äärellä, lisäksi aittamajoitusta, leirintää ja savusauna.",
      es: "Cabañas junto al agua, alojamiento en granero, camping y sauna de humo en un entorno rural de Särkisalo.",
      en: "Waterfront cottages, barn accommodation, camping and a smoke sauna in a quiet rural setting near Särkisalo.",
    },
    url: "https://katiskanmaki.fi",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2021/07/IMG_2490-1024x768.jpg",
    imageCredit: "Salon Kohteet — Katiskanmäen caravan-alue",
  },
  {
    id: "lonnviken",
    category: "stay",
    name: "Lönnviken – Villa Lönnviken & Lilla Lönnviken",
    description: {
      fi: "Petun saaren saaristomajoitusta. Villa Lönnvikenissä on vuoteet kahdeksalle ja rantasauna, Lilla Lönnvikenissä neljä vuodepaikkaa, sisäsauna ja oma laituri.",
      es: "Alojamiento en la isla de Pettu. Villa Lönnviken tiene capacidad para ocho y sauna junto a la playa; Lilla Lönnviken para cuatro, con sauna interior y embarcadero.",
      en: "Archipelago stays on Pettu island. Villa Lönnviken sleeps eight with a beach sauna; Lilla Lönnviken sleeps four with an indoor sauna and private pier.",
    },
    url: "https://www.lonnviken.com",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2021/03/Villa-Lonnviken-933x768.jpg",
    imageCredit: "Salon Kohteet — Villa Lönnviken",
  },
  {
    id: "meri-ruukin-lomakyla",
    category: "stay",
    name: "Meri-Ruukin lomakylä",
    description: {
      fi: "Kuuden hengen mökkejä meren äärellä Mathildedalin lähellä. Mökeissä on oma sauna ja takka; rannalla on laituri ja soutuveneitä.",
      es: "Cabañas para seis personas junto al mar cerca de Mathildedal, con sauna y chimenea privadas, embarcadero y botes de remos.",
      en: "Six-person seaside cottages near Mathildedal, with private sauna and fireplace, plus a pier and rowing boats.",
    },
    url: "https://meri-ruukki.fi/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/06/Meri-Ruukin-Lomakyl%C3%A4-1366x768.jpg",
    imageCredit: "Salon Kohteet — Meri-Ruukin lomakylä",
  },
  {
    id: "topilan-tupa",
    category: "stay",
    name: "Topilan Tupa",
    description: {
      fi: "Tunnelmallinen viiden hengen saunamökki Halikon maaseudulla. Puusauna, takka, terassi ja rauhallinen metsäsijainti.",
      es: "Cabaña con sauna para cinco personas en la campiña de Halikko, con sauna de leña, chimenea y terraza.",
      en: "A cosy five-person sauna cottage in the Halikko countryside, with wood-fired sauna, fireplace and terrace.",
    },
    url: "https://toivontila.fi/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/06/Topilan-Tupa-045c6d1ce3a54be1-medium.jpg",
    imageCredit: "Salon Kohteet — Topilan Tupa",
  },
  {
    id: "onnenperan-mokki",
    category: "stay",
    name: "Onnenperän Mökki",
    description: {
      fi: "Ympärivuotinen seitsemän vuodepaikan mökki Vaskiossa. Kesällä käytössä on lisäksi nukkuma-aitta, metsälampi ja savusauna.",
      es: "Cabaña para siete personas durante todo el año en Vaskio; en verano también hay un dormitorio independiente, estanque y sauna de humo.",
      en: "Year-round cottage for seven in Vaskio; in summer there is also a separate sleeping hut, forest pond and smoke sauna.",
    },
    url: "https://toivontila.fi/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/06/oper%C3%A4.jpg",
    imageCredit: "Salon Kohteet — Onnenperän Mökki",
  },
  {
    id: "leipyolin-tila",
    category: "stay",
    name: "Leipyölin tila",
    description: {
      fi: "Maatilamajoitusta Perniön Kiskonjokilaaksossa. Valikoimaan kuuluu aamiaismajoitusta ja mökkivuokrausta sekä tilan muita palveluja.",
      es: "Alojamiento rural en el valle de Kiskonjoki, con bed & breakfast y alquiler de cabañas, además de servicios de la granja.",
      en: "Farm accommodation in the Kiskonjoki valley, including bed & breakfast and cottage rental.",
    },
    url: "https://www.leipyoli.com",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/P%C3%A4%C3%A4rakennus-2-1366x768.jpg",
    imageCredit: "Salon Kohteet — Leipyölin tilan päärakennus",
  },
  {
    id: "villa-nennebo",
    category: "stay",
    name: "Villa Nennebo",
    description: {
      fi: "Kaksi huvilaa Petun saaressa: Villa Nennebo ja Lilla Nennebo. Saaristomaisemat, oma ranta ja perinteinen saaristotunnelma.",
      es: "Dos villas en la isla de Pettu: Villa Nennebo y Lilla Nennebo, con costa privada y ambiente tradicional del archipiélago.",
      en: "Two villas on Pettu island, with private shore, sea views and a traditional archipelago atmosphere.",
    },
    url: "https://www.villanennebo.fi/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/Nennebo-web-1366x768.jpg",
    imageCredit: "Salon Kohteet — Villa Nennebon virallinen kohdekuva",
  },
  {
    id: "alaspaan-maatila",
    category: "stay",
    name: "Alaspään maatila – Muonamiehen mökki",
    description: {
      fi: "Pieni luomutila Kiskonjoen varrella Perniössä. Kesäisin vuokrattava vaatimaton Muonamiehen mökki yhdistyy maaseutu- ja luontoelämyksiin.",
      es: "Pequeña granja ecológica junto al río Kiskonjoki. En verano se alquila la sencilla cabaña Muonamiehen mökki.",
      en: "A small organic farm by the Kiskonjoki river. The simple Muonamiehen cottage is available for summer rental.",
    },
    url: "https://alaspaanmaatila.fi",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/m%C3%B6kki.jpg",
    imageCredit: "Salon Kohteet — Alaspään maatilan vuokramökki",
  },
  {
    id: "villa-viola",
    category: "stay",
    name: "Villa Viola",
    description: {
      fi: "Huvilatasoinen kesämökki Suomusjärvellä. Sisä-WC, keittiö, Wi-Fi, sähkösauna ja terassi paljulla.",
      es: "Villa de verano de nivel superior en Suomusjärvi, con baño interior, cocina, wifi, sauna eléctrica y terraza con jacuzzi.",
      en: "Villa-style summer cottage in Suomusjärvi with indoor bathroom, kitchen, Wi-Fi, electric sauna and a hot-tub terrace.",
    },
    url: "https://www.lomalaperla.com",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/Lomalaperla.4-4-1150x768.jpg",
    imageCredit: "Salon Kohteet — Villa Viola",
  },
  {
    id: "villa-laperla",
    category: "stay",
    name: "Villa Laperla",
    description: {
      fi: "Perinteinen suomalainen kesämökki Suomusjärvellä. Puusauna, palju ja suuri terassi.",
      es: "Cabaña de verano finlandesa tradicional en Suomusjärvi, con sauna de leña, jacuzzi y amplia terraza.",
      en: "Traditional Finnish summer cottage in Suomusjärvi with wood-fired sauna, hot tub and a large terrace.",
    },
    url: "https://www.lomalaperla.com",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/IMG_7052-7-1152x768.jpg",
    imageCredit: "Salon Kohteet — Villa Laperlan terassi",
  },
  {
    id: "villa-viktoria",
    category: "stay",
    name: "Villa Viktoria",
    description: {
      fi: "Luksushuvilatasoinen kesämökki Suomusjärvellä. Sähkösauna, takka, hyvin varusteltu keittiö ja terassi porealtaalla.",
      es: "Villa de verano de nivel lujo en Suomusjärvi, con sauna eléctrica, chimenea, cocina equipada y terraza con jacuzzi.",
      en: "Luxury villa-style summer cottage in Suomusjärvi with electric sauna, fireplace, equipped kitchen and hot-tub terrace.",
    },
    url: "https://www.lomalaperla.com/moumlkki-3.html",
    image: "https://www.lomalaperla.com/uploads/1/0/3/7/103702596/gpjpucpjqtqjss1wxug8dw_1_orig.jpg",
    imageCredit: "Lomalaperla — Villa Viktoria official website",
    imageSource: "https://www.lomalaperla.com/moumlkki-3.html",
  },
  {
    id: "villa-frans",
    category: "stay",
    name: "Villa Frans",
    nameByLocale: { fi: "Villa Frans", en: "Villa Frans", es: "Villa Frans" },
    description: {
      fi: "Lomalaperlan ympärivuotinen huvila Suomusjärvellä. Kolme makuuhuonetta, sähkösauna, suihku, sisä-WC ja terassin poreallas. Vahvista vuodepaikat, ehdot ja hinnat suoraan majoittajalta.",
      en: "A year-round holiday villa in Suomusjärvi by Lomalaperla. Three bedrooms, an electric sauna, shower, indoor toilet and a hot tub on the terrace. Confirm capacity, terms and rates directly with the host.",
      es: "Villa vacacional disponible todo el año en Suomusjärvi, gestionada por Lomalaperla. Tres dormitorios, sauna eléctrica, ducha, aseo interior y jacuzzi en la terraza. Confirma la capacidad, las condiciones y las tarifas directamente con el anfitrión.",
    },
    url: "https://www.lomalaperla.com/moumlkki-4.html",
    image: "https://www.lomalaperla.com/uploads/1/0/3/7/103702596/editor/img-4961-2.jpg?1624728709=",
    imageCredit: "Lomalaperla — Villa Frans official website",
    imageSource: "https://www.lomalaperla.com/moumlkki-4.html",
  },
  {
    id: "teijon-kammari",
    category: "stay",
    name: "Teijon Kammari",
    description: {
      fi: "Meren rannalla Teijolla sijaitseva pieni mökki, jossa on puulämmitteinen sauna, minikeittiö ja merelle avautuva parveke.",
      es: "Pequeña cabaña junto al mar en Teijo, con sauna de leña, minikocina y balcón frente al mar.",
      en: "A small seaside cottage in Teijo with a wood-fired sauna, kitchenette and balcony facing the sea.",
    },
    url: "https://kohteet.visitsalo.fi/en/teijon-kammari-rental-cottage/",
    image: "https://kohteet.visitsalo.fi/wp-content/uploads/sites/5/2020/05/panorama-1152x768.jpg",
    imageCredit: "Salon Kohteet / Visit Salo — Teijon Kammari official listing",
    imageSource: "https://kohteet.visitsalo.fi/en/teijon-kammari-rental-cottage/",
  },
  {
    id: "kruuvan-mokit",
    category: "stay",
    name: "Kruuvan mökit",
    nameByLocale: { fi: "Kruuvan mökit", en: "Kruuva Cottages", es: "Cabañas Kruuva" },
    description: {
      fi: "Kahdeksan hengen Villa Kruuva merenlahden äärellä. Varusteltu ympärivuotiseen lomailuun, saunat ja merimaisemat.",
      es: "Villa Kruuva para ocho personas junto a una bahía marina, equipada para estancias durante todo el año y con sauna.",
      en: "Villa Kruuva for eight by a sea bay, equipped for year-round stays and sauna relaxation.",
    },
    url: "https://www.kruuvanmokit.fi",
    // No image: the provider site/image did not respond on 2026-12-19, so the
    // card renders imageless instead of showing a generic photo as its own.
  },
  {
    id: "meri-veikko",
    category: "stay",
    name: "Meri-Veikko",
    description: {
      fi: "Pieni 1–2 hengen merenrantamökki Petun saaressa. Sisäsauna, takka, soutuvene ja ympärivuotinen tieyhteys.",
      es: "Pequeña cabaña junto al mar para 1–2 personas en Pettu, con sauna interior, chimenea y bote de remos.",
      en: "Small 1–2 person seaside cottage on Pettu island, with indoor sauna, fireplace and rowing boat.",
    },
    url: "https://www.lonnviken.com/fi/meri-veikko",
    image: "https://cdn.prod.website-files.com/6338042ae68560db6a16c66f/640089c846690215630ca95d_20220826_150455%20re%203.jpg",
    imageCredit: "Saaristotila Lönnviken — Meri-Veikko official website",
    imageSource: "https://www.lonnviken.com/fi/meri-veikko",
  },

];

saloProviders.forEach((provider) => applyProviderImage("salo", provider));

export const saloEvents: SaloEvent[] = varsinaissuomiEvents.filter((e) => e.locality === "Salo");
