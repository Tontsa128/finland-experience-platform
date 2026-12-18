/**
 * Built-in hero carousel slides.
 *
 * These are shown only when the CMS has no usable homepage slides of its
 * own, so the front page always opens with real imagery. As soon as slides
 * are published in the CMS (Hallinta → Sivustorakentaja) they replace these
 * defaults completely.
 *
 * Photos: Pexels (free license, attribution appreciated). Photographers and
 * source pages are listed per slide and on the /photo-credits page.
 */

export type HeroLocale = "fi" | "en" | "es" | "de";

export type HeroSlideCopy = {
  eyebrow: string;
  title: string;
  text: string;
  cta: string;
  alt: string;
};

export type HeroDefaultSlide = {
  key: string;
  image: string;
  href: string;
  credit: string;
  creditUrl: string;
  copy: Record<HeroLocale, HeroSlideCopy>;
};

export const heroDefaultSlides: HeroDefaultSlide[] = [
  {
    key: "default-archipelago",
    image: "/images/hero/archipelago.webp",
    href: "/coastal-finland",
    credit: "Raul Ling / Pexels",
    creditUrl: "https://www.pexels.com/photo/archipelago-7-28190261/",
    copy: {
      fi: {
        eyebrow: "Saaristo",
        title: "Saaristo, jossa aika hidastuu",
        text: "Kalliorannat, mäntymetsät ja loputon horisontti. Lähde löytöretkelle Turun saariston ja Kemiönsaaren rauhallisimpiin satamiin ja kyliin.",
        cta: "Tutustu saaristoon",
        alt: "Kallioinen saaristoranta ja mäntyjä tyynen meren äärellä Turun saaristossa",
      },
      en: {
        eyebrow: "The Archipelago",
        title: "An archipelago where time slows down",
        text: "Granite shores, pine forests and an endless horizon. Set out for the quietest harbours and villages of the Turku archipelago and Kimitoön.",
        cta: "Explore the archipelago",
        alt: "Rocky archipelago shore with pine trees by a calm sea in the Turku archipelago",
      },
      es: {
        eyebrow: "El archipiélago",
        title: "Un archipiélago donde el tiempo se detiene",
        text: "Costas de granito, bosques de pinos y un horizonte infinito. Descubre los puertos y pueblos más tranquilos del archipiélago de Turku y Kimitoön.",
        cta: "Explorar el archipiélago",
        alt: "Costa rocosa del archipiélago con pinos junto a un mar en calma en el archipiélago de Turku",
      },
      de: {
        eyebrow: "Die Schären",
        title: "Eine Schärenwelt, in der die Zeit langsamer vergeht",
        text: "Granitküsten, Kiefernwälder und ein endloser Horizont. Entdecken Sie die ruhigsten Häfen und Dörfer der Turkuer Schären und von Kimitoön.",
        cta: "Schären entdecken",
        alt: "Felsige Schärenküste mit Kiefern an ruhiger See in den Turkuer Schären",
      },
    },
  },
  {
    key: "default-sauna",
    image: "/images/hero/sauna.webp",
    href: "/sauna",
    credit: "HUUM sauna heaters / Pexels",
    creditUrl: "https://www.pexels.com/photo/cozy-winter-sauna-with-ambient-lighting-31092926/",
    copy: {
      fi: {
        eyebrow: "Sauna",
        title: "Löyly, joka sulattaa kiireen",
        text: "Suomalainen sauna on enemmän kuin tapa — se on palautumisen rituaali. Astu lämpöön, hengitä syvään ja anna arjen jäädä oven taakse.",
        cta: "Löydä saunaelämykset",
        alt: "Mies rentoutuu lämpimässä saunassa talvi-iltana, ikkunan takana lunta",
      },
      en: {
        eyebrow: "Sauna",
        title: "Steam that melts the rush away",
        text: "The Finnish sauna is more than a tradition — it is a ritual of recovery. Step into the warmth, breathe deep and leave everyday life at the door.",
        cta: "Find sauna experiences",
        alt: "A man relaxing in a warm sauna on a winter evening, snow outside the window",
      },
      es: {
        eyebrow: "Sauna",
        title: "Un vapor que disuelve las prisas",
        text: "La sauna finlandesa es más que una tradición: es un ritual para recuperarse. Entra en el calor, respira hondo y deja la rutina en la puerta.",
        cta: "Ver experiencias de sauna",
        alt: "Un hombre se relaja en una sauna cálida en una noche de invierno, con nieve tras la ventana",
      },
      de: {
        eyebrow: "Sauna",
        title: "Aufguss, der jede Eile schmelzen lässt",
        text: "Die finnische Sauna ist mehr als Tradition – sie ist ein Ritual der Erholung. Treten Sie in die Wärme, atmen Sie tief durch und lassen Sie den Alltag vor der Tür.",
        cta: "Saunaerlebnisse finden",
        alt: "Ein Mann entspannt in einer warmen Sauna an einem Winterabend, Schnee vor dem Fenster",
      },
    },
  },
  {
    key: "default-cabin",
    image: "/images/hero/cabin.webp",
    href: "/accommodations",
    credit: "Eva Bronzini / Pexels",
    creditUrl: "https://www.pexels.com/photo/red-house-by-the-lake-6420088/",
    copy: {
      fi: {
        eyebrow: "Mökkiloma",
        title: "Punainen tupa ja järven rauha",
        text: "Herää lintujen lauluun, ui aamulla suoraan laiturilta ja nuku hiljaisuudessa. Mökkiloma on suomalaisen kesän sydän — varaa omasi suoraan isännältä.",
        cta: "Selaa majoituksia",
        alt: "Pieni punainen mökki metsän reunassa tyynen järven rannalla",
      },
      en: {
        eyebrow: "Cottage stays",
        title: "A red cottage and the calm of the lake",
        text: "Wake to birdsong, swim from the jetty before breakfast and sleep in true silence. The cottage holiday is the heart of the Finnish summer — book directly with your host.",
        cta: "Browse stays",
        alt: "A small red cottage at the forest edge on the shore of a calm lake",
      },
      es: {
        eyebrow: "Cabañas",
        title: "Una cabaña roja y la calma del lago",
        text: "Despierta con el canto de los pájaros, nada desde el muelle antes de desayunar y duerme en silencio absoluto. La cabaña es el corazón del verano finlandés: reserva directamente con tu anfitrión.",
        cta: "Ver alojamientos",
        alt: "Una pequeña cabaña roja al borde del bosque, a orillas de un lago en calma",
      },
      de: {
        eyebrow: "Ferienhaus",
        title: "Rotes Häuschen und die Ruhe des Sees",
        text: "Aufwachen mit Vogelgesang, vor dem Frühstück vom Steg ins Wasser und schlafen in echter Stille. Der Ferienhausurlaub ist das Herz des finnischen Sommers – buchen Sie direkt beim Gastgeber.",
        cta: "Unterkünfte ansehen",
        alt: "Ein kleines rotes Ferienhaus am Waldrand am Ufer eines ruhigen Sees",
      },
    },
  },
  {
    key: "default-marina",
    image: "/images/hero/marina.webp",
    href: "/destinations",
    credit: "Margo Evardson / Pexels",
    creditUrl: "https://www.pexels.com/photo/scenic-summer-marina-in-baronsalmi-finland-37625534/",
    copy: {
      fi: {
        eyebrow: "Satamakylät",
        title: "Kesä alkaa satamasta",
        text: "Purjeveneiden mastot, tuore kala ja kyläkahvilat auringossa. Mathildedalin, Teijon ja Särkisalon kaltaiset satamakylät kutsuvat viipymään pidempään.",
        cta: "Katso kohteet",
        alt: "Purjeveneitä kesäisessä venesatamassa metsän reunustamalla rannalla",
      },
      en: {
        eyebrow: "Harbour villages",
        title: "Summer begins at the harbour",
        text: "Sailboat masts, fresh fish and village cafés in the sun. Harbour villages like Mathildedal, Teijo and Särkisalo invite you to stay a little longer.",
        cta: "See destinations",
        alt: "Sailboats in a summer marina on a forest-lined shore",
      },
      es: {
        eyebrow: "Pueblos portuarios",
        title: "El verano empieza en el puerto",
        text: "Mástiles de veleros, pescado fresco y cafés de pueblo al sol. Pueblos portuarios como Mathildedal, Teijo y Särkisalo invitan a quedarse un poco más.",
        cta: "Ver destinos",
        alt: "Veleros en un puerto deportivo de verano junto a una costa boscosa",
      },
      de: {
        eyebrow: "Hafendörfer",
        title: "Der Sommer beginnt am Hafen",
        text: "Segelmasten, frischer Fisch und Dorfcafés in der Sonne. Hafendörfer wie Mathildedal, Teijo und Särkisalo laden zum längeren Bleiben ein.",
        cta: "Reiseziele ansehen",
        alt: "Segelboote in einem sommerlichen Yachthafen an bewaldeter Küste",
      },
    },
  },
  {
    key: "default-aurora",
    image: "/images/hero/aurora.webp",
    href: "/experiences",
    credit: "Stefan Stefancik / Pexels",
    creditUrl: "https://www.pexels.com/photo/brown-cottage-under-aurora-borealis-91216/",
    copy: {
      fi: {
        eyebrow: "Talvi ja revontulet",
        title: "Kun taivas alkaa tanssia",
        text: "Pimeä talvi-ilta, lämmin mökki ja revontulet yläpuolella. Suomessa talvi ei ole odottamista — se on elämys, joka muistetaan koko elämän.",
        cta: "Tutustu elämyksiin",
        alt: "Revontulet tanssivat lumisen mökin yllä tähtitaivaalla",
      },
      en: {
        eyebrow: "Winter & northern lights",
        title: "When the sky begins to dance",
        text: "A dark winter evening, a warm cottage and the northern lights overhead. In Finland winter is not something to wait out — it is an experience remembered for a lifetime.",
        cta: "Explore experiences",
        alt: "Northern lights dancing above a snowy cottage under a starry sky",
      },
      es: {
        eyebrow: "Invierno y auroras",
        title: "Cuando el cielo empieza a bailar",
        text: "Una noche oscura de invierno, una cabaña cálida y las auroras boreales sobre ti. En Finlandia el invierno no se espera: se vive, y se recuerda toda la vida.",
        cta: "Ver experiencias",
        alt: "Auroras boreales bailando sobre una cabaña nevada bajo un cielo estrellado",
      },
      de: {
        eyebrow: "Winter & Nordlichter",
        title: "Wenn der Himmel zu tanzen beginnt",
        text: "Ein dunkler Winterabend, ein warmes Ferienhaus und Nordlichter über Ihnen. In Finnland wartet man den Winter nicht ab – man erlebt ihn, ein Leben lang.",
        cta: "Erlebnisse entdecken",
        alt: "Nordlichter tanzen über einem verschneiten Ferienhaus unter Sternenhimmel",
      },
    },
  },
  {
    key: "default-food",
    image: "/images/hero/food.webp",
    href: "/experiences",
    credit: "Nano Erdozain / Pexels",
    creditUrl: "https://www.pexels.com/photo/gourmet-grilled-salmon-with-fresh-vegetables-29168406/",
    copy: {
      fi: {
        eyebrow: "Paikallinen ruoka",
        title: "Makuja metsästä ja mereltä",
        text: "Tuoretta kalaa, metsän marjoja ja lähiruokaa, joka kertoo tarinan. Istu pöytään paikallisten kanssa ja maista Suomi aidoimmillaan.",
        cta: "Löydä ruokaelämykset",
        alt: "Grillattua lohta ja tuoreita kasviksia tumman lautasen päällä",
      },
      en: {
        eyebrow: "Local food",
        title: "Flavours from forest and sea",
        text: "Fresh fish, wild berries and local food with a story to tell. Take a seat with the locals and taste Finland at its most authentic.",
        cta: "Find food experiences",
        alt: "Grilled salmon with fresh vegetables served on a dark plate",
      },
      es: {
        eyebrow: "Gastronomía local",
        title: "Sabores del bosque y del mar",
        text: "Pescado fresco, bayas del bosque y productos locales con historia. Siéntate a la mesa con la gente del lugar y prueba la Finlandia más auténtica.",
        cta: "Ver experiencias gastronómicas",
        alt: "Salmón a la parrilla con verduras frescas servido en un plato oscuro",
      },
      de: {
        eyebrow: "Regionale Küche",
        title: "Aromen aus Wald und Meer",
        text: "Frischer Fisch, Waldbeeren und regionale Küche mit Geschichte. Nehmen Sie Platz bei den Einheimischen und schmecken Sie Finnland von seiner echtesten Seite.",
        cta: "Kulinarische Erlebnisse finden",
        alt: "Gegrillter Lachs mit frischem Gemüse auf einem dunklen Teller",
      },
    },
  },
];
